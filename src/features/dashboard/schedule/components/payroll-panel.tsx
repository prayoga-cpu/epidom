"use client";

import { Fragment, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useI18n } from "@/components/lang/i18n-provider";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { apiClient } from "@/lib/api/client";
import { usePhone } from "@/hooks/use-phone";
import type { PayrollReport, StaffPayrollWithName } from "@/lib/attendance/fetch-payroll";
import type { PayType } from "@/lib/attendance/payroll";
import { PayrollBreakdown } from "./payroll-breakdown";
import { differenceTone, useHoursFormat } from "./use-hours-format";

const PAY_TYPE_KEY: Record<PayType, string> = {
  HOURLY: "pages.payrollPayTypeHourly",
  MONTHLY: "pages.payrollPayTypeMonthly",
  SALES: "pages.payrollPayTypeSales",
  NONE: "pages.payrollNotSet",
};

interface PayrollPanelProps {
  storeId: string;
  /** Business-local "YYYY-MM-DD" bounds, shared with the Log and Hours tabs' filter. */
  from: string;
  to: string;
  staffId: string | null;
}

/**
 * The Schedule page's Salary tab (owner only): what each staff member has
 * earned over the filter's range, one row each, expanding to the breakdown
 * and the days behind it. Read-only — rates and allowances are edited on the
 * Staff page's Contract card.
 */
export function PayrollPanel({ storeId, from, to, staffId }: PayrollPanelProps) {
  const { t } = useI18n();
  const { duration, signedDuration, money } = useHoursFormat();
  const [expanded, setExpanded] = useState<string | null>(null);
  // Phone: a block per person instead of a 860 px table (see usePhone).
  const phone = usePhone();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["payroll", storeId, from, to, staffId],
    queryFn: () =>
      apiClient.get<PayrollReport>(`/stores/${storeId}/payroll`, {
        from,
        to,
        ...(staffId && { staffId }),
      }),
  });

  const staff = data?.staff ?? [];
  const currency = data?.currency ?? "IDR";
  const sum = (pick: (p: StaffPayrollWithName) => number | null) =>
    staff.reduce((total, p) => total + (pick(p) ?? 0), 0);

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="flex flex-wrap items-end justify-between gap-4 pt-4">
          <div>
            <p className="text-muted-foreground text-sm">{t("pages.payrollTotalLabel")}</p>
            <p className="text-xl font-semibold tabular-nums sm:text-2xl sm:font-bold">
              {data ? money(data.total, currency) : "—"}
            </p>
            <p className="text-muted-foreground text-xs">
              {t("pages.payrollStaffCount").replace("{count}", String(staff.length))}
            </p>
          </div>
          <p className="text-muted-foreground max-w-md text-xs">{t("pages.payrollRatesNote")}</p>
        </CardContent>
      </Card>

      <p className="text-muted-foreground text-sm">{t("pages.payrollDesc")}</p>

      <Card>
        <CardContent className="pt-4 max-sm:pt-0">
          {phone ? (
            <ul className="divide-border divide-y" data-testid="payroll-rows">
              {isLoading ? (
                <li className="text-muted-foreground py-3 text-center text-sm">{t("common.loading")}</li>
              ) : isError ? (
                <li className="text-destructive py-3 text-center text-sm">{t("common.error")}</li>
              ) : staff.length === 0 ? (
                <li className="text-muted-foreground py-3 text-center text-sm">{t("pages.payrollEmpty")}</li>
              ) : (
                staff.map((p) => {
                  const open = expanded === p.staffMemberId;
                  // Each figure keeps its column's name, so nothing is a bare number.
                  const facts = [
                    `${t("pages.payrollColumnDays")} ${p.daysPresent}`,
                    `${t("pages.payrollColumnHours")} ${duration(p.workedMinutes)}`,
                    `${t("pages.payrollColumnBase")} ${
                      p.base.amount !== null ? money(p.base.amount, currency) : t("pages.payrollNotSet")
                    }`,
                    p.allowances.length > 0 &&
                      `${t("pages.payrollColumnAllowances")} ${money(p.allowanceTotal, currency)}`,
                    p.overtime.amount !== null &&
                      p.overtime.hours > 0 &&
                      `${t("pages.payrollColumnOvertime")} ${money(p.overtime.amount, currency)}`,
                  ].filter(Boolean);
                  return (
                    <li key={p.staffMemberId} className="py-2">
                      <div className="flex items-start gap-2">
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="min-w-0 truncate text-sm font-medium">
                              {p.name}
                              <span className="text-muted-foreground font-normal">
                                {" "}
                                · {t(PAY_TYPE_KEY[p.payType])}
                              </span>
                            </span>
                            <span className="shrink-0 text-base font-semibold tabular-nums">
                              {money(p.total, currency)}
                            </span>
                          </div>
                          <p className="text-muted-foreground text-xs tabular-nums">{facts.join(" · ")}</p>
                          {(p.absentDays > 0 || p.differenceMinutes !== 0 || p.pendingOvertimeMinutes > 0) && (
                            <p className="flex flex-wrap gap-x-2 text-xs tabular-nums">
                              {p.absentDays > 0 && (
                                <span className="text-destructive">
                                  {t("pages.payrollAbsentDays").replace("{count}", String(p.absentDays))}
                                </span>
                              )}
                              {p.differenceMinutes !== 0 && (
                                <span className={differenceTone(p.differenceMinutes)}>
                                  {signedDuration(p.differenceMinutes)}
                                </span>
                              )}
                              {p.pendingOvertimeMinutes > 0 && (
                                <span className="text-amber-700 dark:text-amber-400">
                                  {t("pages.payrollOvertimeWaitingShort").replace(
                                    "{hours}",
                                    duration(p.pendingOvertimeMinutes)
                                  )}
                                </span>
                              )}
                            </p>
                          )}
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 shrink-0"
                          aria-expanded={open}
                          aria-label={`${open ? t("pages.payrollHideDetails") : t("pages.payrollShowDetails")} — ${p.name}`}
                          onClick={() => setExpanded(open ? null : p.staffMemberId)}
                        >
                          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </Button>
                      </div>
                      {open && (
                        <div className="bg-muted/30 mt-2 rounded-md p-2">
                          <PayrollBreakdown payroll={p} currency={currency} />
                        </div>
                      )}
                    </li>
                  );
                })
              )}
              {staff.length > 1 && (
                <li className="flex items-baseline justify-between gap-2 py-2">
                  <span className="text-sm font-medium">{t("pages.payrollColumnTotal")}</span>
                  <span className="text-base font-semibold tabular-nums">
                    {money(data?.total ?? 0, currency)}
                  </span>
                </li>
              )}
            </ul>
          ) : (
          <div className="-mx-4 overflow-x-auto sm:mx-0">
            <Table className="min-w-[860px]">
              <TableHeader>
                <TableRow>
                  <TableHead>{t("pages.staff")}</TableHead>
                  <TableHead>{t("pages.payrollColumnPay")}</TableHead>
                  <TableHead className="text-right">{t("pages.payrollColumnDays")}</TableHead>
                  <TableHead className="text-right">{t("pages.payrollColumnHours")}</TableHead>
                  <TableHead className="text-right">{t("pages.payrollColumnBase")}</TableHead>
                  <TableHead className="text-right">{t("pages.payrollColumnAllowances")}</TableHead>
                  <TableHead className="text-right">{t("pages.payrollColumnOvertime")}</TableHead>
                  <TableHead className="text-right">{t("pages.payrollColumnTotal")}</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-muted-foreground text-center">
                      {t("common.loading")}
                    </TableCell>
                  </TableRow>
                ) : isError ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-destructive text-center">
                      {t("common.error")}
                    </TableCell>
                  </TableRow>
                ) : staff.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-muted-foreground text-center">
                      {t("pages.payrollEmpty")}
                    </TableCell>
                  </TableRow>
                ) : (
                  staff.map((p) => {
                    const open = expanded === p.staffMemberId;
                    return (
                      <Fragment key={p.staffMemberId}>
                        <TableRow>
                          <TableCell className="font-medium">{p.name}</TableCell>
                          <TableCell>{t(PAY_TYPE_KEY[p.payType])}</TableCell>
                          <TableCell className="text-right tabular-nums">
                            {p.daysPresent}
                            {p.absentDays > 0 && (
                              <span className="text-destructive block text-xs">
                                {t("pages.payrollAbsentDays").replace("{count}", String(p.absentDays))}
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {duration(p.workedMinutes)}
                            {p.differenceMinutes !== 0 && (
                              <span className={`block text-xs ${differenceTone(p.differenceMinutes)}`}>
                                {signedDuration(p.differenceMinutes)}
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {p.base.amount !== null ? (
                              money(p.base.amount, currency)
                            ) : (
                              <span className="text-muted-foreground">{t("pages.payrollNotSet")}</span>
                            )}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {p.allowances.length > 0 ? money(p.allowanceTotal, currency) : "—"}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {p.overtime.amount !== null && p.overtime.hours > 0 ? (
                              money(p.overtime.amount, currency)
                            ) : p.paidOvertimeMinutes > 0 ? (
                              <span className="text-muted-foreground text-xs">{duration(p.paidOvertimeMinutes)}</span>
                            ) : p.pendingOvertimeMinutes > 0 ? null : (
                              "—"
                            )}
                            {p.pendingOvertimeMinutes > 0 && (
                              <span className="block text-xs text-amber-700 dark:text-amber-400">
                                {t("pages.payrollOvertimeWaitingShort").replace(
                                  "{hours}",
                                  duration(p.pendingOvertimeMinutes)
                                )}
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="text-right font-semibold tabular-nums">
                            {money(p.total, currency)}
                          </TableCell>
                          <TableCell>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="h-10 w-10"
                              aria-expanded={open}
                              aria-label={`${open ? t("pages.payrollHideDetails") : t("pages.payrollShowDetails")} — ${p.name}`}
                              onClick={() => setExpanded(open ? null : p.staffMemberId)}
                            >
                              {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            </Button>
                          </TableCell>
                        </TableRow>
                        {open && (
                          <TableRow className="hover:bg-transparent">
                            <TableCell colSpan={9} className="bg-muted/30">
                              <div className="max-w-2xl py-2">
                                <PayrollBreakdown payroll={p} currency={currency} />
                              </div>
                            </TableCell>
                          </TableRow>
                        )}
                      </Fragment>
                    );
                  })
                )}
              </TableBody>
              {staff.length > 1 && (
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={4} className="font-semibold">
                      {t("pages.payrollColumnTotal")}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{money(sum((p) => p.base.amount), currency)}</TableCell>
                    <TableCell className="text-right tabular-nums">{money(sum((p) => p.allowanceTotal), currency)}</TableCell>
                    <TableCell className="text-right tabular-nums">{money(sum((p) => p.overtime.amount), currency)}</TableCell>
                    <TableCell className="text-right font-semibold tabular-nums">
                      {money(data?.total ?? 0, currency)}
                    </TableCell>
                    <TableCell />
                  </TableRow>
                </TableFooter>
              )}
            </Table>
          </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
