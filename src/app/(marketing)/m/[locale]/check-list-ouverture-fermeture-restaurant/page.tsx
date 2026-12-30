import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("check-list-ouverture-fermeture-restaurant");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="check-list-ouverture-fermeture-restaurant" locale={await routeLocale(params)} />;
}
