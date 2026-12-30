import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("template-stock-opname-cafe");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="template-stock-opname-cafe" locale={await routeLocale(params)} />;
}
