import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("menu-engineering-cafe");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="menu-engineering-cafe" locale={await routeLocale(params)} />;
}
