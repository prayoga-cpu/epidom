import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("kalkulator-bep");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="kalkulator-bep" locale={await routeLocale(params)} />;
}
