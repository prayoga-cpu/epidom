import type { Locale } from "@/components/lang/i18n-provider";

/**
 * A number as people of each language type it: "15,5" in French, "22.000" in
 * Indonesian (twenty-two thousand), "1,200" in English and Thai. 0 when it is
 * not a positive number.
 */
export function parseAmount(raw: string, locale: Locale): number {
  const text = raw.replace(/[\s\u00a0\u202f]/g, "");
  const plain =
    locale === "id"
      ? text.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".")
      : locale === "fr"
        ? text.replace(",", ".")
        : text.replace(/,(?=\d{3}(\D|$))/g, "").replace(",", ".");
  const n = Number.parseFloat(plain);
  return Number.isFinite(n) && n > 0 ? n : 0;
}
