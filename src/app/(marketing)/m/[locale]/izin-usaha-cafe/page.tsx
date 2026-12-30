import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("izin-usaha-cafe");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="izin-usaha-cafe" locale={await routeLocale(params)} />;
}
