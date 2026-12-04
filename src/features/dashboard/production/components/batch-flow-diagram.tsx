"use client";

import type { ReactNode } from "react";
import { useI18n } from "@/components/lang/i18n-provider";
import { usePhone } from "@/hooks/use-phone";

/**
 * The batch-production model, drawn as the bakery it was designed around:
 * sacks of flour become a tray of loaves at dawn, the loaves sit on a shelf,
 * and each sale takes one off that shelf.
 *
 * Why a diagram and not a list: the thing people get wrong is WHERE the
 * ingredients leave. In batch mode they leave once, at the bake — not again at
 * the till. Two arrows with different labels say that in a way three paragraphs
 * of copy do not.
 *
 * Inline SVG, no asset fetch, and every colour comes from a design token via
 * `currentColor` on themed wrappers, so it reads correctly in both themes.
 */
export function BatchFlowDiagram() {
  const { t } = useI18n();
  const phone = usePhone();

  const tr = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const caption = tr(
    "production.diagram.caption",
    "Ingredients leave once — when you bake. A sale just takes a loaf off the shelf. Sell more than you baked and we take the ingredients for those at the till instead, so nothing is counted twice."
  );
  const alt = tr(
    "production.diagram.alt",
    "Flour and butter become a batch of loaves, the loaves sit in stock, and each sale takes one loaf."
  );

  // Phone: the same three stages and two arrows, top to bottom, in HTML text
  // at 12-14 px. The wide drawing below scaled its 9-11 px labels down to 7-9
  // px at 520 px and still scrolled sideways inside a 354 px card. 700 shades:
  // words this small need 4.5:1 on the light card, which the 600s miss.
  if (phone) {
    return (
      <figure className="m-0 w-full min-w-0">
        <div role="img" aria-label={alt} className="flex flex-col items-stretch gap-1 text-left">
          <PhoneStage tone="text-amber-700 dark:text-amber-400" icon={<RawMaterialsIcon />}>
            <span className="text-sm font-medium">
              {tr("production.diagram.rawMaterials", "Flour, butter, yeast")}
            </span>
          </PhoneStage>
          <PhoneArrow
            tone="text-amber-700 dark:text-amber-400"
            label={tr("production.diagram.bake", "You bake")}
            detail={tr("production.diagram.ingredientsOut", "ingredients out")}
            strong
          />
          <PhoneStage tone="text-emerald-700 dark:text-emerald-400" icon={<LoavesIcon />}>
            <span className="text-sm font-semibold">
              {tr("production.diagram.counted", "20 loaves counted")}
            </span>
            <span className="text-xs">{tr("production.diagram.inStock", "In stock")}</span>
          </PhoneStage>
          <PhoneArrow
            tone="text-emerald-700 dark:text-emerald-400"
            label={tr("production.diagram.sell", "You sell")}
            detail={tr("production.diagram.oneOffShelf", "−1 loaf")}
          />
          <PhoneStage tone="text-foreground/70" icon={<ReceiptIcon />} neutral>
            <span className="text-sm font-medium">
              {tr("production.diagram.sale", "Sold at the till")}
            </span>
          </PhoneStage>
        </div>
        <figcaption className="text-muted-foreground mt-3 text-center text-xs leading-relaxed">
          {caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="m-0 w-full min-w-0">
      {/* Wide but scrollable rather than squashed: below ~420px the three
          stages would compress into illegibility, so the figure scrolls
          inside its own container and the page never moves sideways. */}
      <div className="-mx-2 overflow-x-auto px-2 sm:mx-0 sm:px-0">
        <svg
          viewBox="0 0 640 160"
          role="img"
          aria-label={alt}
          className="text-muted-foreground h-auto w-full min-w-[520px]"
        >
          <defs>
            {/* One arrowhead, recoloured per-use via the marker's context. */}
            <marker
              id="bfd-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
            </marker>
          </defs>

          {/* ── Stage 1: raw materials ─────────────────────────────────── */}
          <g className="text-amber-600 dark:text-amber-400">
            <rect
              x="6"
              y="34"
              width="140"
              height="82"
              rx="10"
              fill="currentColor"
              fillOpacity="0.08"
              stroke="currentColor"
              strokeOpacity="0.35"
            />
            {/* Wheat sheaf */}
            <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
              <path d="M70 84 V58" />
              <path d="M70 62 q-9 -5 -11 -13 q9 1 11 9" />
              <path d="M70 62 q9 -5 11 -13 q-9 1 -11 9" />
              <path d="M70 72 q-9 -5 -11 -13 q9 1 11 9" />
              <path d="M70 72 q9 -5 11 -13 q-9 1 -11 9" />
            </g>
            {/* Sack */}
            <path
              d="M56 84 h28 l4 16 a6 6 0 0 1 -6 6 h-24 a6 6 0 0 1 -6 -6 z"
              fill="currentColor"
              fillOpacity="0.25"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <text
              x="70"
              y="126"
              textAnchor="middle"
              className="fill-current text-[11px] font-medium"
            >
              {tr("production.diagram.rawMaterials", "Flour, butter, yeast")}
            </text>
          </g>

          {/* ── Arrow 1: the bake — this is where ingredients leave ─────── */}
          <g className="text-amber-600 dark:text-amber-400">
            <line
              x1="154"
              y1="75"
              x2="222"
              y2="75"
              stroke="currentColor"
              strokeWidth="2"
              markerEnd="url(#bfd-arrow)"
            />
            <text x="188" y="60" textAnchor="middle" className="fill-current text-[10px]">
              {tr("production.diagram.bake", "You bake")}
            </text>
            <text
              x="188"
              y="96"
              textAnchor="middle"
              className="fill-current text-[9px] font-semibold"
            >
              {tr("production.diagram.ingredientsOut", "ingredients out")}
            </text>
          </g>

          {/* ── Stage 2: finished goods on the shelf ───────────────────── */}
          <g className="text-emerald-600 dark:text-emerald-400">
            <rect
              x="230"
              y="34"
              width="152"
              height="82"
              rx="10"
              fill="currentColor"
              fillOpacity="0.08"
              stroke="currentColor"
              strokeOpacity="0.35"
            />
            {/* Three loaves on a shelf, centred in the widened box (230..382) */}
            <g fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.5">
              <path d="M260 78 q0 -14 15 -14 q15 0 15 14 z" />
              <path d="M291 78 q0 -14 15 -14 q15 0 15 14 z" />
              <path d="M322 78 q0 -14 15 -14 q15 0 15 14 z" />
            </g>
            <line x1="252" y1="78" x2="360" y2="78" stroke="currentColor" strokeWidth="2" />
            <text
              x="306"
              y="97"
              textAnchor="middle"
              className="fill-current text-[11px] font-semibold"
            >
              {tr("production.diagram.counted", "20 loaves counted")}
            </text>
            <text x="306" y="126" textAnchor="middle" className="fill-current text-[11px]">
              {tr("production.diagram.inStock", "In stock")}
            </text>
          </g>

          {/* ── Arrow 2: the sale — the shelf drops, ingredients do NOT ── */}
          <g className="text-emerald-600 dark:text-emerald-400">
            <line
              x1="390"
              y1="75"
              x2="458"
              y2="75"
              stroke="currentColor"
              strokeWidth="2"
              markerEnd="url(#bfd-arrow)"
            />
            <text x="424" y="60" textAnchor="middle" className="fill-current text-[10px]">
              {tr("production.diagram.sell", "You sell")}
            </text>
            <text x="424" y="96" textAnchor="middle" className="fill-current text-[9px]">
              {tr("production.diagram.oneOffShelf", "−1 loaf")}
            </text>
          </g>

          {/* ── Stage 3: the sale ──────────────────────────────────────── */}
          <g className="text-foreground/70">
            <rect
              x="466"
              y="34"
              width="140"
              height="82"
              rx="10"
              fill="currentColor"
              fillOpacity="0.06"
              stroke="currentColor"
              strokeOpacity="0.25"
            />
            {/* Receipt, centred in the widened box (466..606) */}
            <path
              d="M514 50 h44 v46 l-7 -5 l-7 5 l-7 -5 l-7 5 l-7 -5 l-9 5 z"
              fill="currentColor"
              fillOpacity="0.15"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
              <path d="M522 62 h28" />
              <path d="M522 72 h28" />
              <path d="M522 82 h18" />
            </g>
            <text x="536" y="126" textAnchor="middle" className="fill-current text-[11px]">
              {tr("production.diagram.sale", "Sold at the till")}
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="text-muted-foreground mt-3 text-center text-xs leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}

/** One stage of the phone diagram: its picture on the left, its words beside it. */
function PhoneStage({
  tone,
  icon,
  neutral = false,
  children,
}: {
  tone: string;
  icon: ReactNode;
  neutral?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`${tone} flex items-center gap-3 rounded-xl border border-current/35 px-3 py-2 ${
        neutral ? "bg-current/5" : "bg-current/8"
      }`}
    >
      <svg viewBox="0 0 48 40" className="h-10 w-12 shrink-0" aria-hidden>
        {icon}
      </svg>
      <div className="flex min-w-0 flex-col">{children}</div>
    </div>
  );
}

/** A downward arrow between two phone stages, with what happens along it. */
function PhoneArrow({
  tone,
  label,
  detail,
  strong = false,
}: {
  tone: string;
  label: string;
  detail: string;
  strong?: boolean;
}) {
  return (
    <div className={`${tone} flex items-center gap-3 py-0.5 pl-[26px]`}>
      <svg viewBox="0 0 12 28" className="h-7 w-3 shrink-0" aria-hidden>
        <line x1="6" y1="1" x2="6" y2="21" stroke="currentColor" strokeWidth="2" />
        <path d="M 1 19 L 6 27 L 11 19 z" fill="currentColor" />
      </svg>
      <span className="text-xs">
        {label} · <span className={strong ? "font-semibold" : undefined}>{detail}</span>
      </span>
    </div>
  );
}

/** The wheat sheaf over a sack, in a 48 x 40 box. */
function RawMaterialsIcon() {
  return (
    <>
      <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M24 26 V4" />
        <path d="M24 8 q-9 -5 -11 -8 q9 1 11 4" />
        <path d="M24 8 q9 -5 11 -8 q-9 1 -11 4" />
        <path d="M24 17 q-9 -5 -11 -10 q9 1 11 6" />
        <path d="M24 17 q9 -5 11 -10 q-9 1 -11 6" />
      </g>
      <path
        d="M12 26 h24 l3 9 a4 4 0 0 1 -4 4 h-22 a4 4 0 0 1 -4 -4 z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </>
  );
}

/** Three loaves on a shelf, in a 48 x 40 box. */
function LoavesIcon() {
  return (
    <>
      <g fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 26 q0 -12 7 -12 q7 0 7 12 z" />
        <path d="M17 26 q0 -12 7 -12 q7 0 7 12 z" />
        <path d="M31 26 q0 -12 7 -12 q7 0 7 12 z" />
      </g>
      <line x1="1" y1="26" x2="47" y2="26" stroke="currentColor" strokeWidth="2" />
    </>
  );
}

/** A till receipt, in a 48 x 40 box. */
function ReceiptIcon() {
  return (
    <>
      <path
        d="M14 3 h20 v32 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 z"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
        <path d="M18 11 h12" />
        <path d="M18 18 h12" />
        <path d="M18 25 h8" />
      </g>
    </>
  );
}
