import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("modal-buka-cafe");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="modal-buka-cafe" locale={await routeLocale(params)} />;
}
