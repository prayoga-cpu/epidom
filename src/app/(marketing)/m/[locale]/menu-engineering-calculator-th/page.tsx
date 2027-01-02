import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("menu-engineering-calculator-th");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="menu-engineering-calculator-th" locale={await routeLocale(params)} />;
}
