/**
 * ============================================================================
 *                    API: FINANCE (Π_fin)
 * ============================================================================
 *
 * Π_fin = d/dτ (revenue_field + sponsor_curvature + market_valence)
 *
 * τ∞ = Σ referrals(n) · market_velocity(n) · N_nonlocal(audience_wave(n))
 *
 * Financial infinity loop and revenue field computation
 *
 * ============================================================================
 */

import type { NextApiRequest, NextApiResponse } from 'next';
import {
  computeFinancialField,
  computeStreamRevenue,
  computeSponsorCurvature,
  computeInfinityLoop,
  computeInfinityLoopValue,
  InfinityEngine,
  RevenueStream,
  type FinancialState,
  type SponsorCurvature,
  type ReferralNode
} from '../runtime/infinity';
import { createPoint, type ManifoldPoint } from '../runtime/crsm7';
import { initializeResonance, computeNonLocal, Platform, type ResonanceField, type PropagationState } from '../runtime/nonlocal';

interface FinanceRequest {
  position: number[];
  resonance?: ResonanceField;
  audienceSize: number;
  niche?: string;
  previousRevenue?: number;
  platforms?: string[];
}

interface FinanceResponse {
  success: boolean;
  financial: FinancialState;
  summary: {
    totalRevenue: number;
    revenueVelocity: number;
    projectedGrowth: number;
    stabilityIndex: number;
    freedomIndex: number;
    projectedAnnual: number;
  };
  streams: Array<{ stream: string; revenue: number }>;
  infinityLoop: {
    totalTiers: number;
    totalReferrals: number;
    totalValue: number;
  };
  sponsorField: SponsorCurvature;
  projections?: number[];
}

/**
 * POST /api/finance
 *
 * Compute financial field and projections
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FinanceResponse | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body as FinanceRequest;

    if (!body.position || !body.audienceSize) {
      return res.status(400).json({ error: 'position and audienceSize are required' });
    }

    const point = createPoint(body.position);
    const platforms = (body.platforms || ['twitter', 'instagram'])
      .filter(p => Object.values(Platform).includes(p as Platform))
      .map(p => p as Platform);

    // Initialize resonance if not provided
    const resonance = body.resonance || initializeResonance(body.audienceSize, 2.0, 365);

    // Compute propagation
    const propagation = computeNonLocal(point, resonance, platforms, [], 0);

    // Compute financial state
    const financial = computeFinancialField(
      point,
      resonance,
      propagation,
      body.audienceSize,
      body.niche || 'default',
      body.previousRevenue || 0
    );

    // Create engine for projections
    const engine = new InfinityEngine(
      point,
      resonance,
      propagation,
      body.audienceSize,
      body.niche || 'default'
    );

    // Get top streams
    const streams = engine.getTopStreams(5).map(({ stream, revenue }) => ({
      stream: stream.toString(),
      revenue
    }));

    // Get infinity loop summary
    const loopSummary = engine.getInfinityLoopSummary();

    // Project 12 months
    const projections = engine.projectRevenue(12);

    return res.status(200).json({
      success: true,
      financial,
      summary: {
        totalRevenue: financial.totalRevenue,
        revenueVelocity: financial.revenueVelocity,
        projectedGrowth: financial.projectedGrowth,
        stabilityIndex: financial.stabilityIndex,
        freedomIndex: financial.freedomIndex,
        projectedAnnual: financial.totalRevenue * 12
      },
      streams,
      infinityLoop: {
        totalTiers: loopSummary.totalTiers,
        totalReferrals: loopSummary.totalReferrals,
        totalValue: loopSummary.totalValue
      },
      sponsorField: financial.sponsorCurvature,
      projections
    });

  } catch (error) {
    console.error('Finance computation error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

/**
 * Standalone financial field computation
 */
export function computeFinance(
  position: ManifoldPoint,
  resonance: ResonanceField,
  propagation: PropagationState,
  audienceSize: number,
  niche: string = 'default'
): FinancialState {
  return computeFinancialField(position, resonance, propagation, audienceSize, niche);
}

/**
 * Create infinity engine for ongoing tracking
 */
export function createFinanceEngine(
  position: ManifoldPoint,
  resonance: ResonanceField,
  propagation: PropagationState,
  audienceSize: number,
  niche: string = 'default'
): InfinityEngine {
  return new InfinityEngine(position, resonance, propagation, audienceSize, niche);
}

/**
 * Calculate freedom target months
 */
export function calculateFreedomTimeline(
  engine: InfinityEngine,
  targetMonthlyRevenue: number
): number {
  return engine.monthsToFreedom(targetMonthlyRevenue);
}
