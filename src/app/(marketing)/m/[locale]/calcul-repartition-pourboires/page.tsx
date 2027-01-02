import { LandingRoute, landingMetadata } from "@/features/marketing/landing/render-landing-page";
import { routeLocale, type LocaleParams } from "@/features/marketing/seo/route-locale";

export const generateMetadata = landingMetadata("calcul-repartition-pourboires");

export default async function Page({ params }: LocaleParams) {
  return <LandingRoute slug="calcul-repartition-pourboires" locale={await routeLocale(params)} />;
}
