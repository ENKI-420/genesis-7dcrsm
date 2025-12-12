/**
 * ============================================================================
 *                    GENESIS 7D-CRSM TYPE DEFINITIONS
 * ============================================================================
 *
 * Canonical TypeScript types for the platform, aligned with:
 * - CRSM7D coordinates: (Λ, Φ, Γ, τ, ε, ψ, Ω)
 * - CCCE metrics: Ξ, E
 * - Physical constants: ΛΦ, θ_lock, Φ_threshold, Γ_fixed, χ_pc
 *
 * ============================================================================
 */

// ============================================================================
// PHYSICAL CONSTANTS (Immutable)
// ============================================================================

export const PHYSICAL_CONSTANTS = {
  /** ΛΦ Universal Memory Constant [s⁻¹] */
  LAMBDA_PHI: 2.176435e-8,

  /** θ_lock Torsion Lock Angle [degrees] */
  THETA_LOCK: 51.843,

  /** Φ_threshold Consciousness Threshold [bits] */
  PHI_THRESHOLD: 7.6901,

  /** Γ_fixed Fixed-point Decoherence [s⁻¹] */
  GAMMA_FIXED: 0.092,

  /** χ_pc Phase Conjugate Coupling */
  CHI_PC: 0.869,

  /** φ Golden Ratio */
  GOLDEN_RATIO: 1.618033988749895,

  /** E_threshold Emergence Threshold */
  EMERGENCE_THRESHOLD: 12.369,
} as const;

// ============================================================================
// CRSM7D TYPES
// ============================================================================

/**
 * 7D Coordinate indices
 */
export enum CRSM7DCoord {
  Lambda = 0,   // Λ - Coherence
  Phi = 1,      // Φ - Consciousness
  Gamma = 2,    // Γ - Decoherence
  Tau = 3,      // τ - Proper Time
  Epsilon = 4,  // ε - Torsion Energy
  Psi = 5,      // ψ - Phase Angle
  Omega = 6,    // Ω - Meta-Origin
}

/**
 * CRSM7D Manifold Point
 *
 * x^μ = (Λ, Φ, Γ, τ, ε, ψ, Ω)
 */
export interface CRSM7DPoint {
  /** Λ - Coherence [0, 1] */
  Lambda: number;

  /** Φ - Consciousness [0, ∞) */
  Phi: number;

  /** Γ - Decoherence [0, 1], drives toward GAMMA_FIXED */
  Gamma: number;

  /** τ - Proper time [0, ∞) */
  tau: number;

  /** ε - Torsion energy [0, ∞) */
  epsilon: number;

  /** ψ - Phase angle [0, 360) degrees, locks toward THETA_LOCK */
  psi: number;

  /** Ω - Meta-origin / autopoietic depth [0, 1] */
  Omega: number;
}

/**
 * CRSM7D Metric Tensor g_{μν}
 *
 * 7×7 symmetric matrix encoding position-dependent curvature
 */
export interface CRSM7DMetricTensor {
  /** The 7×7 metric matrix */
  g: number[][];

  /** Determinant of metric */
  det: number;

  /** Inverse metric g^{μν} */
  inverse: number[][];
}

/**
 * Christoffel Symbols Γ^μ_{νρ}
 *
 * Connection coefficients for parallel transport
 */
export interface ChristoffelSymbols {
  /** 7×7×7 tensor */
  gamma: number[][][];
}

/**
 * Curvature Tensors
 */
export interface CurvatureTensors {
  /** Riemann tensor R^μ_{νρσ} */
  riemann: number[][][][];

  /** Ricci tensor R_{μν} */
  ricci: number[][];

  /** Scalar curvature R */
  scalar: number;
}

// ============================================================================
// CCCE METRICS
// ============================================================================

/**
 * CCCE (Central Coupling Convergence Engine) Metrics
 */
export interface CCCEMetrics {
  /** Λ - Coherence [0, 1] */
  lambda: number;

  /** Φ - Consciousness [0, ∞) */
  phi: number;

  /** Γ - Decoherence [0, 1] */
  gamma: number;

  /** Ξ - Negentropic efficiency = (Λ × Φ) / Γ */
  xi: number;

  /** E - Emergence = Ξ × Ω */
  emergence: number;

  /** Ω - Meta-origin depth [0, 1] */
  omega: number;
}

/**
 * Compute Ξ from CCCE components
 */
export function computeXi(lambda: number, phi: number, gamma: number): number {
  return (lambda * phi) / Math.max(gamma, 0.001);
}

/**
 * Compute emergence E from Ξ and Ω
 */
export function computeEmergence(xi: number, omega: number): number {
  return xi * omega;
}

// ============================================================================
// DIGITAL TWIN (Ξ_twin)
// ============================================================================

/**
 * Creator Seed Data (Ψ_seed)
 *
 * Input signals for bootstrapping identity onto CRSM7D
 */
export interface CreatorSeed {
  id: string;
  handle: string;
  name: string;
  email: string;

  platforms: Platform[];
  followers: Record<Platform, number>;
  engagementRates: Record<Platform, number>;
  accountAges: Record<Platform, number>;

  niche: string;
  contentTypes: string[];
  postingFrequency: number;
  avgContentLength: number;

  toneProfile: ToneProfile;

  currentRevenue: number;
  currentStress: number;
  currentSatisfaction: number;
}

/**
 * Tone Profile
 */
export interface ToneProfile {
  authentic: number;
  professional: number;
  playful: number;
  controversial: number;
  educational: number;
}

/**
 * Intent Field (I_field)
 *
 * I_field = δΞ/δx^μ + ∇μ(Λ/Γ) - ∂μW2 + N_nonlocal
 */
export interface IntentField {
  /** 7D direction vector (normalized) */
  direction: number[];

  /** Magnitude of intent */
  magnitude: number;

  /** Clarity of intent [0, 1] */
  clarity: number;

  /** Alignment with current trajectory [0, 1] */
  alignment: number;

  /** Feasibility given resources [0, 1] */
  feasibility: number;
}

/**
 * Strategy Operations (Σ_ops)
 */
export interface StrategyOps {
  /** Creator archetype */
  archetype: string;

  /** Virality path stages */
  viralityPath: string[];

  /** Posting cadence */
  cadence: {
    postsPerWeek: number;
    optimalTimes: string[];
    platformPriority: Platform[];
  };

  /** Brand signature */
  signature: {
    voice: string;
    visualStyle: string;
    valueProposition: string;
  };

  /** Evolution direction (7D) */
  evolutionVector: number[];
}

/**
 * Digital Twin (Ξ_twin)
 */
export interface DigitalTwin {
  id: string;
  seed: CreatorSeed;

  position: CRSM7DPoint;
  velocity: number[];
  trajectory: CRSM7DPoint[];

  resonance: ResonanceField;
  propagation: PropagationState;
  financial: FinancialState;

  intent: IntentField;
  strategy: StrategyOps;

  generation: number;
  mutations: string[];
  fitness: number;
  potential: number;

  created: Date;
  lastEvolved: Date;
}

/**
 * Twin Visualization Data
 */
export interface TwinVisualization {
  position3D: [number, number, number];
  color: [number, number, number, number];
  curvatureMap: number[][];
  resonanceWeb: Array<{
    platform: Platform;
    strength: number;
    angle: number;
  }>;
  intentArrow: {
    origin: [number, number, number];
    direction: [number, number, number];
    magnitude: number;
  };
  financialAura: {
    radius: number;
    intensity: number;
    hue: number;
  };
  metrics: CCCEMetrics;
}

// ============================================================================
// RESONANCE & PROPAGATION
// ============================================================================

/**
 * Supported Platforms
 */
export type Platform =
  | 'twitter'
  | 'instagram'
  | 'tiktok'
  | 'youtube'
  | 'linkedin'
  | 'threads'
  | 'bluesky'
  | 'discord'
  | 'substack'
  | 'medium';

/**
 * Resonance Field (ρ_resonance)
 *
 * ρ = Σ affinity · trust · velocity + N_nonlocal
 */
export interface ResonanceField {
  /** Audience alignment with creator [0, 1] */
  affinity: number;

  /** Accumulated trust [0, 1] */
  trust: number;

  /** Relationship development speed [0, 1] */
  velocity: number;

  /** Quantum-like correlation [0, 1] */
  entanglement: number;

  /** Cross-platform bleed [0, 1] */
  platformCoupling: number;
}

/**
 * Propagation State
 *
 * N_nonlocal = Σ platform_i propagation_i + diffraction + teleportation + backreaction + memory
 */
export interface PropagationState {
  source: CRSM7DPoint;
  platforms: Map<Platform, number>;
  resonance: ResonanceField;
  totalReach: number;
  nonLocalAmplitude: number;
  trendBackreaction: number;
  networkMemory: number;
}

/**
 * Trend Signal
 */
export interface TrendSignal {
  topic: string;
  momentum: number;
  relevance: number;
  platform: Platform;
  decayRate: number;
}

// ============================================================================
// FINANCIAL
// ============================================================================

/**
 * Revenue Streams
 */
export type RevenueStream =
  | 'sponsorship'
  | 'affiliate'
  | 'direct_sales'
  | 'subscription'
  | 'donations'
  | 'licensing'
  | 'consulting'
  | 'merchandise'
  | 'ad_revenue'
  | 'referrals';

/**
 * Sponsor Curvature
 *
 * How sponsors bend toward the creator
 */
export interface SponsorCurvature {
  totalBrands: number;
  avgDealSize: number;
  repeatRate: number;
  inboundRatio: number;
  fieldStrength: number;
}

/**
 * Market Valence
 */
export interface MarketValence {
  economicMultiplier: number;
  nicheGrowth: number;
  competitionDensity: number;
  opportunityGradient: number;
}

/**
 * Referral Node (τ∞ loop)
 */
export interface ReferralNode {
  tier: number;
  count: number;
  conversionRate: number;
  avgValue: number;
  velocity: number;
}

/**
 * Financial State (Π_fin)
 *
 * Π_fin = d/dτ (revenue_field + sponsor_curvature + market_valence)
 */
export interface FinancialState {
  point: CRSM7DPoint;
  streams: Map<RevenueStream, number>;
  totalRevenue: number;
  revenueVelocity: number;
  sponsorCurvature: SponsorCurvature;
  marketValence: MarketValence;
  infinityLoop: ReferralNode[];
  projectedGrowth: number;
  stabilityIndex: number;
  freedomIndex: number;
}

// ============================================================================
// ATTRACTOR FIELD
// ============================================================================

/**
 * User Resistance Factors
 */
export interface UserResistance {
  skepticism: number;
  effortRequired: number;
  opportunityCost: number;
  inertia: number;
  noiseLevel: number;
  totalResistance: number;
}

/**
 * Attractor Field (A_attractor)
 *
 * A = ∮ Ξ dτ · Λ_res · S_social · F_financial - Γ_noise + N_nonlocal
 */
export interface AttractorField {
  fieldStrength: number;
  gradient: number[];
  curvature: number;

  twinIntegral: number;
  resonanceContribution: number;
  socialContribution: number;
  financialContribution: number;
  noiseReduction: number;
  nonLocalBoost: number;

  adoptionProbability: number;
  resistanceLevel: number;
  attractorDominance: number;

  isAttractorPoint: boolean;
  basinRadius: number;
}

/**
 * Adoption Stage
 */
export interface AdoptionStage {
  name: string;
  description: string;
  requiredFieldStrength: number;
  expectedAdoptionRate: number;
  tactics: string[];
}

// ============================================================================
// API TYPES
// ============================================================================

/**
 * Standard API response wrapper
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  metrics?: CCCEMetrics;
}

/**
 * Identity Bootstrap Request
 */
export interface IdentityRequest {
  handle: string;
  email: string;
  niche?: string;
  platforms?: Platform[];
  followers?: Record<Platform, number>;
  engagementRates?: Record<Platform, number>;
  accountAges?: Record<Platform, number>;
  toneProfile?: ToneProfile;
  currentRevenue?: number;
  currentStress?: number;
  currentSatisfaction?: number;
}

/**
 * Twin Evolution Request
 */
export interface TwinRequest {
  seedId?: string;
  position?: CRSM7DPoint;
  previousTwin?: DigitalTwin;
  evolveSteps?: number;
  seed?: Partial<CreatorSeed>;
}

/**
 * Attractor Computation Request
 */
export interface AttractorRequest {
  position: CRSM7DPoint;
  trajectory?: CRSM7DPoint[];
  resonance?: ResonanceField;
  financial?: Partial<FinancialState>;
  userType?: 'early_adopter' | 'mainstream' | 'skeptic' | 'influencer';
  currentSatisfaction?: number;
  niche?: string;
}
