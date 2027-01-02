import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("convertisseur-quantite-recette");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="convertisseur-quantite-recette" locale={await routeLocale(params)} />;
}
