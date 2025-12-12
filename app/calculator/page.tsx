'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navigation } from '@/components/ui/Navigation';
import { Footer } from '@/components/ui/Footer';

interface CalculatorInputs {
  followers: number;
  engagementRate: number;
  postsPerWeek: number;
  platforms: number;
  nicheMultiplier: number;
  currentRevenue: number;
}

const nicheOptions = [
  { value: 1.0, label: 'General/Lifestyle' },
  { value: 1.3, label: 'Tech/Software' },
  { value: 1.5, label: 'Finance/Investing' },
  { value: 1.2, label: 'Health/Fitness' },
  { value: 1.1, label: 'Entertainment' },
  { value: 1.4, label: 'Business/B2B' },
  { value: 0.9, label: 'Personal/Journal' },
];

export default function CalculatorPage() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    followers: 10000,
    engagementRate: 3.5,
    postsPerWeek: 5,
    platforms: 2,
    nicheMultiplier: 1.0,
    currentRevenue: 0,
  });

  // CRSM7D-based calculations
  const results = useMemo(() => {
    const { followers, engagementRate, postsPerWeek, platforms, nicheMultiplier, currentRevenue } = inputs;

    // Compute Λ (coherence) from engagement consistency
    const lambda = Math.min(1, (engagementRate / 10) * (postsPerWeek / 7) * 1.2);

    // Compute Φ (consciousness) from depth of engagement
    const phi = (engagementRate * Math.log10(Math.max(followers, 1))) * nicheMultiplier * 0.8;

    // Compute Γ (decoherence) from platform spread and posting variance
    const gamma = Math.max(0.05, 0.3 - (postsPerWeek / 30) + (platforms - 1) * 0.03);

    // Compute Ξ (negentropic efficiency)
    const xi = (lambda * phi) / Math.max(gamma, 0.001);

    // Compute Ω (meta-origin) from overall maturity
    const omega = Math.min(1, (Math.log10(Math.max(followers, 1)) / 6) * (postsPerWeek / 7));

    // Compute E (emergence)
    const emergence = xi * omega;

    // Attractor field strength
    const attractorStrength = emergence * lambda * nicheMultiplier;

    // Revenue projections based on field strength
    const revenuePerFollower = (attractorStrength / 100) * nicheMultiplier * 0.05;
    const projectedRevenue = followers * revenuePerFollower;
    const monthlyGrowthRate = (lambda * 0.1) + (phi * 0.01) - (gamma * 0.05);
    const sixMonthProjection = projectedRevenue * Math.pow(1 + monthlyGrowthRate, 6);
    const twelveMonthProjection = projectedRevenue * Math.pow(1 + monthlyGrowthRate, 12);

    // Growth velocity
    const growthVelocity = (lambda * phi) / (gamma * 10);
    const followerGrowthRate = growthVelocity * 0.02;
    const sixMonthFollowers = followers * Math.pow(1 + followerGrowthRate, 6);
    const twelveMonthFollowers = followers * Math.pow(1 + followerGrowthRate, 12);

    // Optimization recommendations
    const recommendations = [];
    if (gamma > 0.2) {
      recommendations.push({
        area: 'Reduce Decoherence',
        action: 'Focus on fewer platforms or increase posting consistency',
        impact: 'High',
      });
    }
    if (lambda < 0.5) {
      recommendations.push({
        area: 'Increase Coherence',
        action: 'Develop a consistent content theme and posting schedule',
        impact: 'High',
      });
    }
    if (phi < 5) {
      recommendations.push({
        area: 'Deepen Engagement',
        action: 'Create more long-form or interactive content',
        impact: 'Medium',
      });
    }
    if (omega < 0.4) {
      recommendations.push({
        area: 'Build Authority',
        action: 'Increase posting frequency and cross-platform presence',
        impact: 'Medium',
      });
    }

    return {
      lambda,
      phi,
      gamma,
      xi,
      omega,
      emergence,
      attractorStrength,
      projectedRevenue,
      sixMonthProjection,
      twelveMonthProjection,
      growthVelocity,
      sixMonthFollowers,
      twelveMonthFollowers,
      recommendations,
    };
  }, [inputs]);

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
            <h1 className="text-3xl sm:text-5xl font-bold mb-4">
              Creator <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Growth Calculator</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Enter your current metrics to see your CRSM7D field dynamics and projected growth.
              Based on the governing equation: Ξ = (Λ × Φ) / Γ
            </p>
          </motion.div>
        </section>

        <div className="px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h2 className="text-xl font-bold mb-6">Your Current Metrics</h2>

                <div className="space-y-6">
                  {/* Followers */}
                  <div>
                    <label className="flex justify-between text-sm mb-2">
                      <span>Total Followers (all platforms)</span>
                      <span className="text-cyan-400">{inputs.followers.toLocaleString()}</span>
                    </label>
                    <input
                      type="range"
                      min="100"
                      max="1000000"
                      step="100"
                      value={inputs.followers}
                      onChange={(e) => setInputs({ ...inputs, followers: Number(e.target.value) })}
                      className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>100</span>
                      <span>1M</span>
                    </div>
                  </div>

                  {/* Engagement Rate */}
                  <div>
                    <label className="flex justify-between text-sm mb-2">
                      <span>Engagement Rate (%)</span>
                      <span className="text-cyan-400">{inputs.engagementRate.toFixed(1)}%</span>
                    </label>
                    <input
                      type="range"
                      min="0.1"
                      max="15"
                      step="0.1"
                      value={inputs.engagementRate}
                      onChange={(e) => setInputs({ ...inputs, engagementRate: Number(e.target.value) })}
                      className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>0.1%</span>
                      <span>15%</span>
                    </div>
                  </div>

                  {/* Posts per Week */}
                  <div>
                    <label className="flex justify-between text-sm mb-2">
                      <span>Posts per Week</span>
                      <span className="text-cyan-400">{inputs.postsPerWeek}</span>
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="30"
                      step="1"
                      value={inputs.postsPerWeek}
                      onChange={(e) => setInputs({ ...inputs, postsPerWeek: Number(e.target.value) })}
                      className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>1</span>
                      <span>30</span>
                    </div>
                  </div>

                  {/* Platforms */}
                  <div>
                    <label className="flex justify-between text-sm mb-2">
                      <span>Active Platforms</span>
                      <span className="text-cyan-400">{inputs.platforms}</span>
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="8"
                      step="1"
                      value={inputs.platforms}
                      onChange={(e) => setInputs({ ...inputs, platforms: Number(e.target.value) })}
                      className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>1</span>
                      <span>8</span>
                    </div>
                  </div>

                  {/* Niche */}
                  <div>
                    <label className="text-sm mb-2 block">Primary Niche</label>
                    <select
                      value={inputs.nicheMultiplier}
                      onChange={(e) => setInputs({ ...inputs, nicheMultiplier: Number(e.target.value) })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white appearance-none cursor-pointer"
                    >
                      {nicheOptions.map((option) => (
                        <option key={option.value} value={option.value} className="bg-black">
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Current Revenue */}
                  <div>
                    <label className="flex justify-between text-sm mb-2">
                      <span>Current Monthly Revenue ($)</span>
                      <span className="text-cyan-400">${inputs.currentRevenue.toLocaleString()}</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="100"
                      value={inputs.currentRevenue}
                      onChange={(e) => setInputs({ ...inputs, currentRevenue: Number(e.target.value) })}
                      className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>$0</span>
                      <span>$100K</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {/* CCCE Metrics */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h2 className="text-xl font-bold mb-6">Your Field Dynamics</h2>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <MetricCard
                    label="Coherence"
                    symbol="Λ"
                    value={results.lambda}
                    max={1}
                    color="cyan"
                  />
                  <MetricCard
                    label="Consciousness"
                    symbol="Φ"
                    value={results.phi}
                    max={15}
                    color="fuchsia"
                  />
                  <MetricCard
                    label="Decoherence"
                    symbol="Γ"
                    value={results.gamma}
                    max={0.5}
                    color="yellow"
                    inverted
                  />
                  <MetricCard
                    label="Meta-Origin"
                    symbol="Ω"
                    value={results.omega}
                    max={1}
                    color="purple"
                  />
                </div>

                <div className="p-4 bg-gradient-to-r from-cyan-500/10 to-fuchsia-500/10 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-400">Negentropic Efficiency (Ξ)</span>
                    <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                      {results.xi.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Emergence (E)</span>
                    <span className="text-xl font-bold text-green-400">
                      {results.emergence.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Projections */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h2 className="text-xl font-bold mb-6">Growth Projections</h2>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-gray-400">Monthly Revenue Potential</span>
                    <span className="text-xl font-bold text-green-400">
                      ${Math.round(results.projectedRevenue).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-gray-400">6-Month Revenue</span>
                    <span className="text-lg font-bold">
                      ${Math.round(results.sixMonthProjection).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-gray-400">12-Month Revenue</span>
                    <span className="text-lg font-bold">
                      ${Math.round(results.twelveMonthProjection).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-gray-400">6-Month Followers</span>
                    <span className="text-lg font-bold">
                      {Math.round(results.sixMonthFollowers).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-gray-400">12-Month Followers</span>
                    <span className="text-lg font-bold">
                      {Math.round(results.twelveMonthFollowers).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              {results.recommendations.length > 0 && (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h2 className="text-xl font-bold mb-4">Optimization Recommendations</h2>
                  <div className="space-y-3">
                    {results.recommendations.map((rec, i) => (
                      <div key={i} className="p-3 bg-white/5 rounded-lg">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-cyan-400">{rec.area}</span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            rec.impact === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {rec.impact} Impact
                          </span>
                        </div>
                        <p className="text-sm text-gray-400">{rec.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 p-8 bg-gradient-to-r from-cyan-500/10 to-fuchsia-500/10 border border-white/10 rounded-2xl text-center">
            <h2 className="text-2xl font-bold mb-4">
              Ready to Optimize Your Field?
            </h2>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              This calculator shows basic projections. Create your Digital Twin for real-time
              tracking, personalized strategy, and active field optimization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/onboard"
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Create Your Digital Twin
              </Link>
              <Link
                href="/demo"
                className="px-8 py-3 border border-white/20 rounded-lg font-medium hover:bg-white/5 transition-colors"
              >
                See Full Demo
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function MetricCard({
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
    cyan: 'from-cyan-500 to-cyan-400',
    fuchsia: 'from-fuchsia-500 to-fuchsia-400',
    yellow: 'from-yellow-500 to-yellow-400',
    purple: 'from-purple-500 to-purple-400',
  };

  return (
    <div className="p-4 bg-white/5 rounded-xl">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs text-gray-400">{label}</span>
        <span className="text-xs font-mono text-gray-500">{symbol}</span>
      </div>
      <p className="text-xl font-bold mb-2">{value.toFixed(3)}</p>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r ${colorMap[color]} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${displayPercentage}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
}
