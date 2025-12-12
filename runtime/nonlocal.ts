/**
 * ============================================================================
 *                    NON-LOCAL PROPAGATION ENGINE
 * ============================================================================
 *
 * N_nonlocal: The engine that makes creators "everywhere at once"
 *
 * This is not viral marketing. This is field-theoretic propagation.
 * Content doesn't spread - it entangles across platform boundaries.
 *
 * N_nonlocal = Σ platform_i propagation_i
 *              + resonance_diffraction
 *              + influence_teleportation
 *              + trend_backreaction
 *              + network_memory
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

/**
 * Platform types for cross-platform propagation
 */
export enum Platform {
  Twitter = 'twitter',
  Instagram = 'instagram',
  TikTok = 'tiktok',
  YouTube = 'youtube',
  LinkedIn = 'linkedin',
  Threads = 'threads',
  Bluesky = 'bluesky',
  Discord = 'discord',
  Substack = 'substack',
  Medium = 'medium'
}

/**
 * Platform-specific propagation characteristics
 */
export interface PlatformCharacteristics {
  platform: Platform;
  velocity: number;         // How fast content moves
  persistence: number;      // How long content stays visible
  resonanceFactor: number;  // Alignment with creator energy
  entanglementDepth: number; // Cross-platform bleed-through
  trendSensitivity: number; // Reaction to trending topics
}

/**
 * Default platform characteristics
 */
export const PLATFORM_PROFILES: Record<Platform, PlatformCharacteristics> = {
  [Platform.Twitter]: {
    platform: Platform.Twitter,
    velocity: 0.95,
    persistence: 0.3,
    resonanceFactor: 0.8,
    entanglementDepth: 0.9,
    trendSensitivity: 0.95
  },
  [Platform.Instagram]: {
    platform: Platform.Instagram,
    velocity: 0.7,
    persistence: 0.8,
    resonanceFactor: 0.85,
    entanglementDepth: 0.6,
    trendSensitivity: 0.7
  },
  [Platform.TikTok]: {
    platform: Platform.TikTok,
    velocity: 0.98,
    persistence: 0.2,
    resonanceFactor: 0.9,
    entanglementDepth: 0.95,
    trendSensitivity: 0.99
  },
  [Platform.YouTube]: {
    platform: Platform.YouTube,
    velocity: 0.4,
    persistence: 0.95,
    resonanceFactor: 0.75,
    entanglementDepth: 0.5,
    trendSensitivity: 0.5
  },
  [Platform.LinkedIn]: {
    platform: Platform.LinkedIn,
    velocity: 0.5,
    persistence: 0.7,
    resonanceFactor: 0.6,
    entanglementDepth: 0.4,
    trendSensitivity: 0.4
  },
  [Platform.Threads]: {
    platform: Platform.Threads,
    velocity: 0.85,
    persistence: 0.4,
    resonanceFactor: 0.75,
    entanglementDepth: 0.8,
    trendSensitivity: 0.85
  },
  [Platform.Bluesky]: {
    platform: Platform.Bluesky,
    velocity: 0.8,
    persistence: 0.5,
    resonanceFactor: 0.7,
    entanglementDepth: 0.85,
    trendSensitivity: 0.8
  },
  [Platform.Discord]: {
    platform: Platform.Discord,
    velocity: 0.6,
    persistence: 0.6,
    resonanceFactor: 0.95,
    entanglementDepth: 0.3,
    trendSensitivity: 0.3
  },
  [Platform.Substack]: {
    platform: Platform.Substack,
    velocity: 0.3,
    persistence: 0.98,
    resonanceFactor: 0.8,
    entanglementDepth: 0.4,
    trendSensitivity: 0.2
  },
  [Platform.Medium]: {
    platform: Platform.Medium,
    velocity: 0.35,
    persistence: 0.9,
    resonanceFactor: 0.7,
    entanglementDepth: 0.45,
    trendSensitivity: 0.3
  }
};

/**
 * Resonance field between creator and audience
 */
export interface ResonanceField {
  affinity: number;         // How aligned audience is with creator
  trust: number;            // Trust accumulated over time
  velocity: number;         // Speed of relationship development
  entanglement: number;     // Quantum-like correlation
  platformCoupling: number; // Cross-platform bleed
}

/**
 * Non-local propagation state
 */
export interface PropagationState {
  source: ManifoldPoint;
  platforms: Map<Platform, number>;  // Platform -> reach
  resonance: ResonanceField;
  totalReach: number;
  nonLocalAmplitude: number;
  trendBackreaction: number;
  networkMemory: number;
}

/**
 * Trend signal from external environment
 */
export interface TrendSignal {
  topic: string;
  momentum: number;        // 0-1 how strong
  relevance: number;       // 0-1 how relevant to creator
  platform: Platform;
  decayRate: number;       // How fast it fades
}

/**
 * Compute platform-specific propagation
 */
export function computePlatformPropagation(
  point: ManifoldPoint,
  platform: Platform,
  resonance: ResonanceField
): number {
  const profile = PLATFORM_PROFILES[platform];

  // Propagation = velocity × resonance × coherence × persistence
  const basePropagation = profile.velocity * profile.resonanceFactor * point.coherence;

  // Amplify by resonance field
  const resonanceAmplification = 1 + resonance.affinity * resonance.trust;

  // Cross-platform entanglement boost
  const entanglementBoost = 1 + profile.entanglementDepth * resonance.entanglement;

  return basePropagation * resonanceAmplification * entanglementBoost * profile.persistence;
}

/**
 * Compute resonance diffraction pattern
 * How the creator's energy diffracts through social networks
 */
export function computeResonanceDiffraction(
  point: ManifoldPoint,
  resonance: ResonanceField,
  platforms: Platform[]
): number {
  let totalDiffraction = 0;

  for (const platform of platforms) {
    const profile = PLATFORM_PROFILES[platform];

    // Diffraction pattern based on consciousness level
    const diffractionAngle = (point.consciousness / 10) * Math.PI;
    const intensity = Math.cos(diffractionAngle) ** 2;

    // Platform-specific diffraction coefficient
    const coeff = profile.resonanceFactor * profile.entanglementDepth;

    totalDiffraction += intensity * coeff * resonance.affinity;
  }

  return totalDiffraction / platforms.length;
}

/**
 * Compute influence teleportation
 * Non-local correlation between disconnected audience segments
 */
export function computeInfluenceTeleportation(
  point: ManifoldPoint,
  resonance: ResonanceField
): number {
  // Teleportation strength based on emergence level
  const teleportationAmplitude = point.emergence / EMERGENCE_THRESHOLD;

  // Entanglement-based correlation
  const correlation = resonance.entanglement * CHI_PC;

  // Non-local influence = amplitude × correlation × coherence
  return teleportationAmplitude * correlation * point.coherence;
}

/**
 * Compute trend backreaction
 * How trends affect creator visibility and vice versa
 */
export function computeTrendBackreaction(
  point: ManifoldPoint,
  trends: TrendSignal[]
): number {
  let totalBackreaction = 0;

  for (const trend of trends) {
    const profile = PLATFORM_PROFILES[trend.platform];

    // Backreaction strength = trend momentum × relevance × platform sensitivity
    const strength = trend.momentum * trend.relevance * profile.trendSensitivity;

    // Modulated by creator's Ξ (negentropic efficiency)
    const modulation = point.xi / 100; // Normalized

    totalBackreaction += strength * modulation * (1 - trend.decayRate);
  }

  return Math.min(totalBackreaction, 1.0);
}

/**
 * Compute network memory
 * How past interactions persist and accumulate
 */
export function computeNetworkMemory(
  resonance: ResonanceField,
  previousMemory: number,
  tau: number // proper time
): number {
  // Memory decay with golden ratio
  const decayFactor = Math.exp(-tau / (GOLDEN_RATIO * 10));

  // New memory contribution from current trust/affinity
  const newContribution = resonance.trust * resonance.affinity * LAMBDA_PHI * 1e8;

  // Memory accumulates but decays
  return previousMemory * decayFactor + newContribution * (1 - decayFactor);
}

/**
 * Main N_nonlocal operator
 *
 * N_nonlocal = Σ platform_i propagation_i
 *              + resonance_diffraction
 *              + influence_teleportation
 *              + trend_backreaction
 *              + network_memory
 */
export function computeNonLocal(
  point: ManifoldPoint,
  resonance: ResonanceField,
  platforms: Platform[],
  trends: TrendSignal[],
  previousMemory: number = 0
): PropagationState {
  // Σ platform_i propagation_i
  const platformReach = new Map<Platform, number>();
  let totalPlatformPropagation = 0;

  for (const platform of platforms) {
    const propagation = computePlatformPropagation(point, platform, resonance);
    platformReach.set(platform, propagation);
    totalPlatformPropagation += propagation;
  }

  // resonance_diffraction
  const diffraction = computeResonanceDiffraction(point, resonance, platforms);

  // influence_teleportation
  const teleportation = computeInfluenceTeleportation(point, resonance);

  // trend_backreaction
  const trendBackreaction = computeTrendBackreaction(point, trends);

  // network_memory
  const networkMemory = computeNetworkMemory(resonance, previousMemory, point.x[3]);

  // Total non-local amplitude
  const nonLocalAmplitude =
    totalPlatformPropagation / platforms.length +
    diffraction * GOLDEN_RATIO +
    teleportation * CHI_PC +
    trendBackreaction +
    networkMemory;

  // Total reach (normalized to percentage)
  const totalReach = Math.min(nonLocalAmplitude * 100, 100);

  return {
    source: point,
    platforms: platformReach,
    resonance,
    totalReach,
    nonLocalAmplitude,
    trendBackreaction,
    networkMemory
  };
}

/**
 * Create initial resonance field from user data
 */
export function initializeResonance(
  followerCount: number,
  engagementRate: number,
  accountAge: number // in days
): ResonanceField {
  // Normalize values
  const normalizedFollowers = Math.log10(Math.max(followerCount, 1)) / 7; // 0-1 for 1-10M
  const normalizedEngagement = Math.min(engagementRate / 10, 1); // 0-1 for 0-10%
  const normalizedAge = Math.min(accountAge / 1000, 1); // 0-1 for 0-1000 days

  return {
    affinity: normalizedEngagement * GOLDEN_RATIO / 2,
    trust: normalizedAge * normalizedEngagement,
    velocity: normalizedEngagement,
    entanglement: normalizedFollowers * normalizedEngagement * CHI_PC,
    platformCoupling: normalizedFollowers * 0.5
  };
}

/**
 * Evolve resonance field over time
 */
export function evolveResonance(
  current: ResonanceField,
  engagementDelta: number,
  trustDelta: number,
  dt: number
): ResonanceField {
  return {
    affinity: Math.min(1, current.affinity + engagementDelta * dt * 0.1),
    trust: Math.min(1, current.trust + trustDelta * dt * 0.05),
    velocity: Math.min(1, current.velocity * (1 + engagementDelta * 0.01)),
    entanglement: Math.min(1, current.entanglement + current.velocity * dt * 0.02),
    platformCoupling: Math.min(1, current.platformCoupling + current.entanglement * dt * 0.01)
  };
}

/**
 * Non-Local Propagation Engine class
 */
export class NonLocalEngine {
  private state: PropagationState;
  private platforms: Platform[];
  private trends: TrendSignal[];
  private memory: number;

  constructor(
    initialPoint: ManifoldPoint,
    initialResonance: ResonanceField,
    platforms: Platform[] = Object.values(Platform)
  ) {
    this.platforms = platforms;
    this.trends = [];
    this.memory = 0;

    this.state = computeNonLocal(
      initialPoint,
      initialResonance,
      platforms,
      [],
      0
    );
  }

  get propagationState(): PropagationState {
    return this.state;
  }

  get totalReach(): number {
    return this.state.totalReach;
  }

  get nonLocalAmplitude(): number {
    return this.state.nonLocalAmplitude;
  }

  /**
   * Add a trend signal
   */
  addTrend(trend: TrendSignal): void {
    this.trends.push(trend);
  }

  /**
   * Clear old trends
   */
  clearDecayedTrends(threshold: number = 0.1): void {
    this.trends = this.trends.filter(t => t.momentum > threshold);
  }

  /**
   * Update propagation with new point and resonance
   */
  update(
    point: ManifoldPoint,
    resonance: ResonanceField
  ): PropagationState {
    // Decay trends
    this.trends = this.trends.map(t => ({
      ...t,
      momentum: t.momentum * (1 - t.decayRate)
    }));

    // Compute new state
    this.state = computeNonLocal(
      point,
      resonance,
      this.platforms,
      this.trends,
      this.memory
    );

    // Update memory
    this.memory = this.state.networkMemory;

    return this.state;
  }

  /**
   * Get platform-specific reach
   */
  getPlatformReach(platform: Platform): number {
    return this.state.platforms.get(platform) || 0;
  }

  /**
   * Get top performing platforms
   */
  getTopPlatforms(count: number = 3): Array<{ platform: Platform; reach: number }> {
    const sorted = Array.from(this.state.platforms.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, count);

    return sorted.map(([platform, reach]) => ({ platform, reach }));
  }

  /**
   * Simulate propagation over time
   */
  simulatePropagation(
    point: ManifoldPoint,
    resonance: ResonanceField,
    steps: number,
    dt: number = 0.1
  ): PropagationState[] {
    const history: PropagationState[] = [];
    let currentResonance = resonance;

    for (let i = 0; i < steps; i++) {
      // Evolve resonance
      const engagementDelta = (Math.random() - 0.3) * 0.5; // Slight positive bias
      const trustDelta = Math.random() * 0.1;
      currentResonance = evolveResonance(currentResonance, engagementDelta, trustDelta, dt);

      // Update propagation
      const state = this.update(point, currentResonance);
      history.push(state);
    }

    return history;
  }
}

export default NonLocalEngine;
