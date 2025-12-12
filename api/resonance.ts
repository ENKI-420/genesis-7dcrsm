/**
 * ============================================================================
 *                    API: RESONANCE (ρ_resonance)
 * ============================================================================
 *
 * ρ_resonance = Σ affinities · trust · velocity
 *               + N_nonlocal(audience_feedback)
 *
 * Compute and evolve resonance field between creator and audience
 *
 * ============================================================================
 */

import type { NextApiRequest, NextApiResponse } from 'next';
import {
  initializeResonance,
  evolveResonance,
  computeNonLocal,
  NonLocalEngine,
  type ResonanceField,
  type PropagationState,
  type TrendSignal,
  Platform
} from '../runtime/nonlocal';
import { createPoint, type ManifoldPoint } from '../runtime/crsm7';

interface ResonanceRequest {
  // For initialization
  followerCount?: number;
  engagementRate?: number;
  accountAge?: number;

  // For evolution
  currentResonance?: ResonanceField;
  engagementDelta?: number;
  trustDelta?: number;
  dt?: number;

  // For full propagation
  position?: number[];
  platforms?: string[];
  trends?: TrendSignal[];
}

interface ResonanceResponse {
  success: boolean;
  resonance: ResonanceField;
  propagation?: PropagationState;
  metrics: {
    affinity: number;
    trust: number;
    velocity: number;
    entanglement: number;
    platformCoupling: number;
    totalReach?: number;
  };
}

/**
 * POST /api/resonance
 *
 * Initialize or evolve resonance field
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResonanceResponse | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body as ResonanceRequest;

    let resonance: ResonanceField;
    let propagation: PropagationState | undefined;

    // Initialize or evolve
    if (body.currentResonance) {
      // Evolve existing resonance
      resonance = evolveResonance(
        body.currentResonance,
        body.engagementDelta || 0,
        body.trustDelta || 0,
        body.dt || 1
      );
    } else {
      // Initialize new resonance
      resonance = initializeResonance(
        body.followerCount || 1000,
        body.engagementRate || 2.0,
        body.accountAge || 365
      );
    }

    // Compute full propagation if position provided
    if (body.position) {
      const point = createPoint(body.position);
      const platforms = (body.platforms || ['twitter', 'instagram'])
        .filter(p => Object.values(Platform).includes(p as Platform))
        .map(p => p as Platform);

      propagation = computeNonLocal(
        point,
        resonance,
        platforms,
        body.trends || [],
        0
      );
    }

    return res.status(200).json({
      success: true,
      resonance,
      propagation,
      metrics: {
        affinity: resonance.affinity,
        trust: resonance.trust,
        velocity: resonance.velocity,
        entanglement: resonance.entanglement,
        platformCoupling: resonance.platformCoupling,
        totalReach: propagation?.totalReach
      }
    });

  } catch (error) {
    console.error('Resonance computation error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

/**
 * Standalone resonance initialization
 */
export function initResonance(
  followerCount: number,
  engagementRate: number,
  accountAge: number
): ResonanceField {
  return initializeResonance(followerCount, engagementRate, accountAge);
}

/**
 * Compute full propagation state
 */
export function computePropagation(
  position: ManifoldPoint,
  resonance: ResonanceField,
  platforms: Platform[],
  trends: TrendSignal[] = []
): PropagationState {
  return computeNonLocal(position, resonance, platforms, trends, 0);
}

/**
 * Create non-local engine for ongoing propagation tracking
 */
export function createNonLocalEngine(
  position: ManifoldPoint,
  resonance: ResonanceField,
  platforms: Platform[]
): NonLocalEngine {
  return new NonLocalEngine(position, resonance, platforms);
}
