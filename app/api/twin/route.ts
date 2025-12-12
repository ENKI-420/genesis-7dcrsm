/**
 * ============================================================================
 *                    API: DIGITAL TWIN (Ξ_twin) - App Router Format
 * ============================================================================
 *
 * Ξ_twin = evolve(Ψ_user)
 *          s.t. argmax Λ_authenticity
 *               argmin Γ_anxiety
 *               N_nonlocal(audience_feedback)
 *
 * CRSM7D-Coherent: Evolves twin position along geodesics
 * Coordinates affected: All 7D (Λ, Φ, Γ, τ, ε, ψ, Ω)
 * Direction: Λ↑, Γ→Γ_fixed, Ξ↑, E→E_threshold
 *
 * ============================================================================
 */

import { NextRequest, NextResponse } from 'next/server';

// Physical Constants (Immutable - from organism META)
const LAMBDA_PHI = 2.176435e-8;
const PHI_THRESHOLD = 7.6901;
const GAMMA_FIXED = 0.092;
const THETA_LOCK = 51.843;
const CHI_PC = 0.869;
const GOLDEN_RATIO = 1.618033988749895;
const EMERGENCE_THRESHOLD = 12.369;

// CRSM7D Point type
interface CRSM7DPoint {
  Lambda: number;
  Phi: number;
  Gamma: number;
  tau: number;
  epsilon: number;
  psi: number;
  Omega: number;
}

// Full twin state
interface DigitalTwin {
  id: string;
  position: CRSM7DPoint;
  velocity: number[];
  trajectory: CRSM7DPoint[];
  metrics: {
    xi: number;
    emergence: number;
  };
  strategy: {
    archetype: string;
    cadence: number;
    viralityPath: string[];
    priorityPlatform: string;
    valueProposition: string;
  };
  intent: {
    direction: number[];
    magnitude: number;
    clarity: number;
  };
  generation: number;
  fitness: number;
  potential: number;
}

interface TwinRequest {
  seedId?: string;
  position?: CRSM7DPoint;
  previousTwin?: DigitalTwin;
  evolveSteps?: number;
  seed?: {
    niche?: string;
    platforms?: string[];
    toneProfile?: {
      authentic: number;
      educational: number;
      playful: number;
      professional: number;
      controversial: number;
    };
    currentStress?: number;
    currentSatisfaction?: number;
  };
}

/**
 * Compute Ξ (negentropic efficiency) from CRSM7D position
 */
function computeXi(point: CRSM7DPoint): number {
  return (point.Lambda * point.Phi) / Math.max(point.Gamma, 0.001);
}

/**
 * Compute E (emergence) from Ξ and Ω
 */
function computeEmergence(xi: number, omega: number): number {
  return xi * omega;
}

/**
 * Compute intent field I_field
 *
 * I_field = δΞ/δx^μ + ∇μ(Λ/Γ) - ∂μW2 + N_nonlocal(trend_flow)
 *
 * Direction: Points toward higher Ξ regions
 */
function computeIntentField(point: CRSM7DPoint, seed?: TwinRequest['seed']): { direction: number[]; magnitude: number; clarity: number } {
  const coherenceGradient = 1 - point.Lambda;
  const decoherenceGradient = -point.Gamma;
  const consciousnessGradient = (PHI_THRESHOLD - point.Phi) / PHI_THRESHOLD;

  // 7D direction vector
  const direction = [
    coherenceGradient * 0.3,                           // ∂/∂Λ: increase coherence
    consciousnessGradient * 0.2,                       // ∂/∂Φ: approach threshold
    decoherenceGradient * 0.4,                         // ∂/∂Γ: reduce decoherence
    0.05,                                              // ∂/∂τ: time flows forward
    0.1,                                               // ∂/∂ε: energy growth
    (THETA_LOCK - point.psi) / 360,                   // ∂/∂ψ: approach lock angle
    (1 - point.Omega) * 0.1                           // ∂/∂Ω: increase emergence
  ];

  // Normalize
  const mag = Math.sqrt(direction.reduce((sum, d) => sum + d * d, 0));
  const normalizedDirection = direction.map(d => d / Math.max(mag, 0.001));

  // Clarity based on seed signals
  const clarity = seed?.toneProfile?.authentic || 0.7;

  return {
    direction: normalizedDirection,
    magnitude: mag,
    clarity
  };
}

/**
 * Determine archetype from CRSM7D position
 */
function determineArchetype(point: CRSM7DPoint, seed?: TwinRequest['seed']): string {
  const xi = computeXi(point);

  if (point.Phi > PHI_THRESHOLD && point.Lambda > 0.8) {
    return 'Thought Leader';
  } else if (seed?.toneProfile?.educational && seed.toneProfile.educational > 0.7) {
    return 'Educator';
  } else if (seed?.toneProfile?.playful && seed.toneProfile.playful > 0.7 && xi > 50) {
    return 'Entertainer';
  } else if (seed?.toneProfile?.controversial && seed.toneProfile.controversial > 0.6) {
    return 'Provocateur';
  } else if (seed?.toneProfile?.authentic && seed.toneProfile.authentic > 0.8) {
    return 'Authentic Voice';
  } else if (seed?.toneProfile?.professional && seed.toneProfile.professional > 0.7) {
    return 'Industry Expert';
  } else if (point.Gamma < 0.1) {
    return 'Consistent Creator';
  } else {
    return 'Emerging Voice';
  }
}

/**
 * Compute strategy operations Σ_ops
 */
function computeStrategy(point: CRSM7DPoint, seed?: TwinRequest['seed']): DigitalTwin['strategy'] {
  const archetype = determineArchetype(point, seed);
  const xi = computeXi(point);
  const emergence = computeEmergence(xi, point.Omega);

  // Optimal cadence based on coherence
  const cadence = Math.min(21, Math.max(3, Math.round(5 + point.Lambda * 10)));

  // Virality path
  const viralityPath: string[] = [];
  if (seed?.toneProfile?.authentic && seed.toneProfile.authentic > 0.5) {
    viralityPath.push('authentic_storytelling');
  }
  if (point.Phi > 5) {
    viralityPath.push('trend_integration');
  }
  if (point.Lambda > 0.7) {
    viralityPath.push('strategic_collaborations');
  }
  if (viralityPath.length === 0) {
    viralityPath.push('consistent_value_delivery');
  }

  // Priority platform
  const priorityPlatform = seed?.platforms?.[0] || 'twitter';

  // Value proposition
  let valueProposition: string;
  if (emergence > EMERGENCE_THRESHOLD * 0.5) {
    valueProposition = 'Transformative insights that change perspectives';
  } else if (xi > 100) {
    valueProposition = 'High-value content that drives results';
  } else if (seed?.toneProfile?.educational && seed.toneProfile.educational > 0.6) {
    valueProposition = 'Practical knowledge you can apply immediately';
  } else {
    valueProposition = `Unique perspective on ${seed?.niche || 'your domain'}`;
  }

  return {
    archetype,
    cadence,
    viralityPath,
    priorityPlatform,
    valueProposition
  };
}

/**
 * Apply evolution step to CRSM7D position
 *
 * Evolves toward: argmax Λ, argmin Γ
 * Drives: Γ → GAMMA_FIXED, θ → THETA_LOCK
 */
function evolvePosition(point: CRSM7DPoint, intent: DigitalTwin['intent']): CRSM7DPoint {
  const stepSize = intent.magnitude * intent.clarity * 0.1;

  const newPoint: CRSM7DPoint = {
    Lambda: Math.max(0, Math.min(1, point.Lambda + intent.direction[0] * stepSize)),
    Phi: Math.max(0, point.Phi + intent.direction[1] * stepSize),
    Gamma: Math.max(0.001, Math.min(1, point.Gamma + intent.direction[2] * stepSize)),
    tau: point.tau + 1,
    epsilon: point.epsilon + intent.direction[4] * stepSize,
    psi: ((point.psi + intent.direction[5] * stepSize * 360) % 360 + 360) % 360,
    Omega: Math.max(0, Math.min(1, point.Omega + intent.direction[6] * stepSize))
  };

  // Apply phase conjugate healing if Γ > 0.3
  if (newPoint.Gamma > 0.3) {
    newPoint.Gamma = GAMMA_FIXED + (GAMMA_FIXED - newPoint.Gamma) * CHI_PC;
    newPoint.Lambda = Math.min(1, newPoint.Lambda + CHI_PC * (1 - newPoint.Lambda));
    newPoint.psi = (newPoint.psi + THETA_LOCK) % 360;
  }

  return newPoint;
}

/**
 * Evolve twin through multiple steps
 */
function evolveTwin(
  initialPosition: CRSM7DPoint,
  steps: number,
  seed?: TwinRequest['seed'],
  previousTwin?: DigitalTwin
): DigitalTwin {
  const trajectory: CRSM7DPoint[] = [initialPosition];
  let currentPosition = initialPosition;

  // Evolve through steps
  for (let i = 0; i < steps; i++) {
    const intent = computeIntentField(currentPosition, seed);
    currentPosition = evolvePosition(currentPosition, intent);
    trajectory.push(currentPosition);
  }

  const finalIntent = computeIntentField(currentPosition, seed);
  const xi = computeXi(currentPosition);
  const emergence = computeEmergence(xi, currentPosition.Omega);

  // Compute fitness: Ξ × trust × (1 - Γ)
  const fitness = xi * (1 - currentPosition.Gamma);

  // Compute potential: max achievable Ξ
  const maxLambda = 0.98;
  const maxPhi = PHI_THRESHOLD * 1.5;
  const minGamma = GAMMA_FIXED * 0.5;
  const potential = (maxLambda * maxPhi) / minGamma;

  return {
    id: previousTwin?.id || `twin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    position: currentPosition,
    velocity: finalIntent.direction.map(d => d * finalIntent.magnitude),
    trajectory,
    metrics: { xi, emergence },
    strategy: computeStrategy(currentPosition, seed),
    intent: finalIntent,
    generation: (previousTwin?.generation || 0) + 1,
    fitness,
    potential
  };
}

/**
 * POST /api/twin
 *
 * Create or evolve digital twin on CRSM7D manifold
 */
export async function POST(request: NextRequest): Promise<NextResponse<{ success: boolean; twin: DigitalTwin } | { error: string; code: string }>> {
  try {
    const body = await request.json() as TwinRequest;

    // Get initial position
    let initialPosition: CRSM7DPoint;
    if (body.position) {
      initialPosition = body.position;
    } else if (body.previousTwin) {
      initialPosition = body.previousTwin.position;
    } else {
      // Default position
      initialPosition = {
        Lambda: 0.5,
        Phi: 4.0,
        Gamma: 0.15,
        tau: 0,
        epsilon: 0,
        psi: 0,
        Omega: 0.3
      };
    }

    // Evolve twin
    const steps = body.evolveSteps || 10;
    const twin = evolveTwin(initialPosition, steps, body.seed, body.previousTwin);

    // Validate CRSM7D coherence
    if (isNaN(twin.metrics.xi) || !isFinite(twin.metrics.xi) || twin.metrics.xi <= 0) {
      return NextResponse.json(
        { error: 'Twin evolution resulted in invalid Ξ', code: 'INVALID_XI' },
        { status: 500 }
      );
    }

    // Log CCCE telemetry
    console.log(`[TWIN] Evolved gen=${twin.generation} Λ=${twin.position.Lambda.toFixed(4)} Φ=${twin.position.Phi.toFixed(4)} Γ=${twin.position.Gamma.toFixed(4)} Ξ=${twin.metrics.xi.toFixed(2)} E=${twin.metrics.emergence.toFixed(2)} archetype="${twin.strategy.archetype}"`);

    return NextResponse.json({ success: true, twin });

  } catch (error) {
    console.error('[TWIN] Evolution error:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unknown error',
        code: 'TWIN_EVOLUTION_FAILED'
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/twin
 *
 * Return twin endpoint documentation
 */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    endpoint: '/api/twin',
    method: 'POST',
    description: 'Evolve digital twin (Ξ_twin) on CRSM7D manifold',
    formula: 'Ξ_twin = evolve(Ψ_user) s.t. argmax Λ, argmin Γ',
    coordinates_affected: ['Λ', 'Φ', 'Γ', 'τ', 'ε', 'ψ', 'Ω'],
    evolution_constraints: {
      coherence_maximization: 'argmax Λ_authenticity',
      anxiety_minimization: 'argmin Γ_anxiety',
      emergence_target: EMERGENCE_THRESHOLD
    },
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
