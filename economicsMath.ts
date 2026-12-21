export interface SupplyDemandParams {
  demandShift: number; // -30 to +30
  supplyShift: number; // -30 to +30
}

export interface EquilibriumResult {
  demandIntercept: number; // P-intercept of D curve: P = a - b*Q
  demandSlope: number; // b > 0
  supplyIntercept: number; // P-intercept of S curve: P = c + d*Q
  supplySlope: number; // d > 0
  qStar: number; // Equilibrium quantity
  pStar: number; // Equilibrium price
  consumerSurplus: number; // 0.5 * (a - pStar) * qStar
  producerSurplus: number; // 0.5 * (pStar - c) * qStar
  totalSurplus: number;
  demandElasticityAtEq: number; // |dQ/dP * (P/Q)| = (1/b) * (pStar / qStar)
}

/**
 * Computes Marshallian partial equilibrium given demand and supply shift parameters.
 * Base Demand: P = 100 - 1.0 * Q
 * Base Supply: P = 20 + 1.0 * Q
 * Shifts alter the vertical reservation price / marginal cost intercepts smoothly.
 */
export function computeEquilibrium({
  demandShift,
  supplyShift,
}: SupplyDemandParams): EquilibriumResult {
  const b = 1.0;
  const d = 1.0;
  const a = Math.max(40, 100 + demandShift);
  // Positive supplyShift means supply expands (curve shifts right/downward cost -> lower intercept)
  const c = Math.max(2, 20 - supplyShift);

  // Solve a - bQ = c + dQ => Q* = (a - c) / (b + d)
  const rawQ = (a - c) / (b + d);
  const qStar = Math.max(1, Number(rawQ.toFixed(2)));
  const pStar = Number((a - b * qStar).toFixed(2));

  const consumerSurplus = Number((0.5 * Math.max(0, a - pStar) * qStar).toFixed(1));
  const producerSurplus = Number((0.5 * Math.max(0, pStar - c) * qStar).toFixed(1));
  const totalSurplus = Number((consumerSurplus + producerSurplus).toFixed(1));
  const demandElasticityAtEq = Number(((1 / b) * (pStar / qStar)).toFixed(2));

  return {
    demandIntercept: a,
    demandSlope: b,
    supplyIntercept: c,
    supplySlope: d,
    qStar,
    pStar,
    consumerSurplus,
    producerSurplus,
    totalSurplus,
    demandElasticityAtEq,
  };
}

export interface UtilityPoint {
  quantity: number;
  totalUtility: number;
  marginalUtility: number;
}

/**
 * Computes diminishing marginal utility schedule for Q = 1..maxQ.
 * U(Q) = 18*Q - 1.2*Q^2 (strictly concave up to saturation at Q=7.5)
 * Discrete MU(Q) = U(Q) - U(Q-1)
 */
export function computeUtilitySchedule(maxQ = 8): UtilityPoint[] {
  const points: UtilityPoint[] = [];
  let prevU = 0;
  for (let q = 1; q <= maxQ; q++) {
    const totalU = Number((18 * q - 1.2 * q * q).toFixed(1));
    const marginalU = Number((totalU - prevU).toFixed(1));
    points.push({
      quantity: q,
      totalUtility: totalU,
      marginalUtility: marginalU,
    });
    prevU = totalU;
  }
  return points;
}

/**
 * Computes normalized reading progress percentage (0..100) from scroll metrics.
 */
export function computeScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const scrollable = scrollHeight - clientHeight;
  if (scrollable <= 0) return 0;
  const ratio = Math.min(1, Math.max(0, scrollTop / scrollable));
  return Math.round(ratio * 100);
}
