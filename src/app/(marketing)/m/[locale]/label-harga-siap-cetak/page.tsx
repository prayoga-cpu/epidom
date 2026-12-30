import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("label-harga-siap-cetak");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="label-harga-siap-cetak" locale={await routeLocale(params)} />;
}
