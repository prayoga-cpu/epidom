import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("licences-to-open-a-cafe-australia");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="licences-to-open-a-cafe-australia" locale={await routeLocale(params)} />;
}
