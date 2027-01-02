"use client";

import Link from "next/link";
import { useI18n } from "@/components/lang/i18n-provider";
import { trackEvent } from "@/lib/analytics";
import { getLocalizedPath } from "@/lib/i18n-routing";
import type { FreeLimit } from "../content/free-limits";

/**
 * Right under a free file or tool: where it stops, what Epidom does instead and
 * on which plan, then the next step. The one place on the page that turns a
 * download into a visit to the pricing page or a question to the team.
 */
export function FreeLimits({
  slug,
  limits,
  cta,
}: {
  slug: string;
  limits: FreeLimit[];
  cta: { href: string; label: string };
}) {
  const { t, locale } = useI18n();
  if (limits.length === 0) return null;
  const track = (where: string) =>
    trackEvent("cta_click", {
      event_category: "engagement",
      event_label: `landing_${slug}_limits_${where}`,
    });

  return (
    <section
      aria-labelledby="free-limits"
      className="epi-section"
      style={{ paddingTop: 8, paddingBottom: 24 }}
    >
      <div className="epi-container" style={{ maxWidth: 820 }}>
        <div className="rounded-xl border border-[rgba(217,174,59,0.35)] bg-[rgba(217,174,59,0.05)] p-3 sm:p-6">
          <h2
            id="free-limits"
            className="m-0 text-base font-semibold sm:text-xl"
            style={{ color: "var(--epi-cream-50)" }}
          >
            {t("landing.limits.title")}
          </h2>
          <ul className="m-0 mt-2 list-none p-0">
            {limits.map((limit) => (
              <li
                key={limit.cannot}
                className="grid gap-x-6 gap-y-1 border-t border-white/10 py-2.5 first:border-t-0 sm:grid-cols-[1fr_1.35fr]"
              >
                <span
                  className="text-sm leading-normal"
                  style={{ color: "rgba(251,249,228,0.72)" }}
                >
                  <span aria-hidden="true">✕ </span>
                  {limit.cannot}
                </span>
                <span className="text-sm leading-normal" style={{ color: "var(--epi-cream-50)" }}>
                  {limit.epidom}{" "}
                  <span
                    className="text-xs whitespace-nowrap"
                    style={{ color: "var(--epi-gold-300)" }}
                  >
                    {limit.plan === "free"
                      ? t("landing.limits.free")
                      : t("landing.limits.plan").replace("{plan}", limit.plan)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={cta.href}
              onClick={() => track("main")}
              className="inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-bold"
              style={{ background: "var(--epi-gold-500)", color: "var(--epi-navy-900)" }}
            >
              {cta.label}
            </a>
            <Link
              href={getLocalizedPath("/contact", locale)}
              onClick={() => track("contact")}
              className="inline-flex min-h-9 items-center text-sm underline underline-offset-4"
              style={{ color: "var(--epi-gold-300)" }}
            >
              {t("landing.limits.contact")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
