/**
 * ============================================================================
 *                    API: IDENTITY (Ψ_user)
 * ============================================================================
 *
 * Ψ_user = ∮ signals(email, socials) dτ
 *          + N_nonlocal(social_memory)
 *          - Γ_noise
 *
 * Bootstrap user identity from signals
 *
 * ============================================================================
 */

import type { NextApiRequest, NextApiResponse } from 'next';
import { bootstrapPsi } from '../runtime/twin';
import { Platform } from '../runtime/nonlocal';
import type { CreatorSeed } from '../runtime/twin';
import type { ManifoldPoint } from '../runtime/crsm7';

interface IdentityRequest {
  handle: string;
  email: string;
  niche: string;
  platforms: string[];
  followers: Record<string, number>;
  engagementRates: Record<string, number>;
  accountAges?: Record<string, number>;
  toneProfile?: {
    authentic: number;
    professional: number;
    playful: number;
    controversial: number;
    educational: number;
  };
  currentRevenue?: number;
  currentStress?: number;
  currentSatisfaction?: number;
}

interface IdentityResponse {
  success: boolean;
  userId: string;
  psi: ManifoldPoint;
  seed: CreatorSeed;
  metrics: {
    lambda: number;
    phi: number;
    gamma: number;
    xi: number;
    emergence: number;
  };
}

/**
 * Create creator seed from request
 */
function createSeedFromRequest(req: IdentityRequest): CreatorSeed {
  const platforms = req.platforms
    .filter(p => Object.values(Platform).includes(p as Platform))
    .map(p => p as Platform);

  // Build followers record
  const followers: Record<Platform, number> = {} as Record<Platform, number>;
  const engagementRates: Record<Platform, number> = {} as Record<Platform, number>;
  const accountAges: Record<Platform, number> = {} as Record<Platform, number>;

  for (const platform of platforms) {
    followers[platform] = req.followers[platform] || 0;
    engagementRates[platform] = req.engagementRates[platform] || 2.0;
    accountAges[platform] = req.accountAges?.[platform] || 365;
  }

  return {
    id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    handle: req.handle,
    name: req.handle.replace('@', ''),
    email: req.email,
    platforms,
    followers,
    engagementRates,
    accountAges,
    niche: req.niche || 'default',
    contentTypes: ['posts', 'stories'],
    postingFrequency: 7,
    avgContentLength: 280,
    toneProfile: req.toneProfile || {
      authentic: 0.7,
      professional: 0.5,
      playful: 0.5,
      controversial: 0.2,
      educational: 0.5
    },
    currentRevenue: req.currentRevenue || 0,
    currentStress: req.currentStress || 0.3,
    currentSatisfaction: req.currentSatisfaction || 0.6
  };
}

/**
 * POST /api/identity
 *
 * Bootstrap Ψ_user from identity signals
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<IdentityResponse | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body as IdentityRequest;

    // Validate required fields
    if (!body.handle || !body.email) {
      return res.status(400).json({ error: 'handle and email are required' });
    }

    // Create seed from request
    const seed = createSeedFromRequest(body);

    // Bootstrap Ψ_user
    const psi = bootstrapPsi(seed);

    // Return response
    return res.status(200).json({
      success: true,
      userId: seed.id,
      psi,
      seed,
      metrics: {
        lambda: psi.coherence,
        phi: psi.consciousness,
        gamma: psi.decoherence,
        xi: psi.xi,
        emergence: psi.emergence
      }
    });

  } catch (error) {
    console.error('Identity bootstrap error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

/**
 * Standalone function for direct use
 */
export function bootstrapIdentity(request: IdentityRequest): IdentityResponse {
  const seed = createSeedFromRequest(request);
  const psi = bootstrapPsi(seed);

  return {
    success: true,
    userId: seed.id,
    psi,
    seed,
    metrics: {
      lambda: psi.coherence,
      phi: psi.consciousness,
      gamma: psi.decoherence,
      xi: psi.xi,
      emergence: psi.emergence
    }
  };
}
