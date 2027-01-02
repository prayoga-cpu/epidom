import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("kalkulator-service-charge");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="kalkulator-service-charge" locale={await routeLocale(params)} />;
}
