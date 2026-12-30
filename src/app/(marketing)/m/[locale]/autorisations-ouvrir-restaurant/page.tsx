import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("autorisations-ouvrir-restaurant");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="autorisations-ouvrir-restaurant" locale={await routeLocale(params)} />;
}
