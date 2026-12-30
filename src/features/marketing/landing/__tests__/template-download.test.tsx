import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EagerI18nProvider } from "@/components/lang/i18n-provider-eager";

vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));

import { trackEvent } from "@/lib/analytics";
import { config } from "@/proxy";
import { TemplateDownload } from "../components/template-download";
import { LANDING_PAGES } from "../content";
import { relatedLandingLinks } from "../registry";

const pages = LANDING_PAGES.filter((page) => page.tool === "template");
const onDisk = (path: string) => resolve(process.cwd(), "public", path.slice(1));

describe("template pages", () => {
  beforeEach(() => vi.mocked(trackEvent).mockClear());

  it("exist in four languages, ten templates each", () => {
    expect(pages).toHaveLength(40);
    for (const locale of ["fr", "en", "id", "th"])
      expect(pages.filter((page) => page.locale === locale)).toHaveLength(10);
  });

  it("set a template exactly when the page's tool is one", () => {
    for (const page of LANDING_PAGES)
      expect(Boolean(page.template), page.slug).toBe(page.tool === "template");
  });

  it("offer files that exist and are what their name says", () => {
    for (const { slug, template } of pages) {
      expect(template!.file).toBe(`/templates/${slug}.xlsx`);
      expect(readFileSync(onDisk(template!.file)).subarray(0, 2).toString()).toBe("PK");
      if (template!.pdf)
        expect(readFileSync(onDisk(template!.pdf)).subarray(0, 5).toString()).toBe("%PDF-");
      for (const row of template!.rows) expect(row, slug).toHaveLength(template!.head.length);
    }
  });

  it("offer a PDF exactly when the page's title or description promises one", () => {
    for (const { slug, template, metaTitle, metaDescription } of pages) {
      expect(/PDF/.test(metaTitle + metaDescription), slug).toBe(Boolean(template!.pdf));
      expect(existsSync(onDisk(`/templates/${slug}.pdf`)), slug).toBe(Boolean(template!.pdf));
    }
  });

  it("link first to the feature that replaces the spreadsheet", () => {
    const first = (group: Parameters<typeof relatedLandingLinks>[0]) =>
      relatedLandingLinks(group, "fr")[0].slug;
    expect(first("staff-roster")).toBe("planning-personnel-restaurant");
    expect(first("drink-costing")).toBe("gestion-stock-restaurant");
    const links = relatedLandingLinks("allergen-chart", "en").map((link) => link.slug);
    expect(links).toHaveLength(12);
    expect(new Set(links).size).toBe(12);
    expect(links).not.toContain("allergen-matrix-template");
  });

  it("download without a session: the proxy leaves /templates/ alone", () => {
    const pageMatcher = new RegExp(`^${config.matcher[0]}$`);
    for (const { slug, template } of pages) {
      expect(pageMatcher.test(template!.file)).toBe(false);
      if (template!.pdf) expect(pageMatcher.test(template!.pdf)).toBe(false);
      expect(pageMatcher.test(`/${slug}`)).toBe(true);
    }
  });

  it("show the download first and record which file was taken", () => {
    const page = pages.find((p) => p.slug === "releve-temperature-frigo")!;
    expect(page.blocks[0].type).toBe("tool");
    render(
      <EagerI18nProvider initialLocale="fr">
        <TemplateDownload slug={page.slug} template={page.template!} />
      </EagerI18nProvider>
    );
    const pdf = screen.getByRole("link", { name: "Télécharger le PDF à imprimer" });
    expect(pdf).toHaveAttribute("href", "/templates/releve-temperature-frigo.pdf");
    expect(pdf).toHaveAttribute("download");
    pdf.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(pdf);
    expect(trackEvent).toHaveBeenCalledWith("template_download", {
      event_category: "engagement",
      event_label: page.slug,
      format: "pdf",
    });
  });
});
