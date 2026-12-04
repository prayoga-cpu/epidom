"use client";

import { useEffect, useRef, useState, type InputHTMLAttributes } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/lang/i18n-provider";
import { cn } from "@/lib/utils";
import { dashboardNavigation, posModeNavItems, grantableOnlyNavItems } from "@/config/navigation.config";
import { ROLE_DEFAULT_PAGES } from "@/config/staff-permissions.config";
import { staffRoleLabel } from "@/features/dashboard/shared/lib/staff-role-label";
import type { StaffRole } from "@prisma/client";

// Profile, Billing, and Staff management are owner-only (see
// requireOwnerOnly) — granting them here would be a no-op at best, so they
// never appear as options.
const OWNER_ONLY_PAGES = new Set(["/profile", "/billing", "/staff"]);

/** One checkbox row. Most grant a single page; a bundle grants several. */
interface AccessRow {
  /** React key: the row's first page. */
  key: string;
  pages: string[];
  labelKey: string;
}

/**
 * Pages granted together under one row. Taking an order at the till and
 * following it through the Order Queue are one job, so "POS & Orders" grants
 * both. Access is still checked per page (requireStaffPageAccess, the staff
 * policy table), so a row saved before the merge with only one of the two
 * keeps exactly what it had until the owner ticks the row.
 */
const ACCESS_BUNDLES: Record<string, { pages: string[]; labelKey: string }> = {
  "/pos": { pages: ["/pos", "/pos/orders"], labelKey: "nav.posAndOrders" },
};
const BUNDLED_PAGES = new Set(
  Object.entries(ACCESS_BUNDLES).flatMap(([lead, b]) => b.pages.filter((p) => p !== lead))
);

function toRows(items: { href: string; labelKey: string }[]): AccessRow[] {
  return items
    .filter((item) => !BUNDLED_PAGES.has(item.href))
    .map((item) => {
      const bundle = ACCESS_BUNDLES[item.href];
      return bundle
        ? { key: item.href, pages: bundle.pages, labelKey: bundle.labelKey }
        : { key: item.href, pages: [item.href], labelKey: item.labelKey };
    });
}

/** A native checkbox showing "some of this row's pages" as indeterminate. */
function RowCheckbox({
  checked,
  indeterminate,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { indeterminate: boolean }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return <input ref={ref} type="checkbox" checked={checked} {...props} />;
}

// Two top-level systems, matching the POS Mode / Back Office shell split
// this whole app is built around (docs/dashboard-revamp.md,
// docs/back-office-revamp.md) — a staff member's access is fundamentally a
// question of "which shell(s) can they open," with individual pages as the
// detail underneath that, not the other way around.
const BACK_OFFICE_SECTIONS = dashboardNavigation
  .map((section) => ({
    titleKey: section.labelKey,
    items: section.items.filter((item) => !OWNER_ONLY_PAGES.has(item.href)),
  }))
  .filter((section) => section.items.length > 0)
  // grantableOnlyNavItems (/menu) isn't part of dashboardNavigation (it's
  // reachable through Storefront's tab, not its own rail entry — see that
  // export's doc comment) but it's still a Back Office page an owner can
  // grant/revoke independently of Storefront itself.
  .concat([{ titleKey: "common.other", items: grantableOnlyNavItems }])
  .map((section) => ({ titleKey: section.titleKey, rows: toRows(section.items) }));

// posModeNavItems isn't part of dashboardNavigation either (it renders in
// the (pos-mode) shell's own tab bar — see that export's doc comment), so
// it needs its own top-level group rather than folding into the Back
// Office list above.
const POS_SECTION = { titleKey: null as string | null, rows: toRows(posModeNavItems) };

function sameSet(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const s = new Set(a);
  return b.every((href) => s.has(href));
}

interface PageAccessChecklistProps {
  role: StaffRole;
  value: string[];
  onChange: (pages: string[]) => void;
  /** Overrides ROLE_DEFAULT_PAGES[role] as the "template" to compare/reset
   * against — needed for a job title like Bartender (staff-client.tsx's
   * CASHIER_JOB_TEMPLATES), which is still StaffRole.CASHIER underneath but
   * grants a different page set than bare Cashier. Without this, that page
   * set would look "already customized" the moment it's picked, and
   * "Reset to role defaults" would silently drop it back to bare Cashier. */
  templatePages?: string[];
  /** Display name for templatePages in the summary hint (e.g. "Bartender")
   * — falls back to the plain role label (e.g. "Cashier") when omitted. */
  templateLabel?: string;
  /** The account owner's own StaffMember row (role OWNER) — requireOwnerOnly
   * and requireStaffPageAccess already bypass allowedPages entirely for that
   * role (see their own doc comments), so letting an owner "customize" this
   * row's access here would be editable but functionally meaningless. When
   * true, every page renders granted and disabled instead of the normal
   * toggle/summary/editable states. */
  master?: boolean;
}

/**
 * Per-staff page access. Defaults to a read-only summary of the selected
 * role's template (Cashier/Kitchen/Manager/…) grouped by POS vs. Back
 * Office — an owner assigning a standard role never needs to see a
 * checkbox grid at all. "Customize access" reveals the same two groups as
 * an editable checklist, for the narrower case of widening or trimming one
 * staff member's access beyond their role's usual pages.
 */
export function PageAccessChecklist({
  role,
  value,
  onChange,
  templatePages: templatePagesProp,
  templateLabel,
  master,
}: PageAccessChecklistProps) {
  const { t } = useI18n();
  const templatePages = templatePagesProp ?? ROLE_DEFAULT_PAGES[role] ?? [];
  const [showCustom, setShowCustom] = useState(() => !sameSet(value, templatePages));

  // Switching the role dropdown, or the job-title template within it,
  // already resets `value` to that template (see staff-client.tsx) —
  // collapse back to the template summary for it too, rather than leaving a
  // stale "customized" checklist open against a template it no longer
  // describes.
  const templateKey = `${role}:${templatePages.join(",")}`;
  const prevTemplateKey = useRef(templateKey);
  useEffect(() => {
    if (prevTemplateKey.current !== templateKey) {
      prevTemplateKey.current = templateKey;
      setShowCustom(false);
    }
  }, [templateKey]);

  const toggle = (pages: string[], checked: boolean) => {
    onChange(
      checked
        ? [...value, ...pages.filter((p) => !value.includes(p))]
        : value.filter((p) => !pages.includes(p))
    );
  };

  const renderEditableGroup = (
    sections: { titleKey?: string | null; rows: AccessRow[] }[],
    locked = false
  ) => (
    <div className="grid gap-3 sm:grid-cols-2">
      {sections.map((section, i) => (
        <div key={section.titleKey ?? i} className="space-y-1.5">
          {section.titleKey && (
            <p className="text-muted-foreground text-[10px] max-sm:text-xs font-semibold tracking-wide uppercase">
              {t(section.titleKey)}
            </p>
          )}
          {section.rows.map((row) => {
            const granted = row.pages.filter((p) => value.includes(p)).length;
            return (
              <label
                key={row.key}
                className={cn(
                  "flex items-center gap-2 text-sm select-none max-sm:min-h-8",
                  locked ? "cursor-not-allowed opacity-70" : "cursor-pointer"
                )}
              >
                <RowCheckbox
                  className="rounded"
                  checked={locked ? true : granted === row.pages.length}
                  indeterminate={!locked && granted > 0 && granted < row.pages.length}
                  disabled={locked}
                  // No handler at all when locked: a disabled input already
                  // swallows real clicks, but a locked (master) checklist
                  // shouldn't be able to emit a change by ANY route.
                  onChange={locked ? undefined : (e) => toggle(row.pages, e.target.checked)}
                />
                {t(row.labelKey)}
              </label>
            );
          })}
        </div>
      ))}
    </div>
  );

  const renderSummaryGroup = (rows: AccessRow[]) => {
    const granted = rows.filter((row) => row.pages.some((p) => templatePages.includes(p)));
    if (granted.length === 0) return null;
    return (
      <div className="space-y-1">
        {granted.map((row) => (
          <div key={row.key} className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="text-primary h-3.5 w-3.5 shrink-0" />
            {t(row.labelKey)}
          </div>
        ))}
      </div>
    );
  };

  if (master) {
    return (
      <div className="space-y-3 rounded-lg border p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-muted-foreground text-xs font-semibold">{t("pages.staffAccessTitle")}</p>
          <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 text-[10px] max-sm:text-xs font-semibold tracking-wide text-amber-600 uppercase">
            {t("pages.staffAccessMasterBadge")}
          </span>
        </div>
        <p className="text-muted-foreground text-xs">{t("pages.staffAccessMasterHint")}</p>
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-primary text-[10px] max-sm:text-xs font-bold tracking-wide uppercase">
              {t("pages.staffAccessGroupPos")}
            </p>
            {renderEditableGroup([POS_SECTION], true)}
          </div>
          <div className="space-y-2 border-t pt-3">
            <p className="text-primary text-[10px] max-sm:text-xs font-bold tracking-wide uppercase">
              {t("pages.staffAccessGroupBackOffice")}
            </p>
            {renderEditableGroup(BACK_OFFICE_SECTIONS, true)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-lg border p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-muted-foreground text-xs font-semibold">{t("pages.staffAccessTitle")}</p>
        {showCustom && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-xs"
            onClick={() => onChange(templatePages)}
          >
            {t("pages.staffResetToRoleDefaults")}
          </Button>
        )}
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm select-none max-sm:min-h-8">
        <input
          type="checkbox"
          className="rounded"
          checked={showCustom}
          onChange={(e) => {
            const next = e.target.checked;
            setShowCustom(next);
            // Turning customization back off discards whatever was checked
            // and returns cleanly to the role's own template, rather than
            // leaving a half-customized set hidden behind the toggle.
            if (!next) onChange(templatePages);
          }}
        />
        {t("pages.staffCustomAccessToggle")}
      </label>

      {showCustom ? (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-primary text-[10px] max-sm:text-xs font-bold tracking-wide uppercase">
              {t("pages.staffAccessGroupPos")}
            </p>
            {renderEditableGroup([POS_SECTION])}
          </div>
          <div className="space-y-2 border-t pt-3">
            <p className="text-primary text-[10px] max-sm:text-xs font-bold tracking-wide uppercase">
              {t("pages.staffAccessGroupBackOffice")}
            </p>
            {renderEditableGroup(BACK_OFFICE_SECTIONS)}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-muted-foreground text-xs">
            {t("pages.staffTemplateHint").replace(
              "{role}",
              templateLabel ?? staffRoleLabel({ role, customRoleLabel: null }, t)
            )}
          </p>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <p className="text-primary text-[10px] max-sm:text-xs font-bold tracking-wide uppercase">
                {t("pages.staffAccessGroupPos")}
              </p>
              {renderSummaryGroup(POS_SECTION.rows) ?? (
                <p className="text-muted-foreground/60 text-xs">{t("pages.staffAccessNone")}</p>
              )}
            </div>
            <div className="space-y-1.5 border-t pt-3">
              <p className="text-primary text-[10px] max-sm:text-xs font-bold tracking-wide uppercase">
                {t("pages.staffAccessGroupBackOffice")}
              </p>
              {BACK_OFFICE_SECTIONS.some((section) =>
                section.rows.some((row) => row.pages.some((p) => templatePages.includes(p)))
              ) ? (
                BACK_OFFICE_SECTIONS.map((section) => (
                  <div key={section.titleKey}>{renderSummaryGroup(section.rows)}</div>
                ))
              ) : (
                <p className="text-muted-foreground/60 text-xs">{t("pages.staffAccessNone")}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
