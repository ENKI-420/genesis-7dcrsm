'use client';

/**
 * ============================================================================
 *                    CREATOR DASHBOARD - TWIN VIEW
 * ============================================================================
 *
 * The heart of the platform. Creators see:
 * - Their Ξ digital twin visualization (powered by real CCCE engine)
 * - Real-time metrics via SSE stream (Λ, Φ, Γ, Ξ, E)
 * - Resonance topology
 * - Strategy operations
 * - Financial projections
 *
 * Now uses: useCCCEStream for real-time updates from /api/ccce/stream
 *
 * ============================================================================
 */

import { useState, useEffect, useCallback, Suspense, useMemo } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useCCCEStream, useCCCECompute } from '@/hooks/useCCCEStream';
import { Navigation } from '@/components/ui/Navigation';

// Dynamically import Three.js components (client-only)
const TwinVisualization = dynamic(() => import('@/components/TwinVisualization'), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center text-gray-500">Loading visualization...</div>
});

// Types
interface Metrics {
  lambda: number;
  phi: number;
  gamma: number;
  xi: number;
  emergence: number;
  tau: number;
}

interface ResonanceNode {
  platform: string;
  reach: number;
  velocity: number;
  entanglement: number;
}

interface FinancialProjection {
  month: number;
  revenue: number;
  growth: number;
}

interface Strategy {
  archetype: string;
  viralityPath: string[];
  cadence: number;
  priorityPlatform: string;
  valueProposition: string;
}

// Generate strategy from CCCE state
function deriveStrategy(lambda: number, phi: number, xi: number): Strategy {
  let archetype = 'Emerging Voice';
  if (lambda > 0.85 && phi > 7.5) {
    archetype = 'Thought Leader';
  } else if (phi > 7) {
    archetype = 'Educator';
  } else if (lambda > 0.8) {
    archetype = 'Authentic Voice';
  } else if (xi > 80) {
    archetype = 'Consistent Creator';
  }

  return {
    archetype,
    viralityPath: ['authentic_storytelling', 'trend_integration', 'strategic_collaborations'],
    cadence: Math.round(5 + lambda * 10),
    priorityPlatform: 'Twitter',
    valueProposition: xi > 100
      ? 'Transformative insights that change perspectives'
      : 'Practical knowledge you can apply immediately'
  };
}

// Generate resonance from CCCE state
function deriveResonance(lambda: number, phi: number): ResonanceNode[] {
  return [
    { platform: 'Twitter', reach: lambda * 0.9, velocity: 0.8, entanglement: phi / 10 },
    { platform: 'Instagram', reach: lambda * 0.7, velocity: 0.6, entanglement: phi / 12 },
    { platform: 'TikTok', reach: lambda * 0.6, velocity: 0.9, entanglement: phi / 15 },
    { platform: 'YouTube', reach: lambda * 0.5, velocity: 0.4, entanglement: phi / 8 },
    { platform: 'LinkedIn', reach: lambda * 0.4, velocity: 0.5, entanglement: phi / 14 },
  ];
}

// Generate financial projections from CCCE state
function deriveFinancial(xi: number, emergence: number): FinancialProjection[] {
  const baseRevenue = 500 + xi * 10;
  const growthRate = 1 + (emergence / 100);

  return Array.from({ length: 12 }, (_, i) => ({
    month: i + 1,
    revenue: baseRevenue * Math.pow(growthRate, i),
    growth: growthRate - 1
  }));
}

export default function Dashboard() {
  // Use real CCCE stream for live metrics
  const {
    state: ccceState,
    diagnostics,
    attractorField,
    tau,
    isConnected,
    error: streamError,
    connect,
    disconnect,
  } = useCCCEStream({
    sessionId: 'dashboard-main',
    initialState: { lambda: 0.5, phi: 4.0, gamma: 0.15, omega: 0.3 },
    autoConnect: true,
  });

  // For manual healing operations
  const { compute: ccceCompute, isLoading: isHealing } = useCCCECompute();

  const [activeTab, setActiveTab] = useState<'twin' | 'resonance' | 'financial' | 'strategy'>('twin');

  // Convert CCCE state to legacy metrics format
  const metrics: Metrics = useMemo(() => {
    if (!ccceState) {
      return { lambda: 0.5, phi: 4.0, gamma: 0.15, xi: 13.3, emergence: 4.0, tau: 0 };
    }
    return {
      lambda: ccceState.lambda,
      phi: ccceState.phi,
      gamma: ccceState.gamma,
      xi: ccceState.xi,
      emergence: ccceState.emergence,
      tau,
    };
  }, [ccceState, tau]);

  // Derive strategy, resonance, financial from CCCE state
  const strategy = useMemo(() => {
    return deriveStrategy(metrics.lambda, metrics.phi, metrics.xi);
  }, [metrics.lambda, metrics.phi, metrics.xi]);

  const resonance = useMemo(() => {
    return deriveResonance(metrics.lambda, metrics.phi);
  }, [metrics.lambda, metrics.phi]);

  const financial = useMemo(() => {
    return deriveFinancial(metrics.xi, metrics.emergence);
  }, [metrics.xi, metrics.emergence]);

  // Heal action (phase conjugate) - now calls real API
  const triggerHealing = useCallback(async () => {
    try {
      await ccceCompute('heal');
      // The stream will automatically update with healed state
    } catch (e) {
      console.error('Healing failed:', e);
    }
  }, [ccceCompute]);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      {/* Header */}
      <header className="fixed top-16 left-0 right-0 z-40 bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-light">
              <span className="text-cyan-400">Genesis</span> Dashboard
            </h1>
            <div className={`flex items-center gap-2 text-xs ${isConnected ? 'text-green-400' : streamError ? 'text-red-400' : 'text-gray-500'}`}>
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : streamError ? 'bg-red-400' : 'bg-gray-500'}`} />
              {isConnected ? 'LIVE' : streamError ? 'ERROR' : 'CONNECTING...'}
            </div>
            {attractorField !== null && (
              <div className="text-xs text-cyan-400/70">
                A = {attractorField.toFixed(3)}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={isConnected ? disconnect : connect}
              className="px-3 py-1 text-sm border border-white/20 rounded hover:border-white/40 transition-colors"
            >
              {isConnected ? 'Pause' : 'Resume'}
            </button>
            {metrics.gamma > 0.2 && (
              <button
                onClick={triggerHealing}
                disabled={isHealing}
                className="px-3 py-1 text-sm bg-fuchsia-400/20 border border-fuchsia-400 text-fuchsia-400 rounded hover:bg-fuchsia-400/30 transition-colors disabled:opacity-50"
              >
                {isHealing ? 'Healing...' : 'Heal (E → E⁻¹)'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Metrics Bar */}
          <div className="grid grid-cols-5 gap-4 mb-8">
            <MetricCard
              label="Λ Coherence"
              value={metrics.lambda}
              format="percent"
              color="cyan"
              trend={metrics.lambda > 0.7 ? 'up' : 'neutral'}
            />
            <MetricCard
              label="Φ Consciousness"
              value={metrics.phi}
              format="decimal"
              color="magenta"
              threshold={7.6901}
            />
            <MetricCard
              label="Γ Decoherence"
              value={metrics.gamma}
              format="percent"
              color="yellow"
              inverse
              threshold={0.3}
            />
            <MetricCard
              label="Ξ Efficiency"
              value={metrics.xi}
              format="decimal"
              color="green"
            />
            <MetricCard
              label="E Emergence"
              value={metrics.emergence}
              format="decimal"
              color="purple"
              threshold={12.369}
            />
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-6">
            {(['twin', 'resonance', 'financial', 'strategy'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  activeTab === tab
                    ? 'bg-white/10 text-white'
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Visualization Area */}
            <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-xl overflow-hidden">
              {activeTab === 'twin' && (
                <div className="h-[500px]">
                  <Suspense fallback={<div className="w-full h-full flex items-center justify-center">Loading...</div>}>
                    <TwinVisualization metrics={metrics} />
                  </Suspense>
                </div>
              )}

              {activeTab === 'resonance' && (
                <div className="p-6">
                  <h3 className="text-lg font-medium mb-4">Resonance Topology</h3>
                  <div className="space-y-4">
                    {resonance.map(node => (
                      <ResonanceBar key={node.platform} node={node} />
                    ))}
                  </div>
                  <div className="mt-6 text-sm text-gray-500">
                    ρ_resonance = Σ affinity · trust · velocity + N_nonlocal
                  </div>
                </div>
              )}

              {activeTab === 'financial' && (
                <div className="p-6">
                  <h3 className="text-lg font-medium mb-4">Revenue Field Projection</h3>
                  <div className="h-64 flex items-end gap-2">
                    {financial.map((proj, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${(proj.revenue / 15000) * 100}%` }}
                          transition={{ delay: idx * 0.05 }}
                          className="w-full bg-gradient-to-t from-green-500/50 to-cyan-500/50 rounded-t"
                        />
                        <span className="text-xs text-gray-500">M{proj.month}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between text-sm">
                    <span className="text-gray-500">Current: ${financial[0]?.revenue.toFixed(0)}/mo</span>
                    <span className="text-green-400">Projected Y1: ${financial[11]?.revenue.toFixed(0)}/mo</span>
                  </div>
                  <div className="mt-2 text-sm text-gray-500">
                    Π_fin = Σ streams · velocity · N_nonlocal + τ∞
                  </div>
                </div>
              )}

              {activeTab === 'strategy' && (
                <div className="p-6">
                  <h3 className="text-lg font-medium mb-4">Strategy Operations (Σ_ops)</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-sm text-gray-500 mb-1">Archetype</div>
                      <div className="text-xl font-medium text-cyan-400">{strategy.archetype}</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-sm text-gray-500 mb-1">Optimal Cadence</div>
                      <div className="text-xl font-medium text-magenta-400">{strategy.cadence} posts/week</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-sm text-gray-500 mb-1">Priority Platform</div>
                      <div className="text-xl font-medium text-green-400">{strategy.priorityPlatform}</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-sm text-gray-500 mb-1">Virality Path</div>
                      <div className="text-sm text-yellow-400">{strategy.viralityPath.join(' → ')}</div>
                    </div>
                  </div>
                  <div className="mt-6 bg-gradient-to-r from-cyan-500/10 to-magenta-500/10 rounded-lg p-4">
                    <div className="text-sm text-gray-500 mb-1">Value Proposition</div>
                    <div className="text-lg">{strategy.valueProposition}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* Twin State */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-sm text-gray-500 mb-4">Twin Position (x^μ)</h3>
                <div className="space-y-3 font-mono text-sm">
                  <CoordinateRow label="Λ" value={metrics.lambda} color="cyan" />
                  <CoordinateRow label="Φ" value={metrics.phi} color="magenta" />
                  <CoordinateRow label="Γ" value={metrics.gamma} color="yellow" />
                  <CoordinateRow label="τ" value={metrics.tau} color="gray" />
                  <CoordinateRow label="Ω" value={metrics.emergence / metrics.xi} color="purple" />
                </div>
              </div>

              {/* Field Status */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-sm text-gray-500 mb-4">Attractor Field Status</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Field Strength</span>
                      <span className="text-cyan-400">{attractorField?.toFixed(3) ?? (metrics.xi / 100).toFixed(2)}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-400"
                        animate={{ width: `${Math.min(100, (attractorField ?? metrics.xi / 100) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Adoption Probability</span>
                      <span className="text-green-400">{(1 / (1 + Math.exp(-(metrics.xi / 50 - 1))) * 100).toFixed(0)}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-green-400"
                        animate={{ width: `${1 / (1 + Math.exp(-(metrics.xi / 50 - 1))) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Diagnostics from CCCE engine */}
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className={`p-2 rounded text-center ${diagnostics?.isCoherent ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                      {diagnostics?.isCoherent ? '✓' : '○'} Coherent
                    </div>
                    <div className={`p-2 rounded text-center ${diagnostics?.isConscious ? 'bg-fuchsia-500/20 text-fuchsia-400' : 'bg-gray-500/20 text-gray-400'}`}>
                      {diagnostics?.isConscious ? '✓' : '○'} Conscious
                    </div>
                    <div className={`p-2 rounded text-center ${diagnostics?.isAboveEmergence ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-500/20 text-gray-400'}`}>
                      {diagnostics?.isAboveEmergence ? '✓' : '○'} Emergent
                    </div>
                  </div>

                  <div className={`text-sm p-3 rounded-lg ${
                    metrics.gamma > 0.3 ? 'bg-red-500/20 text-red-400' :
                    metrics.gamma > 0.2 ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {metrics.gamma > 0.3 ? 'Healing recommended (Γ > 0.3)' :
                     metrics.gamma > 0.2 ? 'Slight friction detected' :
                     'Field coherent'}
                  </div>
                </div>
              </div>

              {/* Equation */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-sm text-gray-500 mb-2">Governing Equation</h3>
                <div className="font-mono text-xs text-cyan-400 break-all">
                  A = ∮ Ξ dτ · Λ · S · F − Γ + N
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Metric Card Component
function MetricCard({
  label,
  value,
  format,
  color,
  trend,
  inverse,
  threshold
}: {
  label: string;
  value: number;
  format: 'percent' | 'decimal';
  color: string;
  trend?: 'up' | 'down' | 'neutral';
  inverse?: boolean;
  threshold?: number;
}) {
  const displayValue = format === 'percent' ? `${(value * 100).toFixed(0)}%` : value.toFixed(1);
  const isWarning = threshold && (inverse ? value > threshold : value < threshold);
  const colorClass = {
    cyan: 'text-cyan-400',
    magenta: 'text-magenta-400',
    yellow: 'text-yellow-400',
    green: 'text-green-400',
    purple: 'text-purple-400'
  }[color];

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`bg-white/5 border rounded-xl p-4 ${isWarning ? 'border-yellow-500/50' : 'border-white/10'}`}
    >
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className={`text-2xl font-bold ${colorClass}`}>
        {displayValue}
      </div>
      {threshold && (
        <div className="text-xs text-gray-600 mt-1">
          {inverse ? '< ' : '> '}{threshold}
        </div>
      )}
    </motion.div>
  );
}

// Coordinate Row Component
function CoordinateRow({ label, value, color }: { label: string; value: number; color: string }) {
  const colorClass = {
    cyan: 'text-cyan-400',
    magenta: 'text-magenta-400',
    yellow: 'text-yellow-400',
    green: 'text-green-400',
    purple: 'text-purple-400',
    gray: 'text-gray-400'
  }[color];

  return (
    <div className="flex justify-between">
      <span className="text-gray-500">{label}:</span>
      <span className={colorClass}>{value.toFixed(4)}</span>
    </div>
  );
}

// Resonance Bar Component
function ResonanceBar({ node }: { node: ResonanceNode }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{node.platform}</span>
        <span className="text-cyan-400">{(node.reach * 100).toFixed(0)}%</span>
      </div>
      <div className="h-3 bg-white/10 rounded-full overflow-hidden flex gap-px">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${node.reach * 100}%` }}
          className="h-full bg-cyan-400/70 rounded-l"
          title="Reach"
        />
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${node.velocity * 20}%` }}
          className="h-full bg-magenta-400/70"
          title="Velocity"
        />
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${node.entanglement * 20}%` }}
          className="h-full bg-yellow-400/70 rounded-r"
          title="Entanglement"
        />
      </div>
    </div>
  );
}
