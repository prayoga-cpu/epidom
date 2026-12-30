import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("meilleur-logiciel-caisse-restaurant");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="meilleur-logiciel-caisse-restaurant" locale={await routeLocale(params)} />;
}
