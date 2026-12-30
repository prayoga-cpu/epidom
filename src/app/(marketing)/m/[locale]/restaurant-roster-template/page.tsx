import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("restaurant-roster-template");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="restaurant-roster-template" locale={await routeLocale(params)} />;
}
