import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("plan-de-nettoyage-cuisine");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="plan-de-nettoyage-cuisine" locale={await routeLocale(params)} />;
}
