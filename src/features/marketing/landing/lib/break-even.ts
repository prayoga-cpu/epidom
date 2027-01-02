/**
 * Break-even of a venue (seuil de rentabilité / BEP), per month:
 *
 *   kept per unit of sales = 1 − variable costs %
 *   break-even sales       = fixed costs / kept
 *   customers per day      = break-even sales / average spend / open days, rounded up
 *   result                 = customers × spend × days × kept − fixed costs
 *
 * Every amount excludes sales tax, and the page says so.
 */
export interface BreakEvenInputs {
  fixedCosts: number;
  averageSpend: number;
  /** Share of sales that goes to food, packaging, card and platform fees, 0..1. */
  variableShare: number;
  openDays: number;
  customersPerDay: number;
}

export interface BreakEvenResult {
  salesPerMonth: number;
  salesPerDay: number;
  customersPerDay: number;
  /** The month at today's number of customers; null when none was given. */
  result: number | null;
  /** How far sales can fall before a loss, 0..1; negative below break-even. */
  safety: number | null;
}

export function computeBreakEven(i: BreakEvenInputs): BreakEvenResult | null {
  const kept = 1 - i.variableShare;
  if (!(i.fixedCosts > 0 && i.averageSpend > 0 && i.openDays > 0 && kept > 0 && kept <= 1))
    return null;
  const salesPerMonth = i.fixedCosts / kept;
  const perDay = salesPerMonth / i.averageSpend / i.openDays;
  const sales = i.customersPerDay * i.averageSpend * i.openDays;
  return {
    salesPerMonth,
    salesPerDay: salesPerMonth / i.openDays,
    customersPerDay: Math.ceil(Number(perDay.toFixed(6))),
    result: sales > 0 ? sales * kept - i.fixedCosts : null,
    safety: sales > 0 ? (sales - salesPerMonth) / sales : null,
  };
}
