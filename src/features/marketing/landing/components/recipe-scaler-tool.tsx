"use client";

import { useMemo, useState } from "react";
import { Copy, Plus } from "lucide-react";
import { INTL_LOCALES, useI18n, type Locale } from "@/components/lang/i18n-provider";
import { cn } from "@/lib/utils";
import { landingSlugIn } from "../registry";
import { parseAmount } from "../lib/parse-amount";
import { SCALER_LIMIT, scaleDecimals, scaleRecipe } from "../lib/recipe-scaler";
import { RemoveButton, TOOL_CARD, TOOL_INPUT, ToolLimit, useToolUse } from "./tool-ui";

type Row = { key: number; name: string; quantity: string; unit: string; flour: boolean };
type Example = {
  makes: string;
  wanted: string;
  weight: string;
  rows: Array<[string, string, string, boolean?]>;
};

/** The recipe each page also works through in its text. */
export const SCALER_EXAMPLE: Record<Locale, Example> = {
  fr: {
    makes: "4",
    wanted: "14",
    weight: "5000",
    rows: [
      ["Farine T65", "1000", "g", true],
      ["Eau", "680", "g"],
      ["Sel", "20", "g"],
      ["Levure fraîche", "10", "g"],
    ],
  },
  en: {
    makes: "6",
    wanted: "21",
    weight: "5000",
    rows: [
      ["Flour", "1000", "g", true],
      ["Water", "620", "g"],
      ["Salt", "25", "g"],
      ["Olive oil", "30", "g"],
      ["Dry yeast", "5", "g"],
    ],
  },
  id: {
    makes: "40",
    wanted: "100",
    weight: "5000",
    rows: [
      ["Tepung terigu", "1000", "g", true],
      ["Air", "500", "ml"],
      ["Gula", "120", "g"],
      ["Mentega", "100", "g"],
      ["Ragi", "12", "g"],
    ],
  },
  th: {
    makes: "24",
    wanted: "60",
    weight: "5000",
    rows: [
      ["แป้งขนมปัง", "1000", "g", true],
      ["นมสด", "620", "ml"],
      ["น้ำตาล", "100", "g"],
      ["เนย", "80", "g"],
      ["ยีสต์", "10", "g"],
    ],
  },
};

/** One recipe, more or fewer portions, up to SCALER_LIMIT ingredients. Nothing is sent or saved. */
export function RecipeScalerTool({ slug }: { slug: string }) {
  const { t, locale } = useI18n();
  const touch = useToolUse(slug);
  const example = SCALER_EXAMPLE[locale];
  const [rows, setRows] = useState<Row[]>(() =>
    example.rows.map(([name, quantity, unit, flour = false], key) => ({
      key,
      name,
      quantity,
      unit,
      flour,
    }))
  );
  const [nextKey, setNextKey] = useState(rows.length);
  const [by, setBy] = useState<"portions" | "weight">("portions");
  const [target, setTarget] = useState({
    makes: example.makes,
    wanted: example.wanted,
    weight: example.weight,
  });
  const [copied, setCopied] = useState(false);
  const n = (raw: string) => parseAmount(raw, locale);

  const result = useMemo(
    () =>
      scaleRecipe(
        rows.map((r) => ({
          quantity: parseAmount(r.quantity, locale),
          unit: r.unit,
          flour: r.flour,
        })),
        by === "portions"
          ? {
              by,
              makes: parseAmount(target.makes, locale),
              wanted: parseAmount(target.wanted, locale),
            }
          : { by, grams: parseAmount(target.weight, locale) }
      ),
    [rows, by, target, locale]
  );
  const number = (x: number, digits = scaleDecimals(x)) =>
    new Intl.NumberFormat(INTL_LOCALES[locale], { maximumFractionDigits: digits }).format(x);
  const pct = new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: "percent",
    maximumFractionDigits: 1,
  });

  const change = () => {
    touch();
    setCopied(false);
  };
  const edit = (key: number, patch: Partial<Row>) => {
    change();
    setRows((all) => all.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  };
  const remove = (key: number) => {
    change();
    setRows((all) => all.filter((r) => r.key !== key));
  };
  const add = () => {
    change();
    setRows((all) => [...all, { key: nextKey, name: "", quantity: "", unit: "g", flour: false }]);
    setNextKey((k) => k + 1);
  };
  const copy = async () => {
    if (!result) return;
    const text = rows
      .flatMap((r, i) =>
        n(r.quantity) > 0 ? [`${r.name}: ${number(result.rows[i]!.quantity)} ${r.unit}`.trim()] : []
      )
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  const full = rows.length >= SCALER_LIMIT;
  const targets =
    by === "portions"
      ? ([
          ["makes", t("landing.scaler.makes")],
          ["wanted", t("landing.scaler.wanted")],
        ] as const)
      : ([["weight", t("landing.scaler.weight")]] as const);

  return (
    <div className={TOOL_CARD}>
      <p className="text-epi-cream-50/70 m-0 mb-3 text-sm leading-normal">
        {t("landing.scaler.intro")}
      </p>
      <div className="grid grid-cols-2 items-end gap-2 sm:grid-cols-3">
        <label className="col-span-2 min-w-0 sm:col-span-1">
          <span className="text-epi-cream-50/60 mb-1 block text-xs">{t("landing.scaler.by")}</span>
          <select
            value={by}
            onChange={(e) => {
              change();
              setBy(e.target.value as "portions" | "weight");
            }}
            className={cn(TOOL_INPUT, "text-left")}
          >
            <option value="portions">{t("landing.scaler.byPortions")}</option>
            <option value="weight">{t("landing.scaler.byWeight")}</option>
          </select>
        </label>
        {targets.map(([key, label]) => (
          <label key={key} className="min-w-0">
            <span className="text-epi-cream-50/60 mb-1 block text-xs">{label}</span>
            <input
              inputMode="decimal"
              autoComplete="off"
              value={target[key]}
              onChange={(e) => {
                change();
                setTarget({ ...target, [key]: e.target.value });
              }}
              className={TOOL_INPUT}
            />
          </label>
        ))}
      </div>

      <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
        {rows.map((row, i) => {
          const r = result?.rows[i];
          return (
            <li key={row.key} className="rounded-xl border border-white/10 p-3">
              <div className="grid grid-cols-[1fr_88px_64px_40px] items-end gap-2">
                <label className="col-span-4 min-w-0 sm:col-span-1">
                  <span className="text-epi-cream-50/60 mb-1 block text-xs">
                    {t("landing.scaler.ingredient")} {i + 1}
                  </span>
                  <input
                    value={row.name}
                    maxLength={60}
                    onChange={(e) => edit(row.key, { name: e.target.value })}
                    className={cn(TOOL_INPUT, "text-left")}
                  />
                </label>
                <label className="min-w-0">
                  <span className="text-epi-cream-50/60 mb-1 block text-xs">
                    {t("landing.scaler.quantity")}
                  </span>
                  <input
                    inputMode="decimal"
                    autoComplete="off"
                    value={row.quantity}
                    onChange={(e) => edit(row.key, { quantity: e.target.value })}
                    className={TOOL_INPUT}
                  />
                </label>
                <label className="col-span-2 min-w-0 sm:col-span-1">
                  <span className="text-epi-cream-50/60 mb-1 block text-xs">
                    {t("landing.scaler.unit")}
                  </span>
                  <input
                    value={row.unit}
                    maxLength={12}
                    onChange={(e) => edit(row.key, { unit: e.target.value })}
                    className={cn(TOOL_INPUT, "text-left")}
                  />
                </label>
                <RemoveButton
                  disabled={rows.length <= 1}
                  label={`${t("landing.scaler.remove")} ${row.name || i + 1}`}
                  onClick={() => remove(row.key)}
                />
              </div>
              <div className="mt-1 flex min-h-8 flex-wrap items-center justify-between gap-x-3 text-xs">
                <label className="text-epi-cream-50/70 inline-flex min-h-8 items-center gap-2">
                  <input
                    type="checkbox"
                    checked={row.flour}
                    onChange={(e) => edit(row.key, { flour: e.target.checked })}
                    className="size-4"
                  />
                  {t("landing.scaler.flour")}
                </label>
                {r && n(row.quantity) > 0 && (
                  <span className="text-epi-cream-50/70 text-right">
                    {r.share !== null && <>{pct.format(r.share)} · </>}
                    <strong className="text-epi-cream-50 text-base tabular-nums">
                      {number(r.quantity)} {row.unit}
                    </strong>
                  </span>
                )}
              </div>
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
          {t("landing.scaler.add")}
        </button>
        <span className="text-epi-cream-50/60 text-xs">
          {t("landing.scaler.count")
            .replace("{n}", String(rows.length))
            .replace("{max}", String(SCALER_LIMIT))}
        </span>
      </div>
      {full && (
        <ToolLimit
          slug={slug}
          title={t("landing.scaler.limitTitle").replace("{max}", String(SCALER_LIMIT))}
          body={t("landing.scaler.limitBody")}
          link={{
            href: `/templates/${landingSlugIn("recipe-costing-template", locale)}.xlsx`,
            label: t("landing.scaler.limitFile"),
          }}
        />
      )}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
        <p aria-live="polite" className="text-epi-cream-50 m-0 text-sm">
          {result
            ? `${t("landing.scaler.factor").replace("{n}", number(result.factor, 2))}${result.grams > 0 ? `. ${t("landing.scaler.total").replace("{n}", number(result.grams / 1000, 2))}` : ""}${result.grams > 0 && result.unweighed > 0 ? ` ${t("landing.scaler.unweighed").replace("{n}", String(result.unweighed))}` : ""}`
            : t("landing.scaler.empty")}
        </p>
        <button
          type="button"
          onClick={copy}
          disabled={!result}
          className="text-epi-cream-50 inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/20 px-3 text-sm font-medium disabled:opacity-40"
        >
          <Copy className="size-4" aria-hidden="true" />
          {copied ? t("landing.scaler.copied") : t("landing.scaler.copy")}
        </button>
      </div>
      <p className="text-epi-cream-50/60 m-0 mt-3 text-xs leading-normal">
        {t("landing.scaler.note")}
      </p>
    </div>
  );
}
