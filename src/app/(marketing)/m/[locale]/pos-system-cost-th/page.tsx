import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("pos-system-cost-th");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="pos-system-cost-th" locale={await routeLocale(params)} />;
}
