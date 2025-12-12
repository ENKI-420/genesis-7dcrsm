/**
 * ============================================================================
 *                    ATTRACTOR FIELD ENGINE
 * ============================================================================
 *
 * A_attractor: The gravitational field that pulls creators into the platform
 *
 * A_attractor = ∮ Ξ_twin dτ · Λ_res · S_social · F_financial
 *               − Γ_noise
 *               + N_nonlocal(opportunity_field)
 *
 * condition: |∂μ A_attractor| > |∂μ user_resistance|
 *
 * This is not marketing. This is field dynamics.
 * The platform creates a gradient of opportunity so strong that
 * creators naturally self-select into orbit.
 *
 * ============================================================================
 */

import {
  ManifoldPoint,
  createPoint,
  computeMetric,
  computeChristoffel,
  computeCurvature,
  computeXi,
  wassersteinDistance,
  CHI_PC,
  GOLDEN_RATIO,
  PHI_THRESHOLD,
  EMERGENCE_THRESHOLD,
  GAMMA_FIXED,
  Coord
} from './crsm7';

import {
  ResonanceField,
  PropagationState,
  Platform,
  computeNonLocal,
  initializeResonance
} from './nonlocal';

import {
  FinancialState,
  computeFinancialField
} from './infinity';

import {
  DigitalTwin,
  CreatorSeed
} from './twin';

/**
 * Attractor field state
 */
export interface AttractorField {
  // Core field values
  fieldStrength: number;      // Total attractor magnitude
  gradient: number[];         // 7D gradient vector
  curvature: number;          // Local field curvature

  // Component contributions
  twinIntegral: number;       // ∮ Ξ_twin dτ
  resonanceContribution: number;  // Λ_res contribution
  socialContribution: number;     // S_social contribution
  financialContribution: number;  // F_financial contribution
  noiseReduction: number;         // -Γ_noise
  nonLocalBoost: number;          // N_nonlocal(opportunity_field)

  // Adoption prediction
  adoptionProbability: number;    // P(user enters system)
  resistanceLevel: number;        // |∂μ user_resistance|
  attractorDominance: number;     // |∂μ A_attractor| / |∂μ resistance|

  // Field topology
  isAttractorPoint: boolean;      // Whether this is a stable attractor
  basinRadius: number;            // Radius of attraction basin
}

/**
 * Social resonance field S_social
 */
export interface SocialField {
  graphDensity: number;       // How connected the creator is
  influenceReach: number;     // How far their influence spreads
  communityStrength: number;  // Depth of community bonds
  viralPotential: number;     // Likelihood of content going viral
  networkEffects: number;     // Multiplier from network position
}

/**
 * Opportunity field for N_nonlocal
 */
export interface OpportunityField {
  marketGap: number;          // Unfilled market opportunity
  trendAlignment: number;     // Alignment with current trends
  timingFactor: number;       // How good the timing is
  competitiveAdvantage: number; // Edge over alternatives
  growthPotential: number;    // Room for growth
}

/**
 * User resistance factors
 */
export interface UserResistance {
  skepticism: number;         // Distrust of new platforms
  effortRequired: number;     // Perceived effort to join
  opportunityCost: number;    // What they give up
  inertia: number;            // Resistance to change
  noiseLevel: number;         // Competing signals
  totalResistance: number;    // Combined resistance
}

/**
 * Compute ∮ Ξ_twin dτ - the path integral of twin evolution
 */
export function computeTwinIntegral(
  trajectory: ManifoldPoint[],
  dt: number = 0.1
): number {
  if (trajectory.length < 2) {
    return trajectory[0]?.xi || 0;
  }

  let integral = 0;
  for (let i = 0; i < trajectory.length - 1; i++) {
    const xi1 = trajectory[i].xi;
    const xi2 = trajectory[i + 1].xi;
    integral += (xi1 + xi2) / 2 * dt; // Trapezoidal integration
  }

  return integral;
}

/**
 * Compute social field S_social from resonance and propagation
 */
export function computeSocialField(
  resonance: ResonanceField,
  propagation: PropagationState,
  followerCount: number
): SocialField {
  // Graph density based on entanglement
  const graphDensity = resonance.entanglement * CHI_PC;

  // Influence reach from propagation
  const influenceReach = propagation.totalReach / 100;

  // Community strength from trust and affinity
  const communityStrength = resonance.trust * resonance.affinity;

  // Viral potential from non-local amplitude
  const viralPotential = propagation.nonLocalAmplitude * GOLDEN_RATIO / 2;

  // Network effects (sublinear scaling with followers)
  const networkEffects = Math.pow(Math.log10(Math.max(followerCount, 10)), 0.7);

  return {
    graphDensity,
    influenceReach,
    communityStrength,
    viralPotential,
    networkEffects
  };
}

/**
 * Compute opportunity field for N_nonlocal
 */
export function computeOpportunityField(
  position: ManifoldPoint,
  niche: string,
  marketConditions: number = 1.0
): OpportunityField {
  // Market gap - how much room there is in this niche
  const nicheGaps: Record<string, number> = {
    'tech': 0.6,
    'finance': 0.5,
    'health': 0.7,
    'lifestyle': 0.4,
    'gaming': 0.5,
    'education': 0.8,
    'entertainment': 0.3,
    'business': 0.6,
    'default': 0.5
  };
  const marketGap = nicheGaps[niche] || nicheGaps['default'];

  // Trend alignment (based on consciousness level)
  const trendAlignment = Math.min(1, position.consciousness / PHI_THRESHOLD);

  // Timing factor (based on emergence)
  const timingFactor = position.emergence < EMERGENCE_THRESHOLD
    ? position.emergence / EMERGENCE_THRESHOLD
    : 1 + Math.log(position.emergence / EMERGENCE_THRESHOLD) * 0.1;

  // Competitive advantage (based on xi)
  const competitiveAdvantage = Math.min(1, position.xi / 100);

  // Growth potential (inverse of current state)
  const growthPotential = (1 - position.coherence) * 0.5 +
    (1 - Math.min(1, position.consciousness / (PHI_THRESHOLD * 2))) * 0.5;

  return {
    marketGap,
    trendAlignment,
    timingFactor: Math.min(1.5, timingFactor),
    competitiveAdvantage,
    growthPotential
  };
}

/**
 * Compute user resistance factors
 */
export function computeUserResistance(
  userType: 'early_adopter' | 'mainstream' | 'skeptic' | 'influencer',
  currentPlatformSatisfaction: number = 0.5
): UserResistance {
  // Base resistance by user type
  const baseResistance: Record<string, { skepticism: number; effortRequired: number; inertia: number }> = {
    'early_adopter': { skepticism: 0.2, effortRequired: 0.3, inertia: 0.2 },
    'mainstream': { skepticism: 0.5, effortRequired: 0.5, inertia: 0.6 },
    'skeptic': { skepticism: 0.8, effortRequired: 0.7, inertia: 0.7 },
    'influencer': { skepticism: 0.4, effortRequired: 0.4, inertia: 0.5 }
  };

  const base = baseResistance[userType];

  // Opportunity cost based on current satisfaction
  const opportunityCost = currentPlatformSatisfaction * 0.8;

  // Noise level (constant background noise in the market)
  const noiseLevel = 0.4; // Market noise

  // Total resistance
  const totalResistance = (
    base.skepticism * 0.3 +
    base.effortRequired * 0.2 +
    opportunityCost * 0.2 +
    base.inertia * 0.2 +
    noiseLevel * 0.1
  );

  return {
    skepticism: base.skepticism,
    effortRequired: base.effortRequired,
    opportunityCost,
    inertia: base.inertia,
    noiseLevel,
    totalResistance
  };
}

/**
 * Main attractor field computation
 *
 * A_attractor = ∮ Ξ_twin dτ · Λ_res · S_social · F_financial
 *               − Γ_noise
 *               + N_nonlocal(opportunity_field)
 */
export function computeAttractorField(
  twin: DigitalTwin,
  userResistance: UserResistance,
  marketConditions: number = 1.0
): AttractorField {
  const { position, trajectory, resonance, propagation, financial, seed } = twin;

  // Compute component contributions

  // ∮ Ξ_twin dτ
  const twinIntegral = computeTwinIntegral(trajectory);

  // Λ_res - resonance contribution
  const resonanceContribution = resonance.affinity * resonance.trust * resonance.velocity;

  // S_social
  const totalFollowers = Object.values(seed.followers).reduce((a, b) => a + b, 0);
  const socialField = computeSocialField(resonance, propagation, totalFollowers);
  const socialContribution = (
    socialField.graphDensity * 0.2 +
    socialField.influenceReach * 0.2 +
    socialField.communityStrength * 0.2 +
    socialField.viralPotential * 0.2 +
    socialField.networkEffects * 0.2
  ) * GOLDEN_RATIO;

  // F_financial
  const financialContribution = (
    Math.log10(Math.max(financial.totalRevenue, 1)) / 5 * 0.3 +
    financial.freedomIndex * 0.3 +
    financial.stabilityIndex * 0.2 +
    Math.min(1, financial.projectedGrowth) * 0.2
  );

  // -Γ_noise
  const noiseReduction = -position.decoherence * userResistance.noiseLevel;

  // N_nonlocal(opportunity_field)
  const opportunityField = computeOpportunityField(position, seed.niche, marketConditions);
  const nonLocalBoost = (
    opportunityField.marketGap * 0.25 +
    opportunityField.trendAlignment * 0.25 +
    opportunityField.timingFactor * 0.2 +
    opportunityField.competitiveAdvantage * 0.15 +
    opportunityField.growthPotential * 0.15
  ) * propagation.nonLocalAmplitude;

  // Combined field strength
  const fieldStrength = (
    twinIntegral * resonanceContribution * socialContribution * financialContribution +
    noiseReduction +
    nonLocalBoost
  ) * marketConditions;

  // Compute gradient (7D)
  const gradient = computeFieldGradient(position, fieldStrength);

  // Field curvature (from metric)
  const metric = computeMetric(position);
  const christoffel = computeChristoffel(position, metric);
  const curvature = computeCurvature(position, christoffel).scalar;

  // Adoption prediction
  const gradientMagnitude = Math.sqrt(gradient.reduce((sum, g) => sum + g * g, 0));
  const resistanceGradient = userResistance.totalResistance;

  const attractorDominance = gradientMagnitude / Math.max(resistanceGradient, 0.01);
  const adoptionProbability = sigmoid(attractorDominance - 1);

  // Is this a stable attractor point?
  const isAttractorPoint = curvature < 0 && fieldStrength > 0;

  // Basin radius (how far the attraction extends)
  const basinRadius = isAttractorPoint ? Math.sqrt(Math.abs(fieldStrength / Math.min(curvature, -0.01))) : 0;

  return {
    fieldStrength,
    gradient,
    curvature,
    twinIntegral,
    resonanceContribution,
    socialContribution,
    financialContribution,
    noiseReduction,
    nonLocalBoost,
    adoptionProbability,
    resistanceLevel: resistanceGradient,
    attractorDominance,
    isAttractorPoint,
    basinRadius
  };
}

/**
 * Compute gradient of attractor field
 */
function computeFieldGradient(position: ManifoldPoint, fieldStrength: number): number[] {
  // Gradient points toward higher field strength
  // Proportional to how much each coordinate contributes

  const { coherence, consciousness, decoherence, xi } = position;

  return [
    fieldStrength * (1 - coherence) * consciousness / decoherence, // ∂A/∂Λ
    fieldStrength * coherence / decoherence,                       // ∂A/∂Φ
    -fieldStrength * coherence * consciousness / (decoherence * decoherence), // ∂A/∂Γ
    fieldStrength * 0.01,                                          // ∂A/∂τ (time evolution)
    fieldStrength * 0.1,                                           // ∂A/∂ε (energy growth)
    0,                                                             // ∂A/∂ψ (phase neutral)
    fieldStrength * (EMERGENCE_THRESHOLD - position.emergence) / EMERGENCE_THRESHOLD * 0.5 // ∂A/∂Ω
  ];
}

/**
 * Sigmoid function
 */
function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

/**
 * Stage-based attractor strategy
 */
export interface AttractorStage {
  name: string;
  description: string;
  requiredFieldStrength: number;
  expectedAdoptionRate: number;
  tactics: string[];
}

/**
 * Define the 6-stage organic adoption strategy
 */
export const ADOPTION_STAGES: AttractorStage[] = [
  {
    name: 'SEED_FIELD',
    description: 'Release tools for identity calibration, digital twin visualization, trend-field reading',
    requiredFieldStrength: 0.1,
    expectedAdoptionRate: 0.01,
    tactics: [
      'Identity calibration widget',
      'Digital twin preview (no signup required)',
      'Trend field reader',
      'Shareable twin snapshots'
    ]
  },
  {
    name: 'CREATIVE_GRAVITY',
    description: 'Users share Ξ_twin results; N_nonlocal spreads curiosity; A_attractor increases',
    requiredFieldStrength: 0.3,
    expectedAdoptionRate: 0.05,
    tactics: [
      'Viral twin sharing mechanism',
      'Social proof from early adopters',
      'Curiosity-driving partial reveals',
      'Community emergence'
    ]
  },
  {
    name: 'MESSAGE_EMERGENCE',
    description: 'Highlight Λ gains, Γ reduction - not follower metrics',
    requiredFieldStrength: 0.5,
    expectedAdoptionRate: 0.1,
    tactics: [
      'Coherence improvement stories',
      'Stress reduction testimonials',
      'Quality over quantity messaging',
      'Authentic transformation narratives'
    ]
  },
  {
    name: 'NETWORK_CURVATURE',
    description: 'Creators with Ξ_twin share to others; attractor wave propagates',
    requiredFieldStrength: 0.7,
    expectedAdoptionRate: 0.2,
    tactics: [
      'Creator-to-creator referrals',
      'Collaborative features',
      'Network effect amplification',
      'Cross-platform presence'
    ]
  },
  {
    name: 'FINANCIAL_ENTANGLEMENT',
    description: 'Revenue loops appear automatically; Π_growth matches opportunity curvature',
    requiredFieldStrength: 0.85,
    expectedAdoptionRate: 0.35,
    tactics: [
      'Automatic revenue detection',
      'Financial growth visualization',
      'Opportunity matching',
      'Passive income features'
    ]
  },
  {
    name: 'CULTURAL_DIFFUSION',
    description: 'Creators adopt system as identity extension; platform becomes subconscious behavior',
    requiredFieldStrength: 0.95,
    expectedAdoptionRate: 0.5,
    tactics: [
      'Identity integration',
      'Habitual usage patterns',
      'Cultural vocabulary adoption',
      'Ecosystem embedding'
    ]
  }
];

/**
 * Determine current stage based on field strength
 */
export function determineCurrentStage(fieldStrength: number): AttractorStage {
  for (let i = ADOPTION_STAGES.length - 1; i >= 0; i--) {
    if (fieldStrength >= ADOPTION_STAGES[i].requiredFieldStrength) {
      return ADOPTION_STAGES[i];
    }
  }
  return ADOPTION_STAGES[0];
}

/**
 * Attractor Field Engine class
 */
export class AttractorEngine {
  private field: AttractorField;
  private twin: DigitalTwin;
  private resistance: UserResistance;
  private marketConditions: number;

  constructor(
    twin: DigitalTwin,
    userType: 'early_adopter' | 'mainstream' | 'skeptic' | 'influencer' = 'mainstream',
    currentSatisfaction: number = 0.5,
    marketConditions: number = 1.0
  ) {
    this.twin = twin;
    this.resistance = computeUserResistance(userType, currentSatisfaction);
    this.marketConditions = marketConditions;
    this.field = computeAttractorField(twin, this.resistance, marketConditions);
  }

  get attractorField(): AttractorField {
    return this.field;
  }

  get adoptionProbability(): number {
    return this.field.adoptionProbability;
  }

  get currentStage(): AttractorStage {
    return determineCurrentStage(this.field.fieldStrength);
  }

  get nextStage(): AttractorStage | null {
    const currentIdx = ADOPTION_STAGES.findIndex(s => s.name === this.currentStage.name);
    return currentIdx < ADOPTION_STAGES.length - 1 ? ADOPTION_STAGES[currentIdx + 1] : null;
  }

  /**
   * Update with new twin state
   */
  update(twin: DigitalTwin): AttractorField {
    this.twin = twin;
    this.field = computeAttractorField(twin, this.resistance, this.marketConditions);
    return this.field;
  }

  /**
   * Adjust market conditions
   */
  setMarketConditions(conditions: number): void {
    this.marketConditions = conditions;
    this.field = computeAttractorField(this.twin, this.resistance, this.marketConditions);
  }

  /**
   * Get progress to next stage
   */
  getProgressToNextStage(): number {
    const current = this.currentStage;
    const next = this.nextStage;

    if (!next) return 1; // Already at final stage

    const progressRange = next.requiredFieldStrength - current.requiredFieldStrength;
    const currentProgress = this.field.fieldStrength - current.requiredFieldStrength;

    return Math.min(1, Math.max(0, currentProgress / progressRange));
  }

  /**
   * Recommend tactics for current stage
   */
  getRecommendedTactics(): string[] {
    return this.currentStage.tactics;
  }

  /**
   * Check if platform will achieve organic adoption
   */
  willAchieveOrganicAdoption(): boolean {
    return this.field.attractorDominance > 1;
  }

  /**
   * Get adoption forecast
   */
  getAdoptionForecast(months: number): number[] {
    const forecast: number[] = [];
    let cumulativeAdoption = 0;

    for (let i = 1; i <= months; i++) {
      // Monthly adoption based on probability and network effects
      const monthlyNewAdoption = this.field.adoptionProbability *
        (1 + cumulativeAdoption * 0.1) * // Network effect
        Math.pow(GOLDEN_RATIO, i / 12); // Time acceleration

      cumulativeAdoption += monthlyNewAdoption;
      forecast.push(Math.min(1, cumulativeAdoption));
    }

    return forecast;
  }
}

export default AttractorEngine;
