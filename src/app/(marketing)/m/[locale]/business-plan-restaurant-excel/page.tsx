import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("business-plan-restaurant-excel");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="business-plan-restaurant-excel" locale={await routeLocale(params)} />;
}
