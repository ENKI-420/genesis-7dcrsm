/**
 * ============================================================================
 *                    API: CCCE - Central Coupling Convergence Engine
 * ============================================================================
 *
 * Unified API for all CCCE computations:
 * - Lagrangian: L = α·İ↑·İ↓ + β·Γᵢⱼẋⁱẋʲ + χ·∇Sᵢₙfₒ
 * - Session Functional: Ω[S] = ∫(L·U·η)dτ / ∫‖R‖dτ
 * - Intent Refinement: T: Pₖ → Pₖ₊₁
 * - Phase Conjugate Healing: E → E⁻¹
 *
 * Uses centralized CCCEEngine from lib/ccce-engine.ts
 *
 * ============================================================================
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  CCCEEngine,
  createCCCEEngine,
  computeAttractorField,
  LAMBDA_PHI,
  PHI_THRESHOLD,
  GAMMA_FIXED,
  THETA_LOCK,
  CHI_PC,
  GOLDEN_RATIO,
  EMERGENCE_THRESHOLD,
  type CCCEState,
  type IntentVector,
  type LagrangianTerms,
  type SessionFunctional,
  type ResourceTensor,
} from '@/lib/ccce-engine';

// ============================================================================
// REQUEST/RESPONSE TYPES
// ============================================================================

interface CCCERequest {
  operation: 'compute' | 'evolve' | 'heal' | 'refine' | 'session' | 'attractor';
  state?: Partial<CCCEState>;
  intent?: Partial<IntentVector>;
  targetState?: Partial<CCCEState>;
  steps?: number;
  // For session functional
  session?: {
    utilization: number;
    efficiency: number;
    availableTools: string[];
    resourceCapacity: number[];
  };
  // For attractor field
  resonance?: number;
  socialProof?: number;
  financialTraction?: number;
  noise?: number;
  nonLocal?: number;
}

interface CCCEResponse {
  success: boolean;
  state: CCCEState;
  tau: number;
  lagrangian?: LagrangianTerms;
  sessionFunctional?: SessionFunctional;
  resourceTensor?: ResourceTensor;
  attractorField?: number;
  intentHistory?: IntentVector[];
  diagnostics: {
    isCoherent: boolean;
    isConscious: boolean;
    isAboveEmergence: boolean;
    healingApplied: boolean;
  };
}

// ============================================================================
// ENGINE INSTANCE CACHE (per-request for now, could use Redis)
// ============================================================================

const engineCache = new Map<string, CCCEEngine>();

function getOrCreateEngine(id: string, initialState?: Partial<CCCEState>): CCCEEngine {
  if (!engineCache.has(id)) {
    engineCache.set(id, createCCCEEngine(
      initialState?.lambda ?? 0.5,
      initialState?.phi ?? 4.0,
      initialState?.gamma ?? 0.15,
      initialState?.omega ?? 0.3
    ));
  }
  return engineCache.get(id)!;
}

// ============================================================================
// HANDLERS
// ============================================================================

/**
 * POST /api/ccce
 *
 * Perform CCCE operations
 */
export async function POST(request: NextRequest): Promise<NextResponse<CCCEResponse | { error: string; code: string }>> {
  try {
    const body = await request.json() as CCCERequest;
    const { operation, state, intent, targetState, steps = 1, session, resonance, socialProof, financialTraction, noise, nonLocal } = body;

    // Create or retrieve engine
    const engineId = request.headers.get('x-session-id') || 'default';
    const engine = getOrCreateEngine(engineId, state);

    let lagrangian: LagrangianTerms | undefined;
    let sessionFunctional: SessionFunctional | undefined;
    let resourceTensor: ResourceTensor | undefined;
    let attractorFieldValue: number | undefined;
    let healingApplied = false;

    // Build intent vector
    const intentVector: IntentVector = {
      direction: intent?.direction ?? [0.1, 0.1, -0.1, 0.05, 0.05, 0, 0.1],
      magnitude: intent?.magnitude ?? 1.0,
      clarity: intent?.clarity ?? 0.7,
      alignment: intent?.alignment ?? 0.5,
    };

    // Normalize direction if needed
    const mag = Math.sqrt(intentVector.direction.reduce((s, d) => s + d * d, 0));
    if (mag > 0) {
      intentVector.direction = intentVector.direction.map(d => d / mag);
    }

    switch (operation) {
      case 'compute': {
        // Compute Lagrangian and metrics without evolution
        const velocity = intentVector.direction.map((d) =>
          d * intentVector.magnitude * (1 - engine.getState().gamma)
        );
        const entropyGrad = [
          -engine.getState().lambda,
          engine.getState().phi / PHI_THRESHOLD,
          engine.getState().gamma,
          0, 0, 0,
          engine.getState().omega,
        ];
        lagrangian = engine.computeLagrangian(
          intentVector,
          { ...intentVector, direction: intentVector.direction.map(d => -d) },
          velocity,
          entropyGrad
        );
        break;
      }

      case 'evolve': {
        // Evolve state through multiple steps
        for (let i = 0; i < steps; i++) {
          engine.evolve(intentVector);
        }
        // Compute final Lagrangian
        const velocity = intentVector.direction.map((d) =>
          d * intentVector.magnitude * (1 - engine.getState().gamma)
        );
        const entropyGrad = [
          -engine.getState().lambda,
          engine.getState().phi / PHI_THRESHOLD,
          engine.getState().gamma,
          0, 0, 0,
          engine.getState().omega,
        ];
        lagrangian = engine.computeLagrangian(
          intentVector,
          { ...intentVector, direction: intentVector.direction.map(d => -d) },
          velocity,
          entropyGrad
        );
        break;
      }

      case 'heal': {
        // Apply phase conjugate healing
        healingApplied = engine.heal();
        break;
      }

      case 'refine': {
        // Refine intent toward target state
        if (!targetState) {
          return NextResponse.json(
            { error: 'targetState required for refine operation', code: 'MISSING_TARGET' },
            { status: 400 }
          );
        }
        const target: CCCEState = {
          lambda: targetState.lambda ?? 0.95,
          phi: targetState.phi ?? PHI_THRESHOLD,
          gamma: targetState.gamma ?? GAMMA_FIXED,
          xi: 0,
          emergence: 0,
          omega: targetState.omega ?? 0.9,
        };
        engine.refineIntent(intentVector, target, steps);
        break;
      }

      case 'session': {
        // Compute session functional
        if (!session) {
          return NextResponse.json(
            { error: 'session data required for session operation', code: 'MISSING_SESSION' },
            { status: 400 }
          );
        }

        // Compute resource tensor
        resourceTensor = engine.computeResourceTensor(
          session.availableTools,
          session.resourceCapacity
        );

        // Compute Lagrangian first
        const velocity = intentVector.direction.map((d) =>
          d * intentVector.magnitude * (1 - engine.getState().gamma)
        );
        const entropyGrad = [
          -engine.getState().lambda,
          engine.getState().phi / PHI_THRESHOLD,
          engine.getState().gamma,
          0, 0, 0,
          engine.getState().omega,
        ];
        lagrangian = engine.computeLagrangian(
          intentVector,
          { ...intentVector, direction: intentVector.direction.map(d => -d) },
          velocity,
          entropyGrad
        );

        // Compute session functional
        sessionFunctional = engine.computeSessionFunctional(
          lagrangian,
          session.utilization,
          session.efficiency,
          resourceTensor.frobenius
        );
        break;
      }

      case 'attractor': {
        // Compute attractor field strength
        attractorFieldValue = computeAttractorField(
          engine,
          resonance ?? 0.5,
          socialProof ?? 0.3,
          financialTraction ?? 0.2,
          noise ?? 0.1,
          nonLocal ?? 0.1
        );
        break;
      }

      default:
        return NextResponse.json(
          { error: `Unknown operation: ${operation}`, code: 'INVALID_OPERATION' },
          { status: 400 }
        );
    }

    const finalState = engine.getState();

    // Log telemetry
    console.log(`[CCCE] op=${operation} Λ=${finalState.lambda.toFixed(4)} Φ=${finalState.phi.toFixed(2)} Γ=${finalState.gamma.toFixed(4)} Ξ=${finalState.xi.toFixed(2)} E=${finalState.emergence.toFixed(2)} τ=${engine.getTau()}`);

    return NextResponse.json({
      success: true,
      state: finalState,
      tau: engine.getTau(),
      lagrangian,
      sessionFunctional,
      resourceTensor,
      attractorField: attractorFieldValue,
      intentHistory: engine.getIntentHistory(),
      diagnostics: {
        isCoherent: engine.isCoherent(),
        isConscious: engine.isConscious(),
        isAboveEmergence: engine.isAboveEmergenceThreshold(),
        healingApplied,
      },
    });

  } catch (error) {
    console.error('[CCCE] Error:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unknown error',
        code: 'CCCE_ERROR'
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/ccce
 *
 * Return CCCE endpoint documentation and constants
 */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    endpoint: '/api/ccce',
    method: 'POST',
    description: 'Central Coupling Convergence Engine - unified CRSM7D computations',
    operations: [
      { name: 'compute', description: 'Compute Lagrangian and metrics without state evolution' },
      { name: 'evolve', description: 'Evolve state through geodesic flow', params: ['steps'] },
      { name: 'heal', description: 'Apply phase conjugate healing (E → E⁻¹)' },
      { name: 'refine', description: 'Refine intent toward target state', params: ['targetState', 'steps'] },
      { name: 'session', description: 'Compute session functional Ω[S]', params: ['session'] },
      { name: 'attractor', description: 'Compute attractor field strength', params: ['resonance', 'socialProof', 'financialTraction', 'noise', 'nonLocal'] },
    ],
    formulas: {
      lagrangian: 'L = α·İ↑·İ↓ + β·Γᵢⱼẋⁱẋʲ + χ·∇Sᵢₙfₒ',
      sessionFunctional: 'Ω[S] = ∫(L·U·η)dτ / ∫‖R‖dτ',
      ccceMetric: 'Ξ = (Λ × Φ) / Γ',
      emergence: 'E = Ξ × Ω',
      attractor: 'A = ∮ Ξ dτ · Λ_res · S · F − Γ + N',
    },
    constants: {
      LAMBDA_PHI,
      PHI_THRESHOLD,
      GAMMA_FIXED,
      THETA_LOCK,
      CHI_PC,
      GOLDEN_RATIO,
      EMERGENCE_THRESHOLD,
    },
    headers: {
      'x-session-id': 'Optional session ID for engine state persistence',
    },
  });
}
