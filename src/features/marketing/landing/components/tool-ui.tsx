"use client";

import { useEffect, useRef } from "react";
import { Trash2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { Locale } from "@/components/lang/i18n-provider";

/** Pieces the free tools share: inputs, the first-use event, and the "that is the limit" note. */
export const TOOL_INPUT =
  "bg-epi-navy-850 text-epi-cream-50 focus-visible:border-epi-gold-500 h-10 w-full min-w-0 rounded-lg border border-white/15 px-2.5 text-right text-base tabular-nums outline-none";
export const TOOL_CARD = "rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:p-6";

/** The currency each language's example is in. The Thai page counts in baht, unlike the plans. */
export const TOOL_CURRENCY: Record<Locale, string> = { fr: "EUR", en: "USD", id: "IDR", th: "THB" };

/** Sends `tool_use` once, at the first change. */
export function useToolUse(slug: string): () => void {
  const used = useRef(false);
  return () => {
    if (used.current) return;
    used.current = true;
    trackEvent("tool_use", { event_category: "engagement", event_label: slug });
  };
}

export function ToolLimit({
  slug,
  title,
  body,
  link,
}: {
  slug: string;
  title: string;
  body: string;
  link: { href: string; label: string };
}) {
  useEffect(
    () => trackEvent("tool_limit", { event_category: "engagement", event_label: slug }),
    [slug]
  );
  return (
    <div
      role="status"
      className="mt-3 rounded-xl border border-[rgba(217,174,59,0.4)] bg-[rgba(217,174,59,0.06)] p-3"
    >
      <p className="text-epi-cream-50 m-0 text-sm font-semibold">{title}</p>
      <p className="text-epi-cream-50/75 m-0 mt-1 text-sm leading-normal">
        {body}{" "}
        <a
          href={link.href}
          download
          onClick={() =>
            trackEvent("template_download", {
              event_category: "engagement",
              event_label: slug,
              format: "xlsx",
            })
          }
          className="text-epi-gold-300 underline underline-offset-4"
        >
          {link.label}
        </a>
      </p>
    </div>
  );
}

export function RemoveButton({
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
