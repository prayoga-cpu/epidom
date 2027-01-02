"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { INTL_LOCALES, useI18n, type Locale } from "@/components/lang/i18n-provider";
import { cn } from "@/lib/utils";
import { analyseMenu, DISH_LIMIT, type DishClass } from "../lib/menu-engineering";
import { parseAmount } from "../lib/parse-amount";
import { TOOL_CARD, TOOL_CURRENCY, TOOL_INPUT, ToolLimit, useToolUse } from "./tool-ui";

type Row = { key: number; name: string; price: string; cost: string; sold: string };
type Example = ReadonlyArray<readonly [name: string, price: string, cost: string, sold: string]>;

/** One family of dishes per language, also worked through in the page's text. Examples, not averages. */
export const MENU_EXAMPLE: Record<Locale, Example> = {
  fr: [
    ["Burger maison", "15,50", "5,20", "310"],
    ["Entrecôte frites", "24", "11,20", "180"],
    ["Pâtes fraîches", "13", "2,90", "250"],
    ["Salade César", "13,50", "3,90", "90"],
    ["Poisson du jour", "21", "8,20", "70"],
  ],
  en: [
    ["Smashed avocado", "19", "5.20", "310"],
    ["Eggs benedict", "22", "7.40", "240"],
    ["Chicken burger", "21", "8.10", "180"],
    ["Grain salad", "18", "4.60", "70"],
    ["Fish of the day", "29", "14.50", "60"],
  ],
  id: [
    ["Es kopi susu", "22.000", "7.500", "620"],
    ["Cappuccino", "28.000", "8.500", "240"],
    ["Americano", "20.000", "4.500", "210"],
    ["Matcha latte", "32.000", "13.000", "90"],
    ["Cokelat dingin", "28.000", "12.500", "60"],
  ],
  th: [
    ["ผัดกะเพราไก่", "80", "28", "520"],
    ["ผัดไทยกุ้งสด", "120", "48", "260"],
    ["ต้มยำกุ้ง", "160", "70", "110"],
    ["ข้าวผัดหมู", "75", "25", "90"],
    ["แกงเขียวหวาน", "110", "42", "80"],
  ],
};

const COLOUR: Record<DishClass, string> = {
  star: "border-emerald-300/40 text-emerald-300",
  workhorse: "border-sky-300/40 text-sky-300",
  puzzle: "border-amber-300/40 text-amber-300",
  weak: "border-red-300/40 text-red-300",
};
const KINDS: DishClass[] = ["star", "workhorse", "puzzle", "weak"];
const FIELDS = ["price", "cost", "sold"] as const;

/** Menu engineering for one family of dishes, up to DISH_LIMIT lines. Nothing is sent or saved. */
export function MenuEngineeringTool({ slug, file }: { slug: string; file: string }) {
  const { t, locale } = useI18n();
  const touch = useToolUse(slug);
  const [rows, setRows] = useState<Row[]>(() =>
    MENU_EXAMPLE[locale].map(([name, price, cost, sold], key) => ({ key, name, price, cost, sold }))
  );
  const [nextKey, setNextKey] = useState(rows.length);

  const result = useMemo(
    () =>
      analyseMenu(
        rows.map((r) => ({
          price: parseAmount(r.price, locale),
          cost: parseAmount(r.cost, locale),
          sold: parseAmount(r.sold, locale),
        }))
      ),
    [rows, locale]
  );
  const currency = TOOL_CURRENCY[locale];
  const money = new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: currency === "IDR" ? 0 : 2,
  });
  const pct = new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: "percent",
    maximumFractionDigits: 0,
  });
  const names = {
    star: t("landing.menuTool.star"),
    workhorse: t("landing.menuTool.workhorse"),
    puzzle: t("landing.menuTool.puzzle"),
    weak: t("landing.menuTool.weak"),
  };
  const advice = {
    star: t("landing.menuTool.starDo"),
    workhorse: t("landing.menuTool.workhorseDo"),
    puzzle: t("landing.menuTool.puzzleDo"),
    weak: t("landing.menuTool.weakDo"),
  };
  const labels = {
    price: t("landing.menuTool.price"),
    cost: t("landing.menuTool.cost"),
    sold: t("landing.menuTool.sold"),
  };

  const edit = (key: number, patch: Partial<Row>) => {
    touch();
    setRows((all) => all.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  };
  const add = () => {
    touch();
    setRows((all) => [...all, { key: nextKey, name: "", price: "", cost: "", sold: "" }]);
    setNextKey((k) => k + 1);
  };
  const remove = (key: number) => {
    touch();
    setRows((all) => all.filter((r) => r.key !== key));
  };
  const full = rows.length >= DISH_LIMIT;

  return (
    <div className={TOOL_CARD}>
      <p className="text-epi-cream-50/70 m-0 mb-3 text-sm leading-normal">
        {t("landing.menuTool.intro")}
      </p>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {rows.map((row, i) => {
          const r = result?.dishes[i];
          return (
            <li key={row.key} className="rounded-xl border border-white/10 p-3">
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-[1.6fr_1fr_1fr_1fr_auto] sm:items-end">
                <div className="col-span-3 flex items-end gap-2 sm:col-span-1">
                  <label className="min-w-0 flex-1">
                    <span className="text-epi-cream-50/60 mb-1 block text-xs">
                      {t("landing.menuTool.dish")} {i + 1}
                    </span>
                    <input
                      value={row.name}
                      maxLength={60}
                      onChange={(e) => edit(row.key, { name: e.target.value })}
                      className={cn(TOOL_INPUT, "text-left")}
                    />
                  </label>
                  <RemoveButton
                    className="sm:hidden"
                    disabled={rows.length <= 2}
                    label={`${t("landing.menuTool.remove")} ${row.name || i + 1}`}
                    onClick={() => remove(row.key)}
                  />
                </div>
                {FIELDS.map((field) => (
                  <label key={field} className="min-w-0">
                    <span className="text-epi-cream-50/60 mb-1 block text-xs">{labels[field]}</span>
                    <input
                      inputMode="decimal"
                      autoComplete="off"
                      value={row[field]}
                      onChange={(e) => edit(row.key, { [field]: e.target.value })}
                      className={TOOL_INPUT}
                    />
                  </label>
                ))}
                <RemoveButton
                  className="hidden sm:inline-flex"
                  disabled={rows.length <= 2}
                  label={`${t("landing.menuTool.remove")} ${row.name || i + 1}`}
                  onClick={() => remove(row.key)}
                />
              </div>
              {r && (
                <p className="text-epi-cream-50/75 m-0 mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span
                    className={cn("rounded-full border px-2 py-0.5 font-semibold", COLOUR[r.kind])}
                  >
                    {names[r.kind]}
                  </span>
                  <span>
                    {t("landing.menuTool.margin")}{" "}
                    <span className="text-epi-cream-50 tabular-nums">{money.format(r.margin)}</span>
                  </span>
                  <span>
                    {t("landing.menuTool.share")}{" "}
                    <span className="text-epi-cream-50 tabular-nums">{pct.format(r.share)}</span>
                  </span>
                </p>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
        <button
          type="button"
          onClick={add}
          disabled={full}
          className="text-epi-gold-300 inline-flex min-h-10 items-center gap-2 text-sm font-medium disabled:opacity-40"
        >
          <Plus className="size-4" aria-hidden="true" />
          {t("landing.menuTool.add")}
        </button>
        <span className="text-epi-cream-50/60 text-xs">
          {t("landing.menuTool.count")
            .replace("{n}", String(rows.length))
            .replace("{max}", String(DISH_LIMIT))}
        </span>
      </div>
      {full && (
        <ToolLimit
          slug={slug}
          title={t("landing.menuTool.limitTitle").replace("{max}", String(DISH_LIMIT))}
          body={t("landing.menuTool.limitBody")}
          link={{ href: file, label: t("landing.menuTool.limitFile") }}
        />
      )}

      <div aria-live="polite" className="mt-4 border-t border-white/10 pt-3">
        {result ? (
          <>
            <p className="text-epi-cream-50 m-0 text-sm">
              {t("landing.menuTool.average")}{" "}
              <strong className="tabular-nums">{money.format(result.averageMargin)}</strong>
              {". "}
              {t("landing.menuTool.popularFrom").replace("{pct}", pct.format(result.popularFrom))}
            </p>
            <dl className="m-0 mt-3 grid gap-2 sm:grid-cols-2">
              {KINDS.map((kind) => {
                const list = rows
                  .filter((_, i) => result.dishes[i]?.kind === kind)
                  .map((r) => r.name || "–");
                return (
                  <div key={kind} className={cn("rounded-xl border p-3", COLOUR[kind])}>
                    <dt className="text-sm font-semibold">{names[kind]}</dt>
                    <dd className="text-epi-cream-50 m-0 mt-0.5 text-sm break-words">
                      {list.length > 0 ? list.join(", ") : t("landing.menuTool.none")}
                    </dd>
                    <dd className="text-epi-cream-50/70 m-0 mt-1 text-xs leading-normal">
                      {advice[kind]}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </>
        ) : (
          <p className="text-epi-cream-50/70 m-0 text-sm">{t("landing.menuTool.empty")}</p>
        )}
      </div>
      <p className="text-epi-cream-50/60 m-0 mt-3 text-xs leading-normal">
        {t("landing.menuTool.note")}{" "}
        <a href={file} download className="text-epi-gold-300 underline underline-offset-4">
          {t("landing.menuTool.limitFile")}
        </a>
      </p>
    </div>
  );
}

function RemoveButton({
  label,
  disabled,
  onClick,
  className,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "text-epi-cream-50/60 hover:text-epi-cream-50 inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 disabled:opacity-30",
        className
      )}
    >
      <Trash2 className="size-4" aria-hidden="true" />
    </button>
  );
}
