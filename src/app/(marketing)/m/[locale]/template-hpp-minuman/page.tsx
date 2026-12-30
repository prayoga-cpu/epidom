import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("template-hpp-minuman");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="template-hpp-minuman" locale={await routeLocale(params)} />;
}
