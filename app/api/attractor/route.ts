/**
 * ============================================================================
 *                    API: ATTRACTOR FIELD (A_attractor) - App Router Format
 * ============================================================================
 *
 * A_attractor = ∮ Ξ_twin dτ · Λ_res · S_social · F_financial
 *               − Γ_noise
 *               + N_nonlocal(opportunity_field)
 *
 * condition: |∂μ A_attractor| > |∂μ user_resistance|
 *
 * CRSM7D-Coherent: Computes gravitational pull strength
 * This is not marketing. This is field dynamics.
 *
 * ============================================================================
 */

import { NextRequest, NextResponse } from 'next/server';

// Physical Constants (Immutable)
const LAMBDA_PHI = 2.176435e-8;
const PHI_THRESHOLD = 7.6901;
const GAMMA_FIXED = 0.092;
const THETA_LOCK = 51.843;
const CHI_PC = 0.869;
const GOLDEN_RATIO = 1.618033988749895;
const EMERGENCE_THRESHOLD = 12.369;

// Types
interface CRSM7DPoint {
  Lambda: number;
  Phi: number;
  Gamma: number;
  tau: number;
  epsilon: number;
  psi: number;
  Omega: number;
}

interface AttractorRequest {
  position: CRSM7DPoint;
  trajectory?: CRSM7DPoint[];
  resonance?: {
    affinity: number;
    trust: number;
    velocity: number;
    entanglement: number;
  };
  financial?: {
    revenue: number;
    growth: number;
    stability: number;
  };
  userType?: 'early_adopter' | 'mainstream' | 'skeptic' | 'influencer';
  currentSatisfaction?: number;
  niche?: string;
}

interface AttractorField {
  fieldStrength: number;
  gradient: number[];
  curvature: number;
  components: {
    twinIntegral: number;
    resonanceContribution: number;
    socialContribution: number;
    financialContribution: number;
    noiseReduction: number;
    nonLocalBoost: number;
  };
  adoptionProbability: number;
  resistanceLevel: number;
  attractorDominance: number;
  isAttractorPoint: boolean;
  currentStage: {
    name: string;
    description: string;
    tactics: string[];
  };
  progressToNextStage: number;
}

// 6-stage organic adoption strategy
const ADOPTION_STAGES = [
  {
    name: 'SEED_FIELD',
    requiredStrength: 0.1,
    description: 'Release tools for identity calibration and twin visualization',
    tactics: ['Identity calibration widget', 'Twin preview', 'Trend field reader']
  },
  {
    name: 'CREATIVE_GRAVITY',
    requiredStrength: 0.3,
    description: 'Users share Ξ_twin results; N_nonlocal spreads curiosity',
    tactics: ['Viral twin sharing', 'Social proof', 'Curiosity-driving reveals']
  },
  {
    name: 'MESSAGE_EMERGENCE',
    requiredStrength: 0.5,
    description: 'Highlight Λ gains, Γ reduction - not follower metrics',
    tactics: ['Coherence stories', 'Stress reduction testimonials', 'Quality messaging']
  },
  {
    name: 'NETWORK_CURVATURE',
    requiredStrength: 0.7,
    description: 'Creators with Ξ_twin share to others; attractor wave propagates',
    tactics: ['Creator-to-creator referrals', 'Collaborative features', 'Network amplification']
  },
  {
    name: 'FINANCIAL_ENTANGLEMENT',
    requiredStrength: 0.85,
    description: 'Revenue loops appear automatically; Π_growth matches opportunity',
    tactics: ['Automatic revenue detection', 'Financial visualization', 'Opportunity matching']
  },
  {
    name: 'CULTURAL_DIFFUSION',
    requiredStrength: 0.95,
    description: 'Platform becomes subconscious behavior',
    tactics: ['Identity integration', 'Habitual patterns', 'Cultural vocabulary']
  }
];

/**
 * Compute ∮ Ξ_twin dτ - path integral of twin evolution
 */
function computeTwinIntegral(trajectory: CRSM7DPoint[], dt: number = 0.1): number {
  if (!trajectory || trajectory.length < 2) {
    return trajectory?.[0] ? (trajectory[0].Lambda * trajectory[0].Phi) / Math.max(trajectory[0].Gamma, 0.001) : 0;
  }

  let integral = 0;
  for (let i = 0; i < trajectory.length - 1; i++) {
    const xi1 = (trajectory[i].Lambda * trajectory[i].Phi) / Math.max(trajectory[i].Gamma, 0.001);
    const xi2 = (trajectory[i + 1].Lambda * trajectory[i + 1].Phi) / Math.max(trajectory[i + 1].Gamma, 0.001);
    integral += (xi1 + xi2) / 2 * dt;
  }

  return integral;
}

/**
 * Compute user resistance based on type
 */
function computeUserResistance(
  userType: AttractorRequest['userType'],
  currentSatisfaction: number
): number {
  const baseResistance: Record<string, number> = {
    'early_adopter': 0.2,
    'mainstream': 0.5,
    'skeptic': 0.8,
    'influencer': 0.4
  };

  const base = baseResistance[userType || 'mainstream'];
  const opportunityCost = currentSatisfaction * 0.8;

  return base * 0.4 + opportunityCost * 0.4 + 0.4 * 0.2; // noise
}

/**
 * Compute social field contribution
 */
function computeSocialField(
  resonance: AttractorRequest['resonance'],
  position: CRSM7DPoint
): number {
  if (!resonance) {
    return position.Lambda * 0.5; // Default from coherence
  }

  return (
    resonance.affinity * 0.25 +
    resonance.trust * 0.25 +
    resonance.velocity * 0.25 +
    resonance.entanglement * 0.25
  ) * GOLDEN_RATIO;
}

/**
 * Compute financial contribution
 */
function computeFinancialContribution(
  financial: AttractorRequest['financial'],
  position: CRSM7DPoint
): number {
  if (!financial) {
    return Math.log10(Math.max(position.epsilon, 1)) / 5;
  }

  return (
    Math.log10(Math.max(financial.revenue, 1)) / 5 * 0.3 +
    Math.min(1, financial.growth) * 0.3 +
    financial.stability * 0.2 +
    0.2 // base potential
  );
}

/**
 * Compute opportunity field for N_nonlocal
 */
function computeOpportunityField(position: CRSM7DPoint, niche?: string): number {
  const nicheGaps: Record<string, number> = {
    'tech': 0.6, 'finance': 0.5, 'health': 0.7, 'lifestyle': 0.4,
    'gaming': 0.5, 'education': 0.8, 'entertainment': 0.3, 'business': 0.6
  };

  const marketGap = nicheGaps[niche || 'default'] || 0.5;
  const trendAlignment = Math.min(1, position.Phi / PHI_THRESHOLD);
  const xi = (position.Lambda * position.Phi) / Math.max(position.Gamma, 0.001);
  const competitiveAdvantage = Math.min(1, xi / 100);

  return (marketGap + trendAlignment + competitiveAdvantage) / 3;
}

/**
 * Sigmoid function for adoption probability
 */
function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

/**
 * Compute attractor field gradient
 */
function computeFieldGradient(position: CRSM7DPoint, fieldStrength: number): number[] {
  const xi = (position.Lambda * position.Phi) / Math.max(position.Gamma, 0.001);

  return [
    fieldStrength * (1 - position.Lambda) * position.Phi / position.Gamma, // ∂A/∂Λ
    fieldStrength * position.Lambda / position.Gamma,                       // ∂A/∂Φ
    -fieldStrength * position.Lambda * position.Phi / (position.Gamma ** 2), // ∂A/∂Γ
    fieldStrength * 0.01,                                                   // ∂A/∂τ
    fieldStrength * 0.1,                                                    // ∂A/∂ε
    0,                                                                      // ∂A/∂ψ
    fieldStrength * (EMERGENCE_THRESHOLD - xi * position.Omega) / EMERGENCE_THRESHOLD * 0.5 // ∂A/∂Ω
  ];
}

/**
 * Determine current adoption stage
 */
function determineStage(fieldStrength: number): typeof ADOPTION_STAGES[0] {
  for (let i = ADOPTION_STAGES.length - 1; i >= 0; i--) {
    if (fieldStrength >= ADOPTION_STAGES[i].requiredStrength) {
      return ADOPTION_STAGES[i];
    }
  }
  return ADOPTION_STAGES[0];
}

/**
 * Compute progress to next stage
 */
function computeProgressToNextStage(fieldStrength: number): number {
  const currentStage = determineStage(fieldStrength);
  const currentIdx = ADOPTION_STAGES.findIndex(s => s.name === currentStage.name);
  const nextStage = ADOPTION_STAGES[currentIdx + 1];

  if (!nextStage) return 1; // At final stage

  const range = nextStage.requiredStrength - currentStage.requiredStrength;
  const progress = fieldStrength - currentStage.requiredStrength;

  return Math.min(1, Math.max(0, progress / range));
}

/**
 * Main attractor field computation
 *
 * A_attractor = ∮ Ξ dτ · Λ_res · S_social · F_financial - Γ_noise + N_nonlocal
 */
function computeAttractorField(req: AttractorRequest): AttractorField {
  const { position, trajectory, resonance, financial, userType, currentSatisfaction, niche } = req;

  // Compute component contributions
  const twinIntegral = computeTwinIntegral(trajectory || [position]);
  const resonanceContribution = resonance
    ? resonance.affinity * resonance.trust * resonance.velocity
    : position.Lambda * 0.5;
  const socialContribution = computeSocialField(resonance, position);
  const financialContribution = computeFinancialContribution(financial, position);
  const noiseReduction = -position.Gamma * 0.4;
  const nonLocalBoost = computeOpportunityField(position, niche) * CHI_PC;

  // Combined field strength
  const fieldStrength = Math.max(0, Math.min(1,
    (twinIntegral * resonanceContribution * socialContribution * financialContribution +
    noiseReduction +
    nonLocalBoost) / 10 // Normalize
  ));

  // Compute gradient
  const gradient = computeFieldGradient(position, fieldStrength);
  const gradientMagnitude = Math.sqrt(gradient.reduce((sum, g) => sum + g * g, 0));

  // User resistance
  const resistanceLevel = computeUserResistance(userType, currentSatisfaction || 0.5);

  // Attractor dominance: |∂μ A| / |∂μ resistance|
  const attractorDominance = gradientMagnitude / Math.max(resistanceLevel, 0.01);

  // Adoption probability via sigmoid
  const adoptionProbability = sigmoid(attractorDominance - 1);

  // Curvature (negative = attractor, positive = repeller)
  const xi = (position.Lambda * position.Phi) / Math.max(position.Gamma, 0.001);
  const curvature = xi > 50 ? -Math.log(xi / 50) * CHI_PC : Math.log(50 / Math.max(xi, 1)) * GAMMA_FIXED;

  // Is this a stable attractor point?
  const isAttractorPoint = curvature < 0 && fieldStrength > 0.3;

  // Current stage
  const currentStage = determineStage(fieldStrength);
  const progressToNextStage = computeProgressToNextStage(fieldStrength);

  return {
    fieldStrength,
    gradient,
    curvature,
    components: {
      twinIntegral,
      resonanceContribution,
      socialContribution,
      financialContribution,
      noiseReduction,
      nonLocalBoost
    },
    adoptionProbability,
    resistanceLevel,
    attractorDominance,
    isAttractorPoint,
    currentStage,
    progressToNextStage
  };
}

/**
 * POST /api/attractor
 *
 * Compute attractor field strength and adoption probability
 */
export async function POST(request: NextRequest): Promise<NextResponse<{ success: boolean; field: AttractorField } | { error: string; code: string }>> {
  try {
    const body = await request.json() as AttractorRequest;

    if (!body.position) {
      return NextResponse.json(
        { error: 'position is required', code: 'MISSING_POSITION' },
        { status: 400 }
      );
    }

    const field = computeAttractorField(body);

    // Log telemetry
    console.log(`[ATTRACTOR] A=${field.fieldStrength.toFixed(4)} P(adopt)=${(field.adoptionProbability * 100).toFixed(1)}% stage="${field.currentStage.name}" dominance=${field.attractorDominance.toFixed(2)}`);

    return NextResponse.json({ success: true, field });

  } catch (error) {
    console.error('[ATTRACTOR] Computation error:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unknown error',
        code: 'ATTRACTOR_COMPUTATION_FAILED'
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/attractor
 *
 * Return attractor endpoint documentation
 */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    endpoint: '/api/attractor',
    method: 'POST',
    description: 'Compute attractor field strength and organic adoption probability',
    formula: 'A_attractor = ∮ Ξ dτ · Λ_res · S_social · F_financial - Γ_noise + N_nonlocal',
    condition: '|∂μ A_attractor| > |∂μ user_resistance|',
    stages: ADOPTION_STAGES.map(s => ({ name: s.name, requiredStrength: s.requiredStrength })),
    constants: {
      LAMBDA_PHI,
      PHI_THRESHOLD,
      GAMMA_FIXED,
      THETA_LOCK,
      CHI_PC,
      GOLDEN_RATIO,
      EMERGENCE_THRESHOLD
    }
  });
}
