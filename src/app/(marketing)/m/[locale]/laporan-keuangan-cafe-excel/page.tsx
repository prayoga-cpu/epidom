import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("laporan-keuangan-cafe-excel");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="laporan-keuangan-cafe-excel" locale={await routeLocale(params)} />;
}
