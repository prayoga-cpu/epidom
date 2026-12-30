import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("form-suhu-kulkas");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="form-suhu-kulkas" locale={await routeLocale(params)} />;
}
