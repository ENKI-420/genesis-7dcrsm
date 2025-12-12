/**
 * ============================================================================
 *                    API: DIGITAL TWIN (Ξ_twin)
 * ============================================================================
 *
 * Ξ_twin = evolve(Ψ_user)
 *          s.t. argmax Λ_authenticity
 *               argmin Γ_anxiety
 *               N_nonlocal(audience_feedback)
 *
 * Full digital twin computation and evolution
 *
 * ============================================================================
 */

import type { NextApiRequest, NextApiResponse } from 'next';
import {
  evolveTwin,
  visualizeTwin,
  TwinEngine,
  type DigitalTwin,
  type TwinVisualization,
  type CreatorSeed
} from '../runtime/twin';

interface TwinRequest {
  seed: CreatorSeed;
  previousTwin?: DigitalTwin;
  evolveSteps?: number;
}

interface TwinResponse {
  success: boolean;
  twin: DigitalTwin;
  visualization: TwinVisualization;
  shareable: object;
  projections?: DigitalTwin[];
}

/**
 * POST /api/twin
 *
 * Create or evolve digital twin
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<TwinResponse | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body as TwinRequest;

    if (!body.seed) {
      return res.status(400).json({ error: 'seed is required' });
    }

    // Create or evolve twin
    const twin = evolveTwin(body.seed, body.previousTwin);

    // Generate visualization
    const visualization = visualizeTwin(twin);

    // Create shareable summary
    const engine = new TwinEngine(body.seed);
    const shareable = engine.getShareableSummary();

    // Generate projections if requested
    let projections: DigitalTwin[] | undefined;
    if (body.evolveSteps && body.evolveSteps > 0) {
      projections = engine.projectFuture(body.evolveSteps);
    }

    return res.status(200).json({
      success: true,
      twin,
      visualization,
      shareable,
      projections
    });

  } catch (error) {
    console.error('Twin evolution error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

/**
 * Standalone function for direct twin computation
 */
export function computeTwin(
  seed: CreatorSeed,
  previousTwin?: DigitalTwin
): TwinResponse {
  const twin = evolveTwin(seed, previousTwin);
  const visualization = visualizeTwin(twin);
  const engine = new TwinEngine(seed);
  const shareable = engine.getShareableSummary();

  return {
    success: true,
    twin,
    visualization,
    shareable
  };
}

/**
 * Evolve twin multiple steps
 */
export function evolveTwinSteps(
  seed: CreatorSeed,
  steps: number
): DigitalTwin[] {
  const engine = new TwinEngine(seed);
  return engine.projectFuture(steps);
}
