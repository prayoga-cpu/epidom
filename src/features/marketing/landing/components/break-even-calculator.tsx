"use client";

import { useState } from "react";
import { INTL_LOCALES, useI18n, type Locale } from "@/components/lang/i18n-provider";
import { cn } from "@/lib/utils";
import { computeBreakEven } from "../lib/break-even";
import { parseAmount } from "../lib/parse-amount";
import { TOOL_CARD, TOOL_CURRENCY, TOOL_INPUT, useToolUse } from "./tool-ui";

const FIELDS = ["fixed", "spend", "variable", "days", "customers"] as const;
type Values = Record<(typeof FIELDS)[number], string>;

/** The month each page also works through in its text. Examples, not averages. */
export const BREAK_EVEN_EXAMPLE: Record<Locale, Values> = {
  fr: { fixed: "14500", spend: "18", variable: "32", days: "24", customers: "60" },
  en: { fixed: "28000", spend: "24", variable: "34", days: "26", customers: "80" },
  id: { fixed: "24.000.000", spend: "38.000", variable: "42", days: "30", customers: "50" },
  th: { fixed: "75000", spend: "140", variable: "40", days: "26", customers: "45" },
};

/** One average month of one venue: what it must sell, and where it stands today. */
export function BreakEvenCalculator({ slug }: { slug: string }) {
  const { t, locale } = useI18n();
  const touch = useToolUse(slug);
  const [values, setValues] = useState(BREAK_EVEN_EXAMPLE[locale]);
  const n = (key: keyof Values) => parseAmount(values[key], locale);
  const result = computeBreakEven({
    fixedCosts: n("fixed"),
    averageSpend: n("spend"),
    variableShare: n("variable") / 100,
    openDays: n("days"),
    customersPerDay: n("customers"),
  });
  const money = new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: "currency",
    currency: TOOL_CURRENCY[locale],
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  });
  const pct = new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: "percent",
    maximumFractionDigits: 0,
  });
  const labels: Values = {
    fixed: t("landing.breakEven.fixed"),
    spend: t("landing.breakEven.spend"),
    variable: t("landing.breakEven.variable"),
    days: t("landing.breakEven.days"),
    customers: t("landing.breakEven.customers"),
  };
  const loss = result?.result != null && result.result < 0;

  return (
    <div className={cn(TOOL_CARD, "grid gap-4 lg:grid-cols-2 lg:gap-8")}>
      <div>
        <p className="text-epi-cream-50/70 m-0 mb-3 text-sm leading-normal">
          {t("landing.breakEven.intro")}
        </p>
        <div className="flex flex-col gap-2">
          {FIELDS.map((key) => (
            <label key={key} className="grid grid-cols-[1fr_128px] items-center gap-3">
              <span className="text-epi-cream-50/80 text-sm leading-snug">{labels[key]}</span>
              <input
                inputMode="decimal"
                autoComplete="off"
                value={values[key]}
                onChange={(e) => {
                  touch();
                  setValues({ ...values, [key]: e.target.value });
                }}
                className={TOOL_INPUT}
              />
            </label>
          ))}
        </div>
      </div>
      <div
        aria-live="polite"
        className="self-start rounded-xl border border-[rgba(217,174,59,0.35)] bg-[rgba(217,174,59,0.06)] p-3 sm:p-5"
      >
        {result ? (
          <>
            <p className="text-epi-cream-50/70 m-0 text-xs">{t("landing.breakEven.perDay")}</p>
            <p className="text-epi-cream-50 m-0 mt-0.5 text-xl font-semibold sm:text-3xl">
              {t("landing.breakEven.customersValue").replace(
                "{n}",
                new Intl.NumberFormat(INTL_LOCALES[locale]).format(result.customersPerDay)
              )}
            </p>
            <dl className="m-0 mt-3 grid gap-2 text-sm">
              <Line label={t("landing.breakEven.salesMonth")}>
                {money.format(result.salesPerMonth)}
              </Line>
              <Line label={t("landing.breakEven.salesDay")}>
                {money.format(result.salesPerDay)}
              </Line>
              {result.result !== null && (
                <Line
                  label={loss ? t("landing.breakEven.loss") : t("landing.breakEven.profit")}
                  tone={loss ? "text-red-300" : "text-emerald-300"}
                >
                  {money.format(Math.abs(result.result))}
                </Line>
              )}
            </dl>
            {result.safety !== null && (
              <p className="text-epi-cream-50/75 m-0 mt-3 text-sm leading-normal">
                {(loss ? t("landing.breakEven.missing") : t("landing.breakEven.safety")).replace(
                  "{pct}",
                  pct.format(Math.abs(result.safety))
                )}
              </p>
            )}
          </>
        ) : (
          <p className="text-epi-cream-50/70 m-0 text-sm">{t("landing.breakEven.empty")}</p>
        )}
        <p className="text-epi-cream-50/60 m-0 mt-3 text-xs leading-normal">
          {t("landing.breakEven.note")}
        </p>
      </div>
    </div>
  );
}

function Line({
  label,
  tone = "text-epi-cream-50",
  children,
}: {
  label: string;
  tone?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-epi-cream-50/70">{label}</dt>
      <dd className={cn("m-0 font-medium tabular-nums", tone)}>{children}</dd>
    </div>
  );
}
