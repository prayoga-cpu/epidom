/**
 * Sharing tips or a service charge. A part can be shared equally; the rest
 * follows hours × points. Shares are rounded so that they add up to the pool
 * exactly: the leftover cents go to the largest remainders.
 */
export const TEAM_LIMIT = 12;

export interface TipMember {
  hours: number;
  points: number;
}
export interface TipPool {
  amount: number;
  /** 0..1, taken out before sharing (Indonesian hotels: 0.05). */
  setAside: number;
  /** 0..1 of what is shared, split equally between everyone who worked. */
  equal: number;
  /** Smallest amount paid: 0.01 in euros, 1 in rupiah. */
  unit: number;
}

export interface TipSplit {
  shared: number;
  setAside: number;
  /** One per member, 0 for someone with no hours. */
  shares: number[];
  /** What one hour at one point brings, equal part excluded. */
  perHour: number;
}

export function splitTips(team: readonly TipMember[], pool: TipPool): TipSplit | null {
  const weights = team.map((m) => (m.hours > 0 && m.points > 0 ? m.hours * m.points : 0));
  const weight = weights.reduce((a, b) => a + b, 0);
  const people = weights.filter((x) => x > 0).length;
  const part = (n: number) => Math.min(1, Math.max(0, n));
  // Whole units from here on, so that nothing is lost to decimals.
  const all = Math.round(pool.amount / pool.unit);
  const aside = Math.round(all * part(pool.setAside));
  const units = all - aside;
  if (!(units > 0) || people === 0) return null;
  const byHours = units * (1 - part(pool.equal));
  const exact = weights.map((x) =>
    x > 0 ? (units - byHours) / people + (byHours * x) / weight : 0
  );
  const shares = exact.map((x) => Math.floor(x + 1e-9));
  const order = exact
    .map((x, i) => ({ i, rest: x - shares[i]! }))
    .filter(({ i }) => weights[i]! > 0)
    .sort((a, b) => b.rest - a.rest || a.i - b.i);
  const left = units - shares.reduce((a, b) => a + b, 0);
  for (let k = 0; k < left; k++) shares[order[k % order.length]!.i]! += 1;
  const money = (n: number) => Number((n * pool.unit).toFixed(2));
  return {
    shared: money(units),
    setAside: money(aside),
    shares: shares.map(money),
    perHour: (byHours * pool.unit) / weight,
  };
}
