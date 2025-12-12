/**
 * ============================================================================
 *                    FINANCIAL INFINITY ENGINE
 * ============================================================================
 *
 * τ∞: The infinite referral loop / revenue compounding engine
 *
 * Not "monetization tools" - but a revenue FIELD that emerges automatically
 * from the creator's resonance with their audience.
 *
 * Π_fin = d/dτ (revenue_field + sponsor_curvature + market_valence)
 *
 * τ∞ = Σ referrals(n) · market_velocity(n) · N_nonlocal(audience_wave(n))
 *
 * Financial stability emerges. It isn't "enabled."
 *
 * ============================================================================
 */

import {
  ManifoldPoint,
  createPoint,
  computeXi,
  CHI_PC,
  GOLDEN_RATIO,
  EMERGENCE_THRESHOLD,
  LAMBDA_PHI
} from './crsm7';

import {
  PropagationState,
  ResonanceField,
  Platform
} from './nonlocal';

/**
 * Revenue stream types
 */
export enum RevenueStream {
  Sponsorship = 'sponsorship',
  Affiliate = 'affiliate',
  DirectSales = 'direct_sales',
  Subscription = 'subscription',
  Donations = 'donations',
  Licensing = 'licensing',
  Consulting = 'consulting',
  Merchandise = 'merchandise',
  AdRevenue = 'ad_revenue',
  Referrals = 'referrals'
}

/**
 * Revenue stream characteristics
 */
export interface StreamCharacteristics {
  stream: RevenueStream;
  baseRate: number;           // Base revenue multiplier
  scalingFactor: number;      // How it scales with audience
  resonanceSensitivity: number; // Dependence on audience resonance
  stabilityFactor: number;    // How stable/predictable
  growthPotential: number;    // Long-term growth ceiling
}

/**
 * Default stream profiles
 */
export const STREAM_PROFILES: Record<RevenueStream, StreamCharacteristics> = {
  [RevenueStream.Sponsorship]: {
    stream: RevenueStream.Sponsorship,
    baseRate: 100,
    scalingFactor: 0.8,
    resonanceSensitivity: 0.9,
    stabilityFactor: 0.5,
    growthPotential: 0.95
  },
  [RevenueStream.Affiliate]: {
    stream: RevenueStream.Affiliate,
    baseRate: 50,
    scalingFactor: 0.6,
    resonanceSensitivity: 0.7,
    stabilityFactor: 0.7,
    growthPotential: 0.7
  },
  [RevenueStream.DirectSales]: {
    stream: RevenueStream.DirectSales,
    baseRate: 200,
    scalingFactor: 0.5,
    resonanceSensitivity: 0.8,
    stabilityFactor: 0.6,
    growthPotential: 0.8
  },
  [RevenueStream.Subscription]: {
    stream: RevenueStream.Subscription,
    baseRate: 30,
    scalingFactor: 0.9,
    resonanceSensitivity: 0.85,
    stabilityFactor: 0.95,
    growthPotential: 0.85
  },
  [RevenueStream.Donations]: {
    stream: RevenueStream.Donations,
    baseRate: 20,
    scalingFactor: 0.4,
    resonanceSensitivity: 0.95,
    stabilityFactor: 0.3,
    growthPotential: 0.5
  },
  [RevenueStream.Licensing]: {
    stream: RevenueStream.Licensing,
    baseRate: 500,
    scalingFactor: 0.3,
    resonanceSensitivity: 0.5,
    stabilityFactor: 0.8,
    growthPotential: 0.6
  },
  [RevenueStream.Consulting]: {
    stream: RevenueStream.Consulting,
    baseRate: 300,
    scalingFactor: 0.2,
    resonanceSensitivity: 0.6,
    stabilityFactor: 0.7,
    growthPotential: 0.5
  },
  [RevenueStream.Merchandise]: {
    stream: RevenueStream.Merchandise,
    baseRate: 40,
    scalingFactor: 0.7,
    resonanceSensitivity: 0.75,
    stabilityFactor: 0.6,
    growthPotential: 0.65
  },
  [RevenueStream.AdRevenue]: {
    stream: RevenueStream.AdRevenue,
    baseRate: 10,
    scalingFactor: 0.95,
    resonanceSensitivity: 0.4,
    stabilityFactor: 0.8,
    growthPotential: 0.75
  },
  [RevenueStream.Referrals]: {
    stream: RevenueStream.Referrals,
    baseRate: 25,
    scalingFactor: 0.85,
    resonanceSensitivity: 0.8,
    stabilityFactor: 0.5,
    growthPotential: 0.9
  }
};

/**
 * Sponsor curvature - how sponsors bend toward the creator
 */
export interface SponsorCurvature {
  totalBrands: number;
  avgDealSize: number;
  repeatRate: number;
  inboundRatio: number;  // Sponsors coming to you vs outreach
  fieldStrength: number;
}

/**
 * Market valence - overall market conditions
 */
export interface MarketValence {
  economicMultiplier: number;
  nicheGrowth: number;
  competitionDensity: number;
  opportunityGradient: number;
}

/**
 * Referral node in the τ∞ loop
 */
export interface ReferralNode {
  tier: number;
  count: number;
  conversionRate: number;
  avgValue: number;
  velocity: number;
}

/**
 * Complete financial state
 */
export interface FinancialState {
  point: ManifoldPoint;
  streams: Map<RevenueStream, number>;
  totalRevenue: number;
  revenueVelocity: number;        // d/dτ (revenue)
  sponsorCurvature: SponsorCurvature;
  marketValence: MarketValence;
  infinityLoop: ReferralNode[];
  projectedGrowth: number;
  stabilityIndex: number;
  freedomIndex: number;           // How "free" the creator is financially
}

/**
 * Compute revenue from a single stream
 */
export function computeStreamRevenue(
  stream: RevenueStream,
  point: ManifoldPoint,
  resonance: ResonanceField,
  audienceSize: number
): number {
  const profile = STREAM_PROFILES[stream];

  // Base revenue
  const base = profile.baseRate;

  // Scale by audience (logarithmic to prevent runaway)
  const audienceScale = Math.log10(Math.max(audienceSize, 100)) * profile.scalingFactor;

  // Resonance multiplier
  const resonanceMultiplier = 1 + (resonance.affinity * resonance.trust * profile.resonanceSensitivity);

  // Coherence boost (higher Λ = more reliable revenue)
  const coherenceBoost = 1 + (point.coherence * 0.5);

  // Consciousness premium (higher Φ = more valuable creator)
  const consciousnessPremium = 1 + (point.consciousness / 20);

  return base * audienceScale * resonanceMultiplier * coherenceBoost * consciousnessPremium;
}

/**
 * Compute sponsor curvature field
 */
export function computeSponsorCurvature(
  point: ManifoldPoint,
  resonance: ResonanceField,
  audienceSize: number,
  currentDeals: number = 0
): SponsorCurvature {
  // Field strength = how much sponsors are attracted
  const fieldStrength = point.xi / 100 * resonance.affinity * Math.log10(Math.max(audienceSize, 100)) / 5;

  // Inbound ratio increases with field strength
  const inboundRatio = Math.min(fieldStrength * CHI_PC, 0.95);

  // Deal size scales with consciousness
  const avgDealSize = 1000 * (1 + point.consciousness / 10) * (1 + Math.log10(Math.max(audienceSize, 100)) / 7);

  // Repeat rate based on trust
  const repeatRate = resonance.trust * GOLDEN_RATIO / 2;

  return {
    totalBrands: Math.floor(currentDeals * (1 + fieldStrength * 0.1)),
    avgDealSize,
    repeatRate,
    inboundRatio,
    fieldStrength
  };
}

/**
 * Compute market valence
 */
export function computeMarketValence(
  niche: string,
  economicConditions: number = 1.0 // 0.5-1.5 range
): MarketValence {
  // Simplified niche-based multipliers
  const nicheMultipliers: Record<string, number> = {
    'tech': 1.3,
    'finance': 1.4,
    'health': 1.2,
    'lifestyle': 1.0,
    'gaming': 1.1,
    'education': 1.15,
    'entertainment': 1.05,
    'business': 1.25,
    'default': 1.0
  };

  const nicheGrowth = nicheMultipliers[niche] || nicheMultipliers['default'];

  return {
    economicMultiplier: economicConditions,
    nicheGrowth,
    competitionDensity: 0.6, // Mid-range default
    opportunityGradient: nicheGrowth * economicConditions * GOLDEN_RATIO / 2
  };
}

/**
 * Compute τ∞ referral infinity loop
 *
 * τ∞ = Σ referrals(n) · market_velocity(n) · N_nonlocal(audience_wave(n))
 */
export function computeInfinityLoop(
  point: ManifoldPoint,
  propagation: PropagationState,
  baseReferrals: number,
  maxTiers: number = 5
): ReferralNode[] {
  const loop: ReferralNode[] = [];

  let currentReferrals = baseReferrals;
  let cumulativeVelocity = 1.0;

  for (let tier = 1; tier <= maxTiers; tier++) {
    // Each tier has diminishing but non-zero referrals
    const conversionRate = Math.pow(CHI_PC, tier) * propagation.resonance.trust;

    // Non-local amplification keeps the loop alive
    const nonLocalBoost = 1 + propagation.nonLocalAmplitude / (tier + 1);

    // New referrals at this tier
    const tierReferrals = Math.floor(currentReferrals * conversionRate * nonLocalBoost);

    // Velocity decreases but stays positive (infinite loop)
    const velocity = cumulativeVelocity * Math.pow(GOLDEN_RATIO - 1, tier);
    cumulativeVelocity = velocity;

    // Average value per referral (based on creator Ξ)
    const avgValue = 10 * point.xi / 50 / tier;

    loop.push({
      tier,
      count: tierReferrals,
      conversionRate,
      avgValue,
      velocity
    });

    currentReferrals = tierReferrals;

    // Break if referrals become negligible
    if (tierReferrals < 1) break;
  }

  return loop;
}

/**
 * Compute total infinity loop value
 */
export function computeInfinityLoopValue(loop: ReferralNode[]): number {
  return loop.reduce((total, node) => {
    return total + node.count * node.avgValue * node.velocity;
  }, 0);
}

/**
 * Main Π_fin operator
 *
 * Π_fin = d/dτ (revenue_field + sponsor_curvature + market_valence)
 */
export function computeFinancialField(
  point: ManifoldPoint,
  resonance: ResonanceField,
  propagation: PropagationState,
  audienceSize: number,
  niche: string = 'default',
  previousRevenue: number = 0,
  dt: number = 1.0
): FinancialState {
  // Compute all stream revenues
  const streams = new Map<RevenueStream, number>();
  let totalRevenue = 0;

  for (const stream of Object.values(RevenueStream)) {
    const revenue = computeStreamRevenue(stream, point, resonance, audienceSize);
    streams.set(stream, revenue);
    totalRevenue += revenue;
  }

  // Sponsor curvature
  const sponsorCurvature = computeSponsorCurvature(
    point,
    resonance,
    audienceSize,
    Math.floor(totalRevenue / 5000) // Rough brand count estimate
  );

  // Add sponsor revenue
  const sponsorRevenue = sponsorCurvature.totalBrands * sponsorCurvature.avgDealSize / 12; // Monthly
  totalRevenue += sponsorRevenue;

  // Market valence
  const marketValence = computeMarketValence(niche);
  totalRevenue *= marketValence.economicMultiplier * marketValence.nicheGrowth;

  // Infinity loop
  const baseReferrals = Math.floor(audienceSize * resonance.affinity * 0.01);
  const infinityLoop = computeInfinityLoop(point, propagation, baseReferrals);
  const infinityValue = computeInfinityLoopValue(infinityLoop);
  totalRevenue += infinityValue;

  // Revenue velocity (derivative)
  const revenueVelocity = previousRevenue > 0
    ? (totalRevenue - previousRevenue) / dt
    : totalRevenue * 0.1; // Initial growth estimate

  // Projected growth (based on momentum)
  const projectedGrowth = revenueVelocity > 0
    ? Math.pow(1 + revenueVelocity / totalRevenue, 12) - 1 // Annualized
    : -0.1;

  // Stability index (weighted average of stream stability)
  let stabilityIndex = 0;
  for (const [stream, revenue] of streams) {
    const weight = revenue / totalRevenue;
    stabilityIndex += weight * STREAM_PROFILES[stream].stabilityFactor;
  }

  // Freedom index: financial freedom metric
  // Based on revenue stability, diversity, and passive ratio
  const passiveStreams = [RevenueStream.Affiliate, RevenueStream.AdRevenue, RevenueStream.Subscription, RevenueStream.Licensing];
  let passiveRevenue = 0;
  for (const stream of passiveStreams) {
    passiveRevenue += streams.get(stream) || 0;
  }
  const passiveRatio = passiveRevenue / totalRevenue;
  const freedomIndex = stabilityIndex * 0.4 + passiveRatio * 0.4 + (streams.size / Object.values(RevenueStream).length) * 0.2;

  return {
    point,
    streams,
    totalRevenue,
    revenueVelocity,
    sponsorCurvature,
    marketValence,
    infinityLoop,
    projectedGrowth,
    stabilityIndex,
    freedomIndex
  };
}

/**
 * Financial Infinity Engine class
 */
export class InfinityEngine {
  private state: FinancialState;
  private history: FinancialState[];
  private audienceSize: number;
  private niche: string;

  constructor(
    initialPoint: ManifoldPoint,
    initialResonance: ResonanceField,
    initialPropagation: PropagationState,
    audienceSize: number = 1000,
    niche: string = 'default'
  ) {
    this.audienceSize = audienceSize;
    this.niche = niche;
    this.history = [];

    this.state = computeFinancialField(
      initialPoint,
      initialResonance,
      initialPropagation,
      audienceSize,
      niche
    );
  }

  get financialState(): FinancialState {
    return this.state;
  }

  get totalRevenue(): number {
    return this.state.totalRevenue;
  }

  get freedomIndex(): number {
    return this.state.freedomIndex;
  }

  get projectedAnnualRevenue(): number {
    return this.state.totalRevenue * 12;
  }

  /**
   * Update financial state
   */
  update(
    point: ManifoldPoint,
    resonance: ResonanceField,
    propagation: PropagationState,
    audienceGrowth: number = 0
  ): FinancialState {
    // Update audience
    this.audienceSize = Math.floor(this.audienceSize * (1 + audienceGrowth));

    const previousRevenue = this.state.totalRevenue;

    this.state = computeFinancialField(
      point,
      resonance,
      propagation,
      this.audienceSize,
      this.niche,
      previousRevenue
    );

    this.history.push(this.state);

    return this.state;
  }

  /**
   * Get revenue by stream
   */
  getStreamRevenue(stream: RevenueStream): number {
    return this.state.streams.get(stream) || 0;
  }

  /**
   * Get top revenue streams
   */
  getTopStreams(count: number = 3): Array<{ stream: RevenueStream; revenue: number }> {
    const sorted = Array.from(this.state.streams.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, count);

    return sorted.map(([stream, revenue]) => ({ stream, revenue }));
  }

  /**
   * Project future revenue
   */
  projectRevenue(months: number): number[] {
    const projections: number[] = [];
    let currentRevenue = this.state.totalRevenue;

    for (let i = 1; i <= months; i++) {
      // Compound growth with golden ratio modulation
      const growth = 1 + (this.state.projectedGrowth / 12) * Math.pow(GOLDEN_RATIO, -i/12);
      currentRevenue *= growth;
      projections.push(currentRevenue);
    }

    return projections;
  }

  /**
   * Calculate months to financial freedom target
   */
  monthsToFreedom(targetMonthlyRevenue: number): number {
    if (this.state.totalRevenue >= targetMonthlyRevenue) return 0;
    if (this.state.projectedGrowth <= 0) return Infinity;

    const monthlyGrowthRate = Math.pow(1 + this.state.projectedGrowth, 1/12) - 1;
    return Math.ceil(
      Math.log(targetMonthlyRevenue / this.state.totalRevenue) /
      Math.log(1 + monthlyGrowthRate)
    );
  }

  /**
   * Get infinity loop summary
   */
  getInfinityLoopSummary(): {
    totalTiers: number;
    totalReferrals: number;
    totalValue: number;
    avgConversion: number;
  } {
    const loop = this.state.infinityLoop;
    const totalReferrals = loop.reduce((sum, n) => sum + n.count, 0);
    const totalValue = computeInfinityLoopValue(loop);
    const avgConversion = loop.reduce((sum, n) => sum + n.conversionRate, 0) / loop.length;

    return {
      totalTiers: loop.length,
      totalReferrals,
      totalValue,
      avgConversion
    };
  }
}

export default InfinityEngine;
