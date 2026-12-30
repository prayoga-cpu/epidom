import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("cafe-start-up-costs");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="cafe-start-up-costs" locale={await routeLocale(params)} />;
}
