"use client";

import { useI18n } from "@/components/lang/i18n-provider";
import { trackEvent } from "@/lib/analytics";
import type { LandingTemplate } from "../types";

/**
 * The free file of a template page: download first, then what it looks like
 * inside. No form and no e-mail: the page says so, and it is what brings
 * people back.
 */
export function TemplateDownload({ slug, template }: { slug: string; template: LandingTemplate }) {
  const { t } = useI18n();
  const track = (format: "xlsx" | "pdf") =>
    trackEvent("template_download", { event_category: "engagement", event_label: slug, format });
  const button =
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-[15px] font-bold transition-all hover:-translate-y-px";

  return (
    <section className="epi-section" style={{ paddingTop: 8, paddingBottom: 24 }}>
      <div className="epi-container" style={{ maxWidth: 820 }}>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={template.file}
            download
            onClick={() => track("xlsx")}
            className={button}
            style={{ background: "var(--epi-gold-500)", color: "var(--epi-navy-900)" }}
          >
            {t("landing.template.excel")}
          </a>
          {template.pdf && (
            <a
              href={template.pdf}
              download
              onClick={() => track("pdf")}
              className={`${button} border border-[rgba(217,174,59,0.5)]`}
              style={{ color: "var(--epi-cream-50)" }}
            >
              {t("landing.template.pdf")}
            </a>
          )}
        </div>
        <p style={{ margin: "12px 0 20px", fontSize: 14, color: "rgba(251,249,228,0.72)" }}>
          {t("landing.template.note")}
        </p>

        <figure className="m-0 overflow-hidden rounded-xl border border-white/12">
          <figcaption
            className="px-3 py-2.5 text-sm font-semibold"
            style={{ color: "var(--epi-cream-50)", background: "rgba(255,255,255,0.04)" }}
          >
            {template.title}
          </figcaption>
          <div
            className="overflow-x-auto"
            tabIndex={0}
            role="region"
            aria-label={`${t("landing.template.preview")} ${template.title}`}
          >
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr>
                  {template.head.map((label) => (
                    <th
                      key={label}
                      scope="col"
                      className="px-3 py-2 align-bottom font-semibold"
                      style={{ color: "var(--epi-gold-300)", minWidth: 76 }}
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {template.rows.map((row, i) => (
                  <tr key={i} className="border-t border-white/8">
                    {row.map((value, j) => (
                      <td
                        key={j}
                        className="px-3 py-2 align-top"
                        style={{ color: "rgba(251,249,228,0.82)" }}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
        <p style={{ margin: "12px 0 0", fontSize: 13, color: "rgba(251,249,228,0.6)" }}>
          {t("landing.template.sheets")} {template.sheets.join(" · ")}
        </p>
      </div>
    </section>
  );
}
