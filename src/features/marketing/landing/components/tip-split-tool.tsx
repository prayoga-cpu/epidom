"use client";

import { useMemo, useState } from "react";
import { Plus, Printer } from "lucide-react";
import { INTL_LOCALES, useI18n, type Locale } from "@/components/lang/i18n-provider";
import { cn } from "@/lib/utils";
import { landingSlugIn } from "../registry";
import { parseAmount } from "../lib/parse-amount";
import { escapeHtml, printHtml } from "../lib/print-html";
import { splitTips, TEAM_LIMIT } from "../lib/tip-split";
import {
  RemoveButton,
  TOOL_CARD,
  TOOL_CURRENCY,
  TOOL_INPUT,
  ToolLimit,
  useToolUse,
} from "./tool-ui";

type Row = { key: number; name: string; hours: string; points: string };
type Example = {
  amount: string;
  setAside: string;
  equal: string;
  team: Array<[string, string, string]>;
};

/**
 * The week or month each page also works through in its text. Only the
 * Indonesian tool can take a part out first: its hotel rule does, while the
 * French, British and American rules the other pages quote forbid it.
 */
export const TIP_EXAMPLE: Record<Locale, Example> = {
  fr: {
    amount: "640",
    setAside: "0",
    equal: "0",
    team: [
      ["Camille", "35", "1"],
      ["Karim", "28", "1"],
      ["Léa", "20", "1"],
      ["Tom", "12", "0,5"],
    ],
  },
  en: {
    amount: "1240",
    setAside: "0",
    equal: "0",
    team: [
      ["Ava", "32", "1"],
      ["Ben", "30", "1"],
      ["Chloe", "24", "1"],
      ["Dan", "18", "0.5"],
    ],
  },
  id: {
    amount: "12.000.000",
    setAside: "5",
    equal: "50",
    team: [
      ["Ayu", "176", "1,5"],
      ["Budi", "176", "1"],
      ["Citra", "160", "1"],
      ["Dewa", "88", "1"],
    ],
  },
  th: {
    amount: "18000",
    setAside: "0",
    equal: "0",
    team: [
      ["แนน", "200", "1.5"],
      ["ต้น", "200", "1"],
      ["ฝน", "160", "1"],
      ["บาส", "80", "1"],
    ],
  },
};

/** One pot of tips or service charge, up to TEAM_LIMIT people. Nothing is sent or saved. */
export function TipSplitTool({ slug }: { slug: string }) {
  const { t, locale } = useI18n();
  const touch = useToolUse(slug);
  const example = TIP_EXAMPLE[locale];
  const [pool, setPool] = useState({
    amount: example.amount,
    setAside: example.setAside,
    equal: example.equal,
  });
  const [team, setTeam] = useState<Row[]>(() =>
    example.team.map(([name, hours, points], key) => ({ key, name, hours, points }))
  );
  const [nextKey, setNextKey] = useState(team.length);
  const currency = TOOL_CURRENCY[locale];
  const whole = currency === "IDR" || currency === "THB";

  const result = useMemo(
    () =>
      splitTips(
        team.map((r) => ({
          hours: parseAmount(r.hours, locale),
          points: parseAmount(r.points, locale),
        })),
        {
          amount: parseAmount(pool.amount, locale),
          setAside: parseAmount(pool.setAside, locale) / 100,
          equal: parseAmount(pool.equal, locale) / 100,
          unit: whole ? 1 : 0.01,
        }
      ),
    [team, pool, locale, whole]
  );
  const money = new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  });

  const edit = (key: number, patch: Partial<Row>) => {
    touch();
    setTeam((all) => all.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  };
  const remove = (key: number) => {
    touch();
    setTeam((all) => all.filter((r) => r.key !== key));
  };
  const add = () => {
    touch();
    setTeam((all) => [...all, { key: nextKey, name: "", hours: "", points: "1" }]);
    setNextKey((k) => k + 1);
  };
  const fields: Array<[keyof typeof pool, string]> = [
    ["amount", t("landing.tips.amount")],
    ...(locale === "id"
      ? [["setAside", t("landing.tips.setAside")] as [keyof typeof pool, string]]
      : []),
    ["equal", t("landing.tips.equal")],
  ];
  const print = () => {
    if (!result) return;
    const head = [
      t("landing.tips.person"),
      t("landing.tips.hours"),
      t("landing.tips.points"),
      t("landing.tips.share"),
      t("landing.tips.signature"),
    ];
    const body = team
      .map(
        (r, i) =>
          `<tr><td>${escapeHtml(r.name)}</td><td>${escapeHtml(r.hours)}</td><td>${escapeHtml(r.points)}</td><td>${escapeHtml(money.format(result.shares[i]!))}</td><td class="s"></td></tr>`
      )
      .join("");
    printHtml(`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><title>${escapeHtml(t("landing.tips.sheet"))}</title><style>
@page{size:A4;margin:18mm}body{font-family:"Helvetica Neue",Arial,sans-serif;color:#111;font-size:11pt}h1{font-size:18pt;margin:0 0 6mm}p{margin:0 0 3mm}
table{width:100%;border-collapse:collapse;margin-top:6mm}th,td{border:.3mm solid #888;padding:3mm 2.5mm;text-align:left}.s{width:55mm}</style></head><body>
<h1>${escapeHtml(t("landing.tips.sheet"))}</h1><p>${escapeHtml(t("landing.tips.period"))} ______________________</p>
<p>${escapeHtml(t("landing.tips.shared"))} <b>${escapeHtml(money.format(result.shared))}</b></p>
<table><thead><tr>${head.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></body></html>`);
  };
  const full = team.length >= TEAM_LIMIT;

  return (
    <div className={TOOL_CARD}>
      <p className="text-epi-cream-50/70 m-0 mb-3 text-sm leading-normal">
        {t("landing.tips.intro")}
      </p>
      <div className="grid grid-cols-2 items-end gap-2 sm:grid-cols-3">
        {fields.map(([key, label]) => (
          <label
            key={key}
            className={cn("min-w-0", key === "amount" && "col-span-2 sm:col-span-1")}
          >
            <span className="text-epi-cream-50/60 mb-1 block text-xs">{label}</span>
            <input
              inputMode="decimal"
              autoComplete="off"
              value={pool[key]}
              onChange={(e) => {
                touch();
                setPool({ ...pool, [key]: e.target.value });
              }}
              className={TOOL_INPUT}
            />
          </label>
        ))}
      </div>
      <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
        {team.map((row, i) => (
          <li key={row.key} className="rounded-xl border border-white/10 p-3">
            <div className="grid grid-cols-[1fr_1fr_40px] items-end gap-2 sm:grid-cols-[1fr_96px_96px_40px]">
              <label className="col-span-3 min-w-0 sm:col-span-1">
                <span className="text-epi-cream-50/60 mb-1 block text-xs">
                  {t("landing.tips.person")} {i + 1}
                </span>
                <input
                  value={row.name}
                  maxLength={40}
                  autoComplete="off"
                  onChange={(e) => edit(row.key, { name: e.target.value })}
                  className={cn(TOOL_INPUT, "text-left")}
                />
              </label>
              {(["hours", "points"] as const).map((key) => (
                <label key={key} className="min-w-0">
                  <span className="text-epi-cream-50/60 mb-1 block text-xs">
                    {key === "hours" ? t("landing.tips.hours") : t("landing.tips.points")}
                  </span>
                  <input
                    inputMode="decimal"
                    autoComplete="off"
                    value={row[key]}
                    onChange={(e) => edit(row.key, { [key]: e.target.value })}
                    className={TOOL_INPUT}
                  />
                </label>
              ))}
              <RemoveButton
                disabled={team.length <= 1}
                label={`${t("landing.tips.remove")} ${row.name || i + 1}`}
                onClick={() => remove(row.key)}
              />
            </div>
            {result && (
              <p className="text-epi-cream-50/70 m-0 mt-2 flex items-baseline justify-between gap-3 text-xs">
                {t("landing.tips.share")}
                <strong className="text-epi-cream-50 text-base tabular-nums">
                  {money.format(result.shares[i]!)}
                </strong>
              </p>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
        <button
          type="button"
          onClick={add}
          disabled={full}
          className="text-epi-gold-300 inline-flex min-h-10 items-center gap-2 text-sm font-medium disabled:opacity-40"
        >
          <Plus className="size-4" aria-hidden="true" />
          {t("landing.tips.add")}
        </button>
        <span className="text-epi-cream-50/60 text-xs">
          {t("landing.tips.count")
            .replace("{n}", String(team.length))
            .replace("{max}", String(TEAM_LIMIT))}
        </span>
      </div>
      {full && (
        <ToolLimit
          slug={slug}
          title={t("landing.tips.limitTitle").replace("{max}", String(TEAM_LIMIT))}
          body={t("landing.tips.limitBody")}
          link={{
            href: `/templates/${landingSlugIn("staff-roster", locale)}.xlsx`,
            label: t("landing.tips.limitFile"),
          }}
        />
      )}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
        <p aria-live="polite" className="text-epi-cream-50 m-0 text-sm">
          {result ? (
            <>
              {t("landing.tips.shared")}{" "}
              <strong className="tabular-nums">{money.format(result.shared)}</strong>
              {result.setAside > 0 && (
                <>. {t("landing.tips.kept").replace("{n}", money.format(result.setAside))}</>
              )}
            </>
          ) : (
            t("landing.tips.empty")
          )}
        </p>
        <button
          type="button"
          onClick={print}
          disabled={!result}
          className="text-epi-cream-50 inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/20 px-3 text-sm font-medium disabled:opacity-40"
        >
          <Printer className="size-4" aria-hidden="true" />
          {t("landing.tips.print")}
        </button>
      </div>
      <p className="text-epi-cream-50/60 m-0 mt-3 text-xs leading-normal">
        {t("landing.tips.note")}
      </p>
    </div>
  );
}
