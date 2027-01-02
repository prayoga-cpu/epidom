/**
 * Menu engineering (Kasavana and Smith): which dishes sell, and which leave money.
 *
 *   margin        = price − ingredient cost, per dish
 *   popular       = the dish's share of sales ≥ 70% × (1 / number of dishes)
 *   good margin   = margin ≥ average margin, weighted by what was sold
 *
 *   popular + good margin = star       popular + low margin = workhorse
 *   rare    + good margin = puzzle     rare    + low margin = weak
 *
 * Only complete lines count (a price and a cost). Runs in the browser.
 */
export const DISH_LIMIT = 8;
/** Share of an equal split a dish must reach to count as popular. */
export const POPULARITY_RULE = 0.7;

export type DishClass = "star" | "workhorse" | "puzzle" | "weak";

export interface Dish {
  price: number;
  cost: number;
  sold: number;
}

export interface DishResult {
  margin: number;
  share: number;
  /** What the dish left in all: margin × sold. */
  total: number;
  kind: DishClass;
}

export interface MenuResult {
  /** In input order; null for a line that is not complete. */
  dishes: Array<DishResult | null>;
  averageMargin: number;
  /** The share of sales that counts as popular here. */
  popularFrom: number;
  counted: number;
}

export function analyseMenu(dishes: Dish[]): MenuResult | null {
  const complete = dishes.filter((d) => d.price > 0 && d.cost > 0);
  const sold = complete.reduce((sum, d) => sum + d.sold, 0);
  if (complete.length < 2 || sold <= 0) return null;

  const averageMargin = complete.reduce((sum, d) => sum + (d.price - d.cost) * d.sold, 0) / sold;
  const popularFrom = POPULARITY_RULE / complete.length;
  return {
    averageMargin,
    popularFrom,
    counted: complete.length,
    dishes: dishes.map((d) => {
      if (!(d.price > 0 && d.cost > 0)) return null;
      const margin = d.price - d.cost;
      const share = d.sold / sold;
      // A hair of tolerance, so a dish exactly on the line is not lost to rounding.
      const popular = share >= popularFrom - 1e-9;
      const good = margin >= averageMargin - 1e-9;
      return {
        margin,
        share,
        total: margin * d.sold,
        kind: popular ? (good ? "star" : "workhorse") : good ? "puzzle" : "weak",
      };
    }),
  };
}
