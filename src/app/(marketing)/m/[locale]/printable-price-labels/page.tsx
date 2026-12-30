import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("printable-price-labels");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="printable-price-labels" locale={await routeLocale(params)} />;
}
