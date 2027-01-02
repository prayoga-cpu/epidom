import type { Locale } from "@/components/lang/i18n-provider";
import type { LandingPage } from "../types";
import { bakeryPages } from "./bakery";
import { breakEvenPages } from "./break-even";
import { cafePages } from "./cafe";
import { cleaningSchedulePages } from "./cleaning-schedule";
import { claudeConnectorPages } from "./claude-connector";
import { commissionPages } from "./commission";
import { kitchenDisplayPages } from "./kitchen-display";
import { offlinePages } from "./offline";
import { onlineOrderingPages } from "./online-ordering";
import { openingBudgetPages } from "./opening-budget";
import { allergenChartPages } from "./allergen-chart";
import { staffRosterPages } from "./staff-roster";
import { openingChecklistPages } from "./opening-checklist";
import { profitLossPages } from "./profit-loss";
import { drinkCostingPages } from "./drink-costing";
import { openingRulesPages } from "./opening-rules";
import { menuEngineeringPages } from "./menu-engineering";
import { menuTemplatePages } from "./menu-template";
import { priceLabelPages } from "./price-labels";
import { bestPosPages } from "./best-pos";
import { posPricePages } from "./pos-price";
import { qrMenuPages } from "./qr-menu";
import { receiptPrinterPages } from "./receipt-printer";
import { recipeCostPages } from "./recipe-cost";
import { recipeScalerPages } from "./recipe-scaler";
import { tipSplitPages } from "./tip-split";
import { recipeCostingTemplatePages } from "./recipe-costing-template";
import { restaurantPages } from "./restaurant";
import { staffSchedulingPages } from "./staff-scheduling";
import { stockCountPages } from "./stock-count";
import { stockRecipesPages } from "./stock-recipes";
import { temperatureLogPages } from "./temperature-log";

/**
 * Every landing page, server-side only: the pages render from here, and only
 * the one being viewed travels to the browser (as props). The site-wide
 * footer uses registry.ts (slugs + short labels) instead, so this prose never
 * ships on every page.
 */
export const LANDING_PAGES: readonly LandingPage[] = [
  ...recipeCostPages,
  ...commissionPages,
  ...menuEngineeringPages,
  ...breakEvenPages,
  ...recipeScalerPages,
  ...tipSplitPages,
  ...recipeCostingTemplatePages,
  ...temperatureLogPages,
  ...cleaningSchedulePages,
  ...stockCountPages,
  ...openingBudgetPages,
  ...allergenChartPages,
  ...staffRosterPages,
  ...openingChecklistPages,
  ...profitLossPages,
  ...drinkCostingPages,
  ...openingRulesPages,
  ...menuTemplatePages,
  ...priceLabelPages,
  ...bestPosPages,
  ...posPricePages,
  ...qrMenuPages,
  ...onlineOrderingPages,
  ...cafePages,
  ...restaurantPages,
  ...bakeryPages,
  ...offlinePages,
  ...kitchenDisplayPages,
  ...stockRecipesPages,
  ...staffSchedulingPages,
  ...receiptPrinterPages,
  ...claudeConnectorPages,
];

const BY_SLUG = new Map(LANDING_PAGES.map((p) => [p.slug, p]));

export function getLandingPage(slug: string): LandingPage | undefined {
  return BY_SLUG.get(slug);
}

export function getLandingPages(locale: Locale): LandingPage[] {
  return LANDING_PAGES.filter((p) => p.locale === locale);
}
