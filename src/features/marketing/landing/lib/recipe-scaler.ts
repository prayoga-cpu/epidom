/**
 * Scaling a recipe: every quantity times the same factor. The factor comes from
 * portions (wanted / made) or from a total dough weight. Baker's percentages
 * give each ingredient against the flour, which is 100%.
 */
export const SCALER_LIMIT = 12;

const GRAMS: Record<string, number> = {
  g: 1,
  gr: 1,
  gram: 1,
  grams: 1,
  gramme: 1,
  grammes: 1,
  กรัม: 1,
  ก: 1,
  // One millilitre counted as one gram: right for water, close for milk.
  ml: 1,
  มล: 1,
  cl: 10,
  dl: 100,
  l: 1000,
  litre: 1000,
  litres: 1000,
  liter: 1000,
  liters: 1000,
  ลิตร: 1000,
  kg: 1000,
  kilo: 1000,
  กก: 1000,
  กิโลกรัม: 1000,
  oz: 28.3495,
  lb: 453.592,
  lbs: 453.592,
};

/** A quantity in grams, or null when its unit is not a weight or a volume ("pcs", "cups"). */
export function toGrams(quantity: number, unit: string): number | null {
  const factor = GRAMS[unit.trim().toLowerCase().replace(/\.$/, "")];
  return factor === undefined ? null : quantity * factor;
}

export interface ScalerRow {
  quantity: number;
  unit: string;
  flour: boolean;
}
export type ScalerTarget =
  | { by: "portions"; makes: number; wanted: number }
  | { by: "weight"; grams: number };

export interface ScaledRecipe {
  factor: number;
  rows: Array<{ quantity: number; share: number | null }>;
  /** Weight of the scaled recipe, in grams, of the lines that have one. */
  grams: number;
  /** Lines left out of the weight because of their unit. */
  unweighed: number;
}

export function scaleRecipe(rows: readonly ScalerRow[], target: ScalerTarget): ScaledRecipe | null {
  const grams = rows.map((r) => (r.quantity > 0 ? toGrams(r.quantity, r.unit) : 0));
  const total = grams.reduce<number>((n, g) => n + (g ?? 0), 0);
  const flour = rows.reduce((n, r, i) => n + (r.flour ? (grams[i] ?? 0) : 0), 0);
  const factor =
    target.by === "portions"
      ? target.makes > 0
        ? target.wanted / target.makes
        : 0
      : total > 0
        ? target.grams / total
        : 0;
  if (!(factor > 0) || !rows.some((r) => r.quantity > 0)) return null;
  return {
    factor,
    rows: rows.map((r, i) => ({
      quantity: r.quantity * factor,
      share: flour > 0 && grams[i] ? grams[i]! / flour : null,
    })),
    grams: total * factor,
    unweighed: grams.filter((g) => g === null).length,
  };
}

/** Decimals a kitchen scale can use: none from 100 up, one from 10, two below. */
export const scaleDecimals = (n: number) => (n >= 100 ? 0 : n >= 10 ? 1 : 2);
