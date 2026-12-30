import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("opening-closing-checklist-th");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="opening-closing-checklist-th" locale={await routeLocale(params)} />;
}
