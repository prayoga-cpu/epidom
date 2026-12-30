import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("restaurant-profit-and-loss-template-th");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="restaurant-profit-and-loss-template-th" locale={await routeLocale(params)} />;
}
