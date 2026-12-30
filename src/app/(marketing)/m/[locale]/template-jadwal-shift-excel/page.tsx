import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("template-jadwal-shift-excel");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="template-jadwal-shift-excel" locale={await routeLocale(params)} />;
}
