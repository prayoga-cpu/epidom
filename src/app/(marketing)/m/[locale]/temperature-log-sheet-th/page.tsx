import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("temperature-log-sheet-th");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="temperature-log-sheet-th" locale={await routeLocale(params)} />;
}
