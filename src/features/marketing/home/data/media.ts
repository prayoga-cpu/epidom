import type { StaticImageData } from "next/image";
import type { Locale } from "@/components/lang/i18n-provider";
import {
  PRODUCT_SCREENS,
  type ProductScreen,
} from "@/features/marketing/shared/content/product-screens";
// Kept in public/ where it was supplied; the static import gives next/image its
// size and blur placeholder, and the optimiser serves AVIF/WebP at each width.
import heroPhoto from "../../../../../public/images/hero.jpeg";
// The phone hero (below 640 px): the middle 640 px of hero.jpeg, the part a
// phone's tall card actually shows, with the phone look baked in. It used to
// be CSS (`contrast-110 grayscale`) on the full photo, which, under the blurred
// floating nav, cost a 2–10 s first-frame stall in Lighthouse and PageSpeed
// (software GPU). Made with sharp from hero.jpeg: extract {left 320, top 0,
// 640×853}, recomb with the CSS grayscale weights (0.2126, 0.7152, 0.0722),
// linear(1.1, -12.8) for contrast(1.1), b-w, JPEG q85 mozjpeg. Redo it the
// same way when the hero photo changes.
import heroPhonePhoto from "../../../../../public/images/hero-phone.jpeg";

/**
 * The home page's photos and screenshots. An entry stays null until the real
 * asset exists, and the page renders a clean fallback meanwhile.
 *
 * Hero: a real café or restaurant photo, people working, no stock look. It is
 * the LCP element and is preloaded; the hero's overlays keep cream text at WCAG
 * AA on top of it. Alt text in every language describes what the photo shows.
 * The supplied file is 1280 px wide: a 2560 px original would stay sharp on
 * large and retina screens.
 *
 * Spaces: one real screenshot per space (Storefront, POS Mode, Back Office),
 * not a mockup. The POS card shows the order queue because the cashier itself
 * is shown full size in the POS tour right above it.
 */
export interface LocalizedImage {
  src: StaticImageData;
  alt: Record<Locale, string>;
}

export const HERO_PHOTO: (LocalizedImage & { phoneSrc: StaticImageData }) | null = {
  src: heroPhoto,
  phoneSrc: heroPhonePhoto,
  alt: {
    fr: "Trois membres d'une équipe de café rient derrière le comptoir : l'une tient un long ticket de caisse, un autre montre un téléphone et une petite imprimante de tickets.",
    en: "Three café staff laughing behind the counter: one holds a long printed receipt, another shows a phone and a small receipt printer.",
    id: "Tiga staf kafe tertawa di balik meja kasir: satu memegang struk panjang, yang lain menunjukkan ponsel dan printer struk kecil.",
    th: "พนักงานคาเฟ่สามคนหัวเราะอยู่หลังเคาน์เตอร์ คนหนึ่งถือใบเสร็จยาวๆ อีกคนชูโทรศัพท์และเครื่องพิมพ์ใบเสร็จขนาดเล็ก",
  },
};

export const SPACE_SCREENSHOTS: Record<"storefront" | "pos" | "backOffice", ProductScreen | null> =
  {
    storefront: PRODUCT_SCREENS.storefrontMenu,
    pos: PRODUCT_SCREENS.posOrderQueue,
    backOffice: PRODUCT_SCREENS.backOfficeStock,
  };
