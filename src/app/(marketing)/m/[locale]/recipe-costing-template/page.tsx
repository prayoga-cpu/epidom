import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("recipe-costing-template");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="recipe-costing-template" locale={await routeLocale(params)} />;
}
