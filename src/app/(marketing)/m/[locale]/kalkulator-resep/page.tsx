import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("kalkulator-resep");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="kalkulator-resep" locale={await routeLocale(params)} />;
}
