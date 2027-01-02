import type { Locale } from "@/components/lang/i18n-provider";

/**
 * Every landing page's slug and language, and nothing else, so the proxy can
 * route them without importing their content. content/index.ts must list
 * exactly these pages (registry.test.ts), and each slug has a route folder at
 * src/app/(marketing)/<slug>/page.tsx (also tested).
 *
 * A page exists in ONE language: `/id/aplikasi-kasir-cafe` is the page; the
 * same slug under another prefix is sent there with a permanent redirect by
 * the proxy, and the visitor's language never redirects it away.
 */
export const LANDING_GROUPS = {
  "best-pos": {
    fr: "meilleur-logiciel-caisse-restaurant",
    en: "best-pos-system-for-cafe",
    id: "aplikasi-kasir-terbaik",
    th: "best-pos-system-for-cafe-th",
  },
  "pos-price": {
    fr: "prix-logiciel-caisse-restaurant",
    en: "pos-system-cost",
    id: "harga-aplikasi-kasir",
    th: "pos-system-cost-th",
  },
  "recipe-cost": {
    fr: "calcul-cout-de-revient",
    id: "kalkulator-hpp",
    en: "recipe-cost-calculator",
    th: "recipe-cost-calculator-th",
  },
  commission: {
    fr: "calcul-commission-uber-eats",
    id: "kalkulator-komisi-gofood",
    en: "delivery-app-commission-calculator",
    th: "delivery-app-commission-calculator-th",
  },
  "menu-engineering": {
    fr: "menu-engineering-restaurant",
    en: "menu-engineering-calculator",
    id: "menu-engineering-cafe",
    th: "menu-engineering-calculator-th",
  },
  "break-even": {
    fr: "seuil-de-rentabilite-restaurant",
    en: "restaurant-break-even-calculator",
    id: "kalkulator-bep",
    th: "restaurant-break-even-calculator-th",
  },
  "recipe-scaler": {
    fr: "convertisseur-quantite-recette",
    en: "recipe-scaler",
    id: "kalkulator-resep",
    th: "recipe-scaler-th",
  },
  "tip-split": {
    fr: "calcul-repartition-pourboires",
    en: "tip-split-calculator",
    id: "kalkulator-service-charge",
    th: "tip-split-calculator-th",
  },
  "recipe-costing-template": {
    fr: "fiche-technique-cuisine-excel",
    en: "recipe-costing-template",
    id: "template-hpp-excel",
    th: "recipe-costing-template-th",
  },
  "temperature-log": {
    fr: "releve-temperature-frigo",
    en: "temperature-log-sheet",
    id: "form-suhu-kulkas",
    th: "temperature-log-sheet-th",
  },
  "cleaning-schedule": {
    fr: "plan-de-nettoyage-cuisine",
    en: "kitchen-cleaning-schedule",
    id: "jadwal-kebersihan-dapur",
    th: "kitchen-cleaning-schedule-th",
  },
  "stock-count": {
    fr: "inventaire-restaurant-excel",
    en: "restaurant-inventory-template",
    id: "template-stock-opname-cafe",
    th: "restaurant-inventory-template-th",
  },
  "opening-budget": {
    fr: "business-plan-restaurant-excel",
    en: "cafe-start-up-costs",
    id: "modal-buka-cafe",
    th: "cafe-start-up-costs-th",
  },
  "allergen-chart": {
    fr: "tableau-allergenes-restaurant",
    en: "allergen-matrix-template",
    id: "daftar-alergen-menu",
    th: "allergen-matrix-template-th",
  },
  "staff-roster": {
    fr: "planning-restaurant-excel",
    en: "restaurant-roster-template",
    id: "template-jadwal-shift-excel",
    th: "restaurant-roster-template-th",
  },
  "opening-checklist": {
    fr: "check-list-ouverture-fermeture-restaurant",
    en: "restaurant-opening-closing-checklist",
    id: "sop-buka-tutup-cafe",
    th: "opening-closing-checklist-th",
  },
  "profit-loss": {
    fr: "tableau-de-bord-restaurant-excel",
    en: "restaurant-profit-and-loss-template",
    id: "laporan-keuangan-cafe-excel",
    th: "restaurant-profit-and-loss-template-th",
  },
  "drink-costing": {
    fr: "fiche-technique-cocktail-excel",
    en: "drink-costing-template",
    id: "template-hpp-minuman",
    th: "drink-costing-template-th",
  },
  "opening-rules": {
    fr: "autorisations-ouvrir-restaurant",
    en: "licences-to-open-a-cafe-australia",
    id: "izin-usaha-cafe",
    th: "restaurant-licence-thailand-th",
  },
  "menu-template": {
    fr: "modele-menu-restaurant-excel",
    en: "restaurant-menu-template",
    id: "template-menu-cafe",
    th: "restaurant-menu-template-th",
  },
  "price-labels": {
    fr: "etiquettes-prix-a-imprimer",
    en: "printable-price-labels",
    id: "label-harga-siap-cetak",
    th: "printable-price-labels-th",
  },
  "qr-menu": {
    fr: "menu-qr-code-gratuit",
    id: "menu-qr-code-gratis",
    en: "free-qr-code-menu",
    th: "free-qr-code-menu-th",
  },
  "online-ordering": {
    fr: "commande-en-ligne-restaurant",
    id: "pesan-online-tanpa-komisi",
    en: "commission-free-online-ordering",
    th: "commission-free-online-ordering-th",
  },
  cafe: { id: "aplikasi-kasir-cafe", en: "cafe-pos-system", th: "cafe-pos-system-th" },
  restaurant: { id: "aplikasi-kasir-restoran", th: "restaurant-pos-system-th" },
  bakery: { id: "aplikasi-kasir-toko-roti", en: "bakery-pos-system", th: "bakery-pos-system-th" },
  offline: {
    fr: "caisse-hors-ligne",
    id: "aplikasi-kasir-offline",
    en: "offline-pos-system",
    th: "offline-pos-system-th",
  },
  "kitchen-display": {
    fr: "ecran-cuisine-kds",
    id: "layar-dapur-kds",
    en: "kitchen-display-system",
    th: "kitchen-display-system-th",
  },
  "stock-recipes": {
    fr: "gestion-stock-restaurant",
    id: "aplikasi-stok-bahan-baku",
    en: "restaurant-inventory-software",
    th: "restaurant-inventory-software-th",
  },
  "staff-scheduling": {
    fr: "planning-personnel-restaurant",
    id: "jadwal-shift-karyawan",
    en: "restaurant-staff-scheduling",
    th: "restaurant-staff-scheduling-th",
  },
  "receipt-printer": {
    fr: "imprimante-ticket-caisse",
    id: "printer-struk-kasir",
    en: "receipt-printer-pos",
    th: "receipt-printer-pos-th",
  },
  "claude-connector": {
    fr: "connecteur-claude-caisse",
    id: "konektor-claude-kasir",
    en: "claude-connector-pos",
    th: "claude-connector-pos-th",
  },
} as const satisfies Record<string, Partial<Record<Locale, string>>>;

export type LandingGroup = keyof typeof LANDING_GROUPS;

/**
 * The slug of `group`'s landing page in `locale`, or undefined when the group
 * has no page in that language. Callers fall back to a page that exists.
 * Thai slugs are the English ones plus "-th": a slug may exist in one language only.
 */
export function landingSlugIn(group: LandingGroup, locale: Locale): string | undefined {
  return (LANDING_GROUPS[group] as Partial<Record<Locale, string>>)[locale];
}

/** slug → { locale, group } for every landing page. */
export const LANDING_SLUGS: ReadonlyMap<string, { locale: Locale; group: LandingGroup }> = new Map(
  (
    Object.entries(LANDING_GROUPS) as Array<[LandingGroup, Partial<Record<Locale, string>>]>
  ).flatMap(([group, bySlug]) =>
    (Object.entries(bySlug) as Array<[Locale, string]>).map(
      ([locale, slug]) => [slug, { locale, group }] as const
    )
  )
);

/** The language a landing page is written in, from its unprefixed path ("/kalkulator-hpp"). */
export function landingLocaleFor(basePath: string): Locale | undefined {
  return LANDING_SLUGS.get(basePath.replace(/^\/+|\/+$/g, ""))?.locale;
}

/** The page's siblings in other languages, as { locale: slug }. */
export function landingAlternates(group: LandingGroup): Partial<Record<Locale, string>> {
  return LANDING_GROUPS[group];
}

/**
 * Short link text for each page (footer, related links): the page's search
 * phrase, so internal links carry it. Kept here, not read from the content,
 * so the site-wide footer doesn't ship every page's prose to the browser.
 */
export const LANDING_LABELS: Record<string, string> = {
  "menu-engineering-restaurant": "Menu engineering",
  "menu-engineering-calculator": "Menu engineering calculator",
  "menu-engineering-cafe": "Kalkulator menu engineering",
  "menu-engineering-calculator-th": "เครื่องคำนวณ Menu Engineering",
  "seuil-de-rentabilite-restaurant": "Seuil de rentabilité",
  "restaurant-break-even-calculator": "Break-even calculator",
  "kalkulator-bep": "Kalkulator BEP",
  "restaurant-break-even-calculator-th": "คำนวณจุดคุ้มทุน",
  "convertisseur-quantite-recette": "Convertir une recette",
  "calcul-repartition-pourboires": "Répartition des pourboires",
  "recipe-scaler": "Recipe scaler",
  "tip-split-calculator": "Tip split calculator",
  "kalkulator-resep": "Kalkulator resep",
  "kalkulator-service-charge": "Kalkulator service charge",
  "recipe-scaler-th": "เครื่องคำนวณปรับสูตร",
  "tip-split-calculator-th": "คำนวณแบ่งทิป",
  "fiche-technique-cuisine-excel": "Fiche technique cuisine (Excel)",
  "recipe-costing-template": "Recipe costing template",
  "template-hpp-excel": "Template HPP Excel",
  "recipe-costing-template-th": "เทมเพลตต้นทุนอาหาร Excel",
  "releve-temperature-frigo": "Relevé de température frigo",
  "temperature-log-sheet": "Fridge temperature log",
  "form-suhu-kulkas": "Form suhu kulkas",
  "temperature-log-sheet-th": "แบบบันทึกอุณหภูมิตู้เย็น",
  "plan-de-nettoyage-cuisine": "Plan de nettoyage cuisine",
  "kitchen-cleaning-schedule": "Kitchen cleaning schedule",
  "jadwal-kebersihan-dapur": "Jadwal kebersihan dapur",
  "kitchen-cleaning-schedule-th": "แผนทำความสะอาดครัว",
  "inventaire-restaurant-excel": "Inventaire restaurant (Excel)",
  "restaurant-inventory-template": "Restaurant inventory template",
  "template-stock-opname-cafe": "Template stock opname",
  "restaurant-inventory-template-th": "เทมเพลตนับสต็อก Excel",
  "business-plan-restaurant-excel": "Business plan restaurant (Excel)",
  "cafe-start-up-costs": "Cafe start-up costs",
  "modal-buka-cafe": "Modal buka cafe",
  "cafe-start-up-costs-th": "งบเปิดร้านกาแฟ",
  "tableau-allergenes-restaurant": "Tableau des allergènes",
  "allergen-matrix-template": "Allergen matrix template",
  "daftar-alergen-menu": "Daftar alergen menu",
  "allergen-matrix-template-th": "ตารางสารก่อภูมิแพ้",
  "planning-restaurant-excel": "Planning restaurant (Excel)",
  "restaurant-roster-template": "Restaurant roster template",
  "template-jadwal-shift-excel": "Template jadwal shift",
  "restaurant-roster-template-th": "ตารางกะ Excel",
  "check-list-ouverture-fermeture-restaurant": "Check-list ouverture et fermeture",
  "restaurant-opening-closing-checklist": "Opening and closing checklist",
  "sop-buka-tutup-cafe": "SOP buka tutup cafe",
  "opening-closing-checklist-th": "เช็กลิสต์เปิดปิดร้าน",
  "tableau-de-bord-restaurant-excel": "Tableau de bord restaurant",
  "restaurant-profit-and-loss-template": "Profit and loss template",
  "laporan-keuangan-cafe-excel": "Laporan keuangan cafe",
  "restaurant-profit-and-loss-template-th": "บัญชีร้านอาหาร Excel",
  "fiche-technique-cocktail-excel": "Fiche technique cocktail",
  "drink-costing-template": "Drink costing template",
  "template-hpp-minuman": "Template HPP minuman",
  "drink-costing-template-th": "ต้นทุนเครื่องดื่ม Excel",
  "autorisations-ouvrir-restaurant": "Autorisations pour ouvrir un restaurant",
  "licences-to-open-a-cafe-australia": "Licences to open a cafe (Australia)",
  "izin-usaha-cafe": "Izin usaha cafe",
  "restaurant-licence-thailand-th": "ใบอนุญาตเปิดร้านอาหาร",
  "modele-menu-restaurant-excel": "Modèle de menu à imprimer",
  "restaurant-menu-template": "Restaurant menu template",
  "template-menu-cafe": "Template menu cafe",
  "restaurant-menu-template-th": "เทมเพลตเมนูอาหาร",
  "etiquettes-prix-a-imprimer": "Étiquettes de prix à imprimer",
  "printable-price-labels": "Printable price labels",
  "label-harga-siap-cetak": "Label harga siap cetak",
  "printable-price-labels-th": "ป้ายราคาสินค้า",
  "prix-logiciel-caisse-restaurant": "Prix d'un logiciel de caisse",
  "pos-system-cost": "POS system cost",
  "harga-aplikasi-kasir": "Harga aplikasi kasir",
  "pos-system-cost-th": "ราคาระบบ POS",
  "meilleur-logiciel-caisse-restaurant": "Choisir un logiciel de caisse",
  "best-pos-system-for-cafe": "Best POS for a cafe",
  "aplikasi-kasir-terbaik": "Aplikasi kasir terbaik",
  "best-pos-system-for-cafe-th": "เลือกระบบ POS",
  "calcul-cout-de-revient": "Calcul du coût de revient",
  "calcul-commission-uber-eats": "Calcul des commissions Uber Eats",
  "menu-qr-code-gratuit": "Menu QR code gratuit",
  "commande-en-ligne-restaurant": "Commande en ligne sans commission",
  "caisse-hors-ligne": "Caisse hors ligne",
  "ecran-cuisine-kds": "Écran cuisine (KDS)",
  "gestion-stock-restaurant": "Gestion de stock restaurant",
  "planning-personnel-restaurant": "Planning du personnel",
  "imprimante-ticket-caisse": "Imprimante ticket de caisse",
  "kalkulator-hpp": "Kalkulator HPP",
  "kalkulator-komisi-gofood": "Kalkulator komisi GoFood",
  "menu-qr-code-gratis": "Menu QR code gratis",
  "pesan-online-tanpa-komisi": "Pesan online tanpa komisi",
  "aplikasi-kasir-cafe": "Aplikasi kasir cafe",
  "aplikasi-kasir-restoran": "Aplikasi kasir restoran",
  "aplikasi-kasir-toko-roti": "Aplikasi kasir toko roti",
  "aplikasi-kasir-offline": "Aplikasi kasir offline",
  "layar-dapur-kds": "Kitchen display (KDS)",
  "aplikasi-stok-bahan-baku": "Aplikasi stok bahan baku",
  "jadwal-shift-karyawan": "Jadwal shift karyawan",
  "printer-struk-kasir": "Printer struk kasir",
  "recipe-cost-calculator": "Recipe cost calculator",
  "delivery-app-commission-calculator": "Delivery commission calculator",
  "free-qr-code-menu": "Free QR code menu",
  "commission-free-online-ordering": "Commission-free online ordering",
  "cafe-pos-system": "Cafe POS system",
  "bakery-pos-system": "Bakery POS system",
  "offline-pos-system": "Offline POS",
  "kitchen-display-system": "Kitchen display system",
  "restaurant-inventory-software": "Restaurant inventory",
  "restaurant-staff-scheduling": "Staff scheduling",
  "receipt-printer-pos": "Receipt printers",
  "connecteur-claude-caisse": "Connecteur Claude",
  "konektor-claude-kasir": "Konektor Claude",
  "claude-connector-pos": "Claude connector",
  "recipe-cost-calculator-th": "เครื่องคำนวณต้นทุนสูตร",
  "delivery-app-commission-calculator-th": "เครื่องคำนวณค่าคอมมิชชันแอปเดลิเวอรี",
  "free-qr-code-menu-th": "เมนู QR ฟรี",
  "commission-free-online-ordering-th": "สั่งอาหารออนไลน์ไม่มีค่าคอมมิชชัน",
  "cafe-pos-system-th": "ระบบ POS สำหรับคาเฟ่",
  "restaurant-pos-system-th": "ระบบ POS สำหรับร้านอาหาร",
  "bakery-pos-system-th": "ระบบ POS สำหรับร้านเบเกอรี",
  "offline-pos-system-th": "ระบบ POS ออฟไลน์",
  "kitchen-display-system-th": "จอแสดงออเดอร์ในครัว (KDS)",
  "restaurant-inventory-software-th": "ระบบสต็อกร้านอาหาร",
  "restaurant-staff-scheduling-th": "ตารางงานพนักงาน",
  "receipt-printer-pos-th": "เครื่องพิมพ์ใบเสร็จ",
  "claude-connector-pos-th": "ตัวเชื่อมต่อ Claude สำหรับ POS",
};

/** The feature page that does in Epidom what a free tool or template does by hand. */
const FEATURE_FOR: Partial<Record<LandingGroup, LandingGroup>> = {
  "recipe-cost": "stock-recipes",
  commission: "online-ordering",
  "menu-engineering": "stock-recipes",
  "break-even": "pos-price",
  "recipe-scaler": "stock-recipes",
  "tip-split": "staff-scheduling",
  "recipe-costing-template": "stock-recipes",
  "stock-count": "stock-recipes",
  "allergen-chart": "qr-menu",
  "opening-rules": "qr-menu",
  "menu-template": "qr-menu",
  "price-labels": "qr-menu",
  "best-pos": "qr-menu",
  "pos-price": "qr-menu",
  "staff-roster": "staff-scheduling",
  "opening-checklist": "receipt-printer",
  "profit-loss": "stock-recipes",
  "drink-costing": "stock-recipes",
};

/**
 * What a landing page links to next: first the feature page behind the tool,
 * then the other pages of its language in registry order, `limit` in all.
 */
export function relatedLandingLinks(
  group: LandingGroup,
  locale: Locale,
  limit = 16
): Array<{ slug: string; label: string }> {
  const own = landingSlugIn(group, locale);
  const feature = FEATURE_FOR[group] && landingSlugIn(FEATURE_FOR[group], locale);
  const links = landingLinksFor(locale).filter((link) => link.slug !== own);
  return [
    ...links.filter((link) => link.slug === feature),
    ...links.filter((link) => link.slug !== feature),
  ].slice(0, limit);
}

/** A language's landing pages in registry order (tools, then businesses, then features). */
export function landingLinksFor(locale: Locale): Array<{ slug: string; label: string }> {
  return Object.values(LANDING_GROUPS).flatMap((bySlug) => {
    const slug = (bySlug as Partial<Record<Locale, string>>)[locale];
    return slug ? [{ slug, label: LANDING_LABELS[slug] ?? slug }] : [];
  });
}
