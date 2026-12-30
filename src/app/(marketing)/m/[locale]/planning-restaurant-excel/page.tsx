import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("planning-restaurant-excel");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="planning-restaurant-excel" locale={await routeLocale(params)} />;
}
