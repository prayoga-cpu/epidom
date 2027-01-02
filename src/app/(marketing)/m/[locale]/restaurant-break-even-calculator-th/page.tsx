import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("restaurant-break-even-calculator-th");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="restaurant-break-even-calculator-th" locale={await routeLocale(params)} />;
}
