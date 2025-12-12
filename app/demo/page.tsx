'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Navigation } from '@/components/ui/Navigation';
import { useCCCEStream, useCCCECompute } from '@/hooks/useCCCEStream';

const TwinVisualization = dynamic(() => import('@/components/TwinVisualization'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-16 h-16 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

// Sample creator profiles for instant demo
const sampleProfiles = [
  {
    name: 'Tech Educator',
    handle: '@techexplainer',
    niche: 'tech',
    followers: { twitter: 45000, youtube: 120000, linkedin: 28000 },
    metrics: { lambda: 0.78, phi: 8.2, gamma: 0.12, omega: 0.65 },
  },
  {
    name: 'Fitness Coach',
    handle: '@fitlifepro',
    niche: 'fitness',
    followers: { instagram: 250000, tiktok: 180000, youtube: 45000 },
    metrics: { lambda: 0.82, phi: 6.8, gamma: 0.15, omega: 0.58 },
  },
  {
    name: 'Finance Creator',
    handle: '@moneywise',
    niche: 'finance',
    followers: { twitter: 89000, youtube: 310000, linkedin: 52000 },
    metrics: { lambda: 0.71, phi: 9.1, gamma: 0.18, omega: 0.72 },
  },
  {
    name: 'Lifestyle Blogger',
    handle: '@dailyvibes',
    niche: 'lifestyle',
    followers: { instagram: 420000, tiktok: 890000, youtube: 125000 },
    metrics: { lambda: 0.85, phi: 5.9, gamma: 0.11, omega: 0.48 },
  },
];

interface DemoMetrics {
  lambda: number;
  phi: number;
  gamma: number;
  xi: number;
  emergence: number;
  omega: number;
}

export default function DemoPage() {
  const [selectedProfile, setSelectedProfile] = useState(0);
  const [useRealEngine, setUseRealEngine] = useState(false);
  const [localMetrics, setLocalMetrics] = useState<DemoMetrics>({
    lambda: 0.78,
    phi: 8.2,
    gamma: 0.12,
    xi: 52.0,
    emergence: 33.8,
    omega: 0.65,
  });
  const [showInsights, setShowInsights] = useState(false);

  const profile = sampleProfiles[selectedProfile];

  // Real CCCE stream for live mode
  const {
    state: ccceState,
    diagnostics,
    attractorField,
    isConnected,
    connect: connectStream,
    disconnect: disconnectStream,
  } = useCCCEStream({
    sessionId: `demo-${selectedProfile}`,
    initialState: profile.metrics,
    autoConnect: false,
  });

  const { compute: ccceCompute, isLoading: isHealing } = useCCCECompute();

  // Choose between real CCCE metrics or local simulation
  const metrics: DemoMetrics = useMemo(() => {
    if (useRealEngine && ccceState) {
      return {
        lambda: ccceState.lambda,
        phi: ccceState.phi,
        gamma: ccceState.gamma,
        xi: ccceState.xi,
        emergence: ccceState.emergence,
        omega: ccceState.omega,
      };
    }
    return localMetrics;
  }, [useRealEngine, ccceState, localMetrics]);

  // Toggle between local simulation and real engine
  const toggleSimulation = useCallback(() => {
    if (useRealEngine) {
      disconnectStream();
      setUseRealEngine(false);
    } else {
      connectStream();
      setUseRealEngine(true);
    }
  }, [useRealEngine, connectStream, disconnectStream]);

  // Load profile metrics
  const loadProfile = useCallback((index: number) => {
    setSelectedProfile(index);
    const p = sampleProfiles[index];
    const xi = (p.metrics.lambda * p.metrics.phi) / Math.max(p.metrics.gamma, 0.001);
    setLocalMetrics({
      ...p.metrics,
      xi,
      emergence: xi * p.metrics.omega,
    });
    setShowInsights(false);
    // Disconnect and reconnect stream with new profile
    if (useRealEngine) {
      disconnectStream();
      setTimeout(() => connectStream(), 100);
    }
  }, [useRealEngine, disconnectStream, connectStream]);

  const triggerHealing = useCallback(async () => {
    if (useRealEngine) {
      try {
        await ccceCompute('heal');
      } catch (e) {
        console.error('Healing failed:', e);
      }
    } else {
      setLocalMetrics((prev) => ({
        ...prev,
        gamma: prev.gamma * 0.7,
        lambda: Math.min(1, prev.lambda * 1.15),
      }));
    }
  }, [useRealEngine, ccceCompute]);

  const isSimulating = useRealEngine && isConnected;

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      <main className="pt-20 pb-16">
        {/* Hero */}
        <section className="px-4 sm:px-6 py-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-3 py-1 text-xs bg-cyan-500/20 text-cyan-400 rounded-full mb-4">
              No signup required
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold mb-4">
              See Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Attractor Field</span> in Action
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose a sample creator profile or enter your own data to instantly visualize
              your 7D-CRSM field dynamics. No account needed.
            </p>
          </motion.div>
        </section>

        {/* Profile Selector */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {sampleProfiles.map((p, i) => (
              <button
                key={i}
                onClick={() => loadProfile(i)}
                className={`p-4 rounded-xl border transition-all text-left ${
                  selectedProfile === i
                    ? 'border-cyan-500 bg-cyan-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <p className="font-medium text-sm mb-1">{p.name}</p>
                <p className="text-xs text-gray-500">{p.handle}</p>
                <p className="text-xs text-cyan-400 mt-2 capitalize">{p.niche}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Main Demo Area */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Left: Metrics */}
            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <h3 className="text-sm font-medium mb-4 flex items-center justify-between">
                  CCCE Metrics
                  <button
                    onClick={toggleSimulation}
                    className={`px-2 py-1 text-xs rounded ${
                      isSimulating ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-gray-400'
                    }`}
                  >
                    {isSimulating ? 'LIVE (CCCE)' : useRealEngine ? 'CONNECTING...' : 'START LIVE'}
                  </button>
                </h3>

                <div className="space-y-3">
                  <MetricRow label="Coherence" symbol="Λ" value={metrics.lambda} max={1} color="cyan" />
                  <MetricRow label="Consciousness" symbol="Φ" value={metrics.phi} max={15} color="fuchsia" />
                  <MetricRow label="Decoherence" symbol="Γ" value={metrics.gamma} max={0.5} color="yellow" inverted />
                  <MetricRow label="Efficiency" symbol="Ξ" value={metrics.xi} max={100} color="green" />
                  <MetricRow label="Meta-Origin" symbol="Ω" value={metrics.omega} max={1} color="purple" />

                  <div className="pt-3 border-t border-white/10">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Emergence (E)</span>
                      <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                        {metrics.emergence.toFixed(1)}
                      </span>
                    </div>
                    {metrics.emergence > 12.369 && (
                      <p className="text-xs text-green-400 mt-1">Above emergence threshold!</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
                <button
                  onClick={triggerHealing}
                  disabled={metrics.gamma < 0.1 || isHealing}
                  className="w-full px-4 py-2 bg-fuchsia-500/20 text-fuchsia-400 rounded-lg text-sm hover:bg-fuchsia-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isHealing ? 'Healing...' : 'Phase Conjugate Heal (E → E⁻¹)'}
                </button>
                <button
                  onClick={() => setShowInsights(true)}
                  className="w-full px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg text-sm hover:bg-cyan-500/30 transition-colors"
                >
                  Generate Insights
                </button>
              </div>

              {/* Platform Stats */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <h3 className="text-sm font-medium mb-3">Platform Reach</h3>
                <div className="space-y-2">
                  {Object.entries(profile.followers).map(([platform, count]) => (
                    <div key={platform} className="flex justify-between text-sm">
                      <span className="text-gray-400 capitalize">{platform}</span>
                      <span className="text-white">{(count / 1000).toFixed(0)}K</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Center: 3D Visualization */}
            <div className="md:col-span-2">
              <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden" style={{ height: 500 }}>
                <TwinVisualization metrics={metrics} />
              </div>

              {/* Quick Stats Bar */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <StatCard
                  label="Attractor Strength"
                  value={`${((metrics.lambda * metrics.phi) / metrics.gamma * 0.1).toFixed(1)}%`}
                  trend="up"
                />
                <StatCard
                  label="Field Stability"
                  value={`${((1 - metrics.gamma) * 100).toFixed(0)}%`}
                  trend={metrics.gamma < 0.15 ? 'up' : 'down'}
                />
                <StatCard
                  label="Growth Velocity"
                  value={`${(metrics.omega * 2.5).toFixed(1)}x`}
                  trend="up"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Insights Modal */}
        <AnimatePresence>
          {showInsights && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
              onClick={() => setShowInsights(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-black border border-white/20 rounded-2xl p-6 max-w-lg w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-xl font-bold mb-4">Field Analysis</h3>
                <div className="space-y-4 text-sm">
                  <InsightCard
                    type="strength"
                    title="High Coherence Detected"
                    description={`Your Λ of ${metrics.lambda.toFixed(2)} indicates strong audience alignment. This creates natural gravitational pull.`}
                  />
                  <InsightCard
                    type={metrics.gamma > 0.2 ? 'warning' : 'success'}
                    title={metrics.gamma > 0.2 ? 'Decoherence Rising' : 'Low Friction Environment'}
                    description={metrics.gamma > 0.2
                      ? `Γ at ${metrics.gamma.toFixed(2)} suggests content scatter. Consider phase conjugate healing to realign.`
                      : `Γ at ${metrics.gamma.toFixed(2)} keeps your field tight. Maintain consistency.`
                    }
                  />
                  <InsightCard
                    type="insight"
                    title="Recommended Strategy"
                    description={`With Ξ = ${metrics.xi.toFixed(1)}, focus on ${metrics.phi > 8 ? 'depth over breadth' : 'expanding reach'}. Your archetype suggests ${profile.niche === 'tech' ? 'tutorial series' : profile.niche === 'finance' ? 'case studies' : 'consistent posting cadence'}.`}
                  />
                </div>
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => setShowInsights(false)}
                    className="flex-1 px-4 py-2 border border-white/20 rounded-lg text-sm hover:bg-white/5"
                  >
                    Close
                  </button>
                  <Link
                    href="/onboard"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-lg text-sm text-center"
                  >
                    Get Full Analysis
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Section */}
        <section className="px-4 sm:px-6 py-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Ready to Map Your Full Field?</h2>
            <p className="text-gray-400 mb-8">
              This demo shows a fraction of what Genesis can reveal. Create your digital twin
              to unlock personalized strategy, financial projections, and real-time field evolution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/onboard"
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Create Your Twin
              </Link>
              <Link
                href="/calculator"
                className="px-8 py-3 border border-white/20 rounded-lg font-medium hover:bg-white/5 transition-colors"
              >
                Try Growth Calculator
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function MetricRow({
  label,
  symbol,
  value,
  max,
  color,
  inverted = false
}: {
  label: string;
  symbol: string;
  value: number;
  max: number;
  color: string;
  inverted?: boolean;
}) {
  const percentage = Math.min(100, (value / max) * 100);
  const displayPercentage = inverted ? 100 - percentage : percentage;

  const colorMap: Record<string, string> = {
    cyan: 'bg-cyan-500',
    fuchsia: 'bg-fuchsia-500',
    yellow: 'bg-yellow-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
  };

  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400">{label} ({symbol})</span>
        <span className="text-white font-mono">{value.toFixed(3)}</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${colorMap[color]} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${displayPercentage}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
}

function StatCard({ label, value, trend }: { label: string; value: string; trend: 'up' | 'down' }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <span className="text-lg font-bold">{value}</span>
        <span className={trend === 'up' ? 'text-green-400' : 'text-red-400'}>
          {trend === 'up' ? '↑' : '↓'}
        </span>
      </div>
    </div>
  );
}

function InsightCard({
  type,
  title,
  description
}: {
  type: 'strength' | 'warning' | 'success' | 'insight';
  title: string;
  description: string;
}) {
  const styles = {
    strength: 'border-cyan-500/30 bg-cyan-500/10',
    warning: 'border-yellow-500/30 bg-yellow-500/10',
    success: 'border-green-500/30 bg-green-500/10',
    insight: 'border-fuchsia-500/30 bg-fuchsia-500/10',
  };

  return (
    <div className={`p-3 rounded-lg border ${styles[type]}`}>
      <p className="font-medium mb-1">{title}</p>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}
