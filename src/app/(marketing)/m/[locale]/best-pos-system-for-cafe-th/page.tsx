import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("best-pos-system-for-cafe-th");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="best-pos-system-for-cafe-th" locale={await routeLocale(params)} />;
}
