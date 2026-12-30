import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("drink-costing-template");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="drink-costing-template" locale={await routeLocale(params)} />;
}
