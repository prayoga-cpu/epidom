import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("allergen-matrix-template");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="allergen-matrix-template" locale={await routeLocale(params)} />;
}
