'use client';

/**
 * ============================================================================
 *                    RITUAL ONBOARDING - GENESIS PLATFORM
 * ============================================================================
 *
 * This is not "signup." This is a ritual of self-discovery.
 *
 * ui GENESIS_RITUAL {
 *     stage[1] SEED: Ψ_user ← identity_capture()
 *     stage[2] MIRROR: render(Ξ_twin emerging on M7 curvature mesh)
 *     stage[3] INTENT: animate(I_field vectors across geodesics)
 *     stage[4] RESONANCE: show ρ_resonance spiderweb topology
 *     stage[5] STRATEGY: Σ_ops computed in real-time
 *     stage[6] FINANCIAL_∞: Π_fin waveform
 *     stage[7] ATTRACTOR: A_attractor > threshold → user stays naturally
 * }
 *
 * ============================================================================
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// Stage definitions
const STAGES = [
  { id: 'seed', name: 'Seed', description: 'Plant your identity', required: true, time: '1 min' },
  { id: 'mirror', name: 'Mirror', description: 'See yourself emerge', required: false, time: '30 sec' },
  { id: 'intent', name: 'Intent', description: 'Discover your direction', required: false, time: '1 min' },
  { id: 'resonance', name: 'Resonance', description: 'Map your network', required: false, time: '1 min' },
  { id: 'strategy', name: 'Strategy', description: 'Compute your path', required: false, time: '30 sec' },
  { id: 'financial', name: 'Financial', description: 'Revenue field forms', required: false, time: '30 sec' },
  { id: 'attractor', name: 'Attractor', description: 'Field activated', required: true, time: '30 sec' }
];

export default function OnboardingRitual() {
  const [currentStage, setCurrentStage] = useState(0);
  const [seedData, setSeedData] = useState({
    handle: '',
    email: '',
    niche: '',
    platforms: [] as string[],
    followers: 0,
    engagementRate: 0,
    currentRevenue: 0,
    stressLevel: 0.5,
    satisfactionLevel: 0.5,
    toneAuthentic: 0.7,
    toneEducational: 0.5
  });

  const [twinMetrics, setTwinMetrics] = useState({
    lambda: 0,
    phi: 0,
    gamma: 0.5,
    xi: 0,
    emergence: 0
  });

  const [isAnimating, setIsAnimating] = useState(false);

  // Compute twin metrics from seed data
  useEffect(() => {
    const lambda = seedData.toneAuthentic * 0.4 +
      (1 - seedData.stressLevel) * 0.3 +
      Math.min(1, seedData.engagementRate / 10) * 0.3;

    const phi = seedData.engagementRate * 0.5 +
      seedData.satisfactionLevel * 7.6901 * 0.3 +
      Math.log10(Math.max(seedData.followers, 10)) * 0.2;

    const gamma = Math.max(0.05, Math.min(0.5,
      seedData.stressLevel * 0.5 +
      (1 - seedData.toneAuthentic) * 0.3 +
      0.092
    ));

    const xi = (lambda * phi) / gamma;
    const emergence = xi * 0.3; // Omega starts at 0.3

    setTwinMetrics({ lambda, phi, gamma, xi, emergence });
  }, [seedData]);

  const handlePlatformToggle = (platform: string) => {
    setSeedData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  const advanceStage = useCallback(() => {
    if (currentStage < STAGES.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStage(prev => prev + 1);
        setIsAnimating(false);
      }, 500);
    }
  }, [currentStage]);

  const goBack = useCallback(() => {
    if (currentStage > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStage(prev => prev - 1);
        setIsAnimating(false);
      }, 300);
    }
  }, [currentStage]);

  const skipToEnd = useCallback(() => {
    if (seedData.handle && seedData.email) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStage(STAGES.length - 1);
        setIsAnimating(false);
      }, 300);
    }
  }, [seedData.handle, seedData.email]);

  const progress = ((currentStage + 1) / STAGES.length) * 100;

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background field visualization */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-black to-magenta-900/20" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(ellipse at ${50 + twinMetrics.xi}% ${50 - twinMetrics.emergence}%, rgba(0, 255, 246, 0.1) 0%, transparent 50%)`,
        }} />
      </div>

      {/* Top Navigation Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            <span className="text-sm hidden sm:inline">Exit</span>
          </Link>

          <div className="flex-1 mx-4 sm:mx-8">
            {/* Progress bar */}
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-xs text-gray-500">Step {currentStage + 1} of {STAGES.length}</span>
              <span className="text-xs text-gray-500">{STAGES[currentStage].time}</span>
            </div>
          </div>

          {currentStage > 0 && currentStage < STAGES.length - 1 && (
            <button
              onClick={skipToEnd}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Skip to end
            </button>
          )}
        </div>
      </div>

      {/* Stage indicator - Mobile friendly dots */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {STAGES.map((stage, idx) => (
            <button
              key={stage.id}
              onClick={() => idx < currentStage && setCurrentStage(idx)}
              disabled={idx > currentStage}
              className={`transition-all duration-500 ${
                idx < currentStage
                  ? 'w-2 h-2 sm:w-3 sm:h-3 bg-cyan-400 rounded-full cursor-pointer hover:scale-110'
                  : idx === currentStage
                    ? 'w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full scale-110'
                    : 'w-2 h-2 sm:w-3 sm:h-3 bg-gray-600 rounded-full'
              }`}
              title={stage.name}
            />
          ))}
        </div>
        <p className="text-center mt-2 text-xs sm:text-sm text-gray-400">
          {STAGES[currentStage].description}
        </p>
      </div>

      {/* Back button */}
      {currentStage > 0 && currentStage < STAGES.length - 1 && (
        <button
          onClick={goBack}
          className="fixed left-4 top-1/2 -translate-y-1/2 z-40 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Main content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen flex items-center justify-center p-4 sm:p-8 pt-32 sm:pt-36"
        >
          {/* Stage 1: SEED */}
          {currentStage === 0 && (
            <div className="max-w-2xl w-full space-y-8">
              <h1 className="text-5xl font-light text-center mb-12">
                Plant your <span className="text-cyan-400">seed</span>
              </h1>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Your handle</label>
                  <input
                    type="text"
                    placeholder="@yourhandle"
                    value={seedData.handle}
                    onChange={e => setSeedData(prev => ({ ...prev, handle: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={seedData.email}
                    onChange={e => setSeedData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Your niche</label>
                  <select
                    value={seedData.niche}
                    onChange={e => setSeedData(prev => ({ ...prev, niche: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-cyan-400 focus:outline-none transition-colors"
                  >
                    <option value="">Select your domain...</option>
                    <option value="tech">Technology</option>
                    <option value="finance">Finance</option>
                    <option value="health">Health & Wellness</option>
                    <option value="lifestyle">Lifestyle</option>
                    <option value="gaming">Gaming</option>
                    <option value="education">Education</option>
                    <option value="entertainment">Entertainment</option>
                    <option value="business">Business</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Your platforms</label>
                  <div className="flex flex-wrap gap-2">
                    {['twitter', 'instagram', 'tiktok', 'youtube', 'linkedin'].map(platform => (
                      <button
                        key={platform}
                        onClick={() => handlePlatformToggle(platform)}
                        className={`px-4 py-2 rounded-full border transition-all ${
                          seedData.platforms.includes(platform)
                            ? 'bg-cyan-400/20 border-cyan-400 text-cyan-400'
                            : 'border-white/20 text-gray-400 hover:border-white/40'
                        }`}
                      >
                        {platform}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={advanceStage}
                disabled={!seedData.handle || !seedData.email || !seedData.niche}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-lg font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
              >
                Begin emergence
              </button>
            </div>
          )}

          {/* Stage 2: MIRROR */}
          {currentStage === 1 && (
            <div className="max-w-4xl w-full space-y-8 text-center">
              <h1 className="text-5xl font-light mb-8">
                Your <span className="text-cyan-400">digital twin</span> emerges
              </h1>

              {/* Twin visualization */}
              <div className="relative w-80 h-80 mx-auto">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 2, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `radial-gradient(circle, rgba(0, 255, 246, ${twinMetrics.lambda}) 0%, rgba(255, 0, 187, ${twinMetrics.phi / 10}) 50%, transparent 70%)`
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-bold text-white/90">
                    {seedData.handle.replace('@', '')?.[0]?.toUpperCase() || 'Ξ'}
                  </div>
                </div>

                {/* Metric rings */}
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-4 border border-cyan-400/30 rounded-full"
                />
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-8 border border-magenta-400/30 rounded-full"
                />
              </div>

              {/* Metrics display */}
              <div className="grid grid-cols-5 gap-4 mt-12">
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">{(twinMetrics.lambda * 100).toFixed(0)}%</div>
                  <div className="text-xs text-gray-400">Λ Coherence</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-magenta-400">{twinMetrics.phi.toFixed(1)}</div>
                  <div className="text-xs text-gray-400">Φ Consciousness</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">{(twinMetrics.gamma * 100).toFixed(0)}%</div>
                  <div className="text-xs text-gray-400">Γ Decoherence</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{twinMetrics.xi.toFixed(1)}</div>
                  <div className="text-xs text-gray-400">Ξ Efficiency</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">{twinMetrics.emergence.toFixed(2)}</div>
                  <div className="text-xs text-gray-400">E Emergence</div>
                </div>
              </div>

              <button
                onClick={advanceStage}
                className="mt-8 px-8 py-4 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              >
                See your intent field
              </button>
            </div>
          )}

          {/* Stage 3: INTENT */}
          {currentStage === 2 && (
            <div className="max-w-3xl w-full space-y-8">
              <h1 className="text-5xl font-light text-center mb-8">
                Your <span className="text-magenta-400">intent</span> reveals itself
              </h1>

              <div className="space-y-6">
                <div>
                  <label className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Current stress level</span>
                    <span className="text-white">{(seedData.stressLevel * 100).toFixed(0)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={seedData.stressLevel}
                    onChange={e => setSeedData(prev => ({ ...prev, stressLevel: parseFloat(e.target.value) }))}
                    className="w-full accent-magenta-400"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Peaceful</span>
                    <span>Overwhelmed</span>
                  </div>
                </div>

                <div>
                  <label className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Content satisfaction</span>
                    <span className="text-white">{(seedData.satisfactionLevel * 100).toFixed(0)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={seedData.satisfactionLevel}
                    onChange={e => setSeedData(prev => ({ ...prev, satisfactionLevel: parseFloat(e.target.value) }))}
                    className="w-full accent-cyan-400"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Struggling</span>
                    <span>Thriving</span>
                  </div>
                </div>

                <div>
                  <label className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Authenticity level</span>
                    <span className="text-white">{(seedData.toneAuthentic * 100).toFixed(0)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={seedData.toneAuthentic}
                    onChange={e => setSeedData(prev => ({ ...prev, toneAuthentic: parseFloat(e.target.value) }))}
                    className="w-full accent-green-400"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Performing</span>
                    <span>True self</span>
                  </div>
                </div>
              </div>

              {/* Intent vector visualization */}
              <div className="relative h-48 border border-white/10 rounded-lg overflow-hidden">
                <svg className="w-full h-full">
                  {/* Direction arrow */}
                  <motion.line
                    x1="50%"
                    y1="50%"
                    x2={`${50 + (1 - seedData.stressLevel) * 40}%`}
                    y2={`${50 - seedData.satisfactionLevel * 40}%`}
                    stroke="url(#intentGradient)"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1 }}
                  />
                  <defs>
                    <linearGradient id="intentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00fff6" />
                      <stop offset="100%" stopColor="#ff00bb" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute bottom-2 left-2 text-xs text-gray-500">
                  I_field = δΞ/δx^μ + ∇μ(Λ/Γ)
                </div>
              </div>

              <button
                onClick={advanceStage}
                className="w-full py-4 bg-gradient-to-r from-magenta-500 to-cyan-500 rounded-lg font-medium text-lg"
              >
                Map your resonance
              </button>
            </div>
          )}

          {/* Stage 4: RESONANCE */}
          {currentStage === 3 && (
            <div className="max-w-3xl w-full space-y-8 text-center">
              <h1 className="text-5xl font-light mb-8">
                Your <span className="text-green-400">resonance</span> web
              </h1>

              {/* Resonance web visualization */}
              <div className="relative w-96 h-96 mx-auto">
                <svg className="w-full h-full" viewBox="0 0 200 200">
                  {/* Platform nodes */}
                  {seedData.platforms.map((platform, idx) => {
                    const angle = (idx / seedData.platforms.length) * Math.PI * 2 - Math.PI / 2;
                    const x = 100 + Math.cos(angle) * 70;
                    const y = 100 + Math.sin(angle) * 70;
                    return (
                      <g key={platform}>
                        <motion.line
                          x1="100"
                          y1="100"
                          x2={x}
                          y2={y}
                          stroke="#00fff6"
                          strokeWidth="1"
                          strokeOpacity="0.3"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: idx * 0.2, duration: 0.5 }}
                        />
                        <motion.circle
                          cx={x}
                          cy={y}
                          r="8"
                          fill="#00fff6"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: idx * 0.2 + 0.3, duration: 0.3 }}
                        />
                        <text x={x} y={y + 20} textAnchor="middle" fill="white" fontSize="8">
                          {platform}
                        </text>
                      </g>
                    );
                  })}
                  {/* Center node (you) */}
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="15"
                    fill="url(#centerGradient)"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <defs>
                    <radialGradient id="centerGradient">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#00fff6" />
                    </radialGradient>
                  </defs>
                </svg>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Approximate follower count (all platforms)</label>
                  <input
                    type="number"
                    placeholder="10000"
                    value={seedData.followers || ''}
                    onChange={e => setSeedData(prev => ({ ...prev, followers: parseInt(e.target.value) || 0 }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-cyan-400 focus:outline-none transition-colors text-center"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Average engagement rate (%)</label>
                  <input
                    type="number"
                    placeholder="3.5"
                    step="0.1"
                    value={seedData.engagementRate || ''}
                    onChange={e => setSeedData(prev => ({ ...prev, engagementRate: parseFloat(e.target.value) || 0 }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-cyan-400 focus:outline-none transition-colors text-center"
                  />
                </div>
              </div>

              <button
                onClick={advanceStage}
                className="mt-8 px-8 py-4 bg-gradient-to-r from-green-500 to-cyan-500 rounded-lg font-medium text-lg"
              >
                Compute your strategy
              </button>
            </div>
          )}

          {/* Stage 5: STRATEGY */}
          {currentStage === 4 && (
            <div className="max-w-3xl w-full space-y-8">
              <h1 className="text-5xl font-light text-center mb-8">
                Your <span className="text-yellow-400">strategy</span> materializes
              </h1>

              <div className="grid grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white/5 border border-white/10 rounded-lg p-6"
                >
                  <h3 className="text-sm text-gray-400 mb-2">Archetype</h3>
                  <p className="text-2xl font-bold text-yellow-400">
                    {twinMetrics.phi > 7.6901 ? 'Thought Leader' :
                     seedData.toneEducational > 0.6 ? 'Educator' :
                     seedData.toneAuthentic > 0.7 ? 'Authentic Voice' :
                     'Emerging Voice'}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white/5 border border-white/10 rounded-lg p-6"
                >
                  <h3 className="text-sm text-gray-400 mb-2">Optimal Cadence</h3>
                  <p className="text-2xl font-bold text-cyan-400">
                    {Math.round(5 + twinMetrics.lambda * 10)} posts/week
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-white/5 border border-white/10 rounded-lg p-6"
                >
                  <h3 className="text-sm text-gray-400 mb-2">Virality Path</h3>
                  <p className="text-lg font-medium text-magenta-400">
                    {seedData.toneAuthentic > 0.6 ? 'Authentic Storytelling' : 'Value Delivery'}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-white/5 border border-white/10 rounded-lg p-6"
                >
                  <h3 className="text-sm text-gray-400 mb-2">Priority Platform</h3>
                  <p className="text-2xl font-bold text-green-400">
                    {seedData.platforms[0] || 'twitter'}
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="bg-gradient-to-r from-cyan-500/10 to-magenta-500/10 border border-white/10 rounded-lg p-6 text-center"
              >
                <h3 className="text-sm text-gray-400 mb-2">Value Proposition</h3>
                <p className="text-xl font-medium">
                  {twinMetrics.emergence > 6 ? 'Transformative insights that change perspectives' :
                   twinMetrics.xi > 50 ? 'High-value content that drives results' :
                   'Unique perspective in ' + (seedData.niche || 'your domain')}
                </p>
              </motion.div>

              <button
                onClick={advanceStage}
                className="w-full py-4 bg-gradient-to-r from-yellow-500 to-magenta-500 rounded-lg font-medium text-lg"
              >
                Reveal your financial field
              </button>
            </div>
          )}

          {/* Stage 6: FINANCIAL */}
          {currentStage === 5 && (
            <div className="max-w-3xl w-full space-y-8">
              <h1 className="text-5xl font-light text-center mb-8">
                Your <span className="text-green-400">revenue field</span> forms
              </h1>

              <div className="space-y-4">
                <label className="block text-sm text-gray-400 mb-2 text-center">
                  Current monthly revenue (approximate)
                </label>
                <input
                  type="number"
                  placeholder="1000"
                  value={seedData.currentRevenue || ''}
                  onChange={e => setSeedData(prev => ({ ...prev, currentRevenue: parseInt(e.target.value) || 0 }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-green-400 focus:outline-none transition-colors text-center text-2xl"
                />
              </div>

              {/* Financial projection visualization */}
              <div className="relative h-64 bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  {/* Projection curve */}
                  <motion.path
                    d={`M 0 180 Q 100 ${180 - twinMetrics.xi}, 200 ${150 - twinMetrics.xi * 0.5}, 400 ${100 - twinMetrics.emergence * 5}`}
                    fill="none"
                    stroke="url(#financeGradient)"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2 }}
                  />
                  <defs>
                    <linearGradient id="financeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22c55e" />
                      <stop offset="100%" stopColor="#00fff6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute bottom-2 left-2 text-xs text-gray-500">
                  Π_fin = d/dτ (revenue_field + sponsor_curvature)
                </div>
                <div className="absolute top-2 right-2 text-sm text-green-400">
                  Projected: ${Math.round((seedData.currentRevenue || 1000) * (1 + twinMetrics.xi / 50))}/mo
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-400">
                    {Math.round(twinMetrics.xi)}%
                  </div>
                  <div className="text-xs text-gray-400">Growth Potential</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-cyan-400">
                    {Math.round(twinMetrics.lambda * 100)}%
                  </div>
                  <div className="text-xs text-gray-400">Stability Index</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-magenta-400">
                    {Math.round((1 - twinMetrics.gamma) * 100)}%
                  </div>
                  <div className="text-xs text-gray-400">Freedom Index</div>
                </div>
              </div>

              <button
                onClick={advanceStage}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-cyan-500 rounded-lg font-medium text-lg"
              >
                Activate your attractor field
              </button>
            </div>
          )}

          {/* Stage 7: ATTRACTOR */}
          {currentStage === 6 && (
            <div className="max-w-3xl w-full space-y-8 text-center">
              <motion.h1
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                className="text-5xl font-light mb-4"
              >
                Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-magenta-400">attractor field</span> is active
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xl text-gray-400"
              >
                A_attractor &gt; threshold
              </motion.p>

              {/* Final twin visualization */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, duration: 1, type: 'spring' }}
                className="relative w-96 h-96 mx-auto"
              >
                {/* Pulsing rings */}
                {[1, 2, 3, 4].map((ring) => (
                  <motion.div
                    key={ring}
                    className="absolute inset-0 rounded-full border border-cyan-400/20"
                    style={{ transform: `scale(${1 + ring * 0.2})` }}
                    animate={{
                      scale: [1 + ring * 0.2, 1.1 + ring * 0.2, 1 + ring * 0.2],
                      opacity: [0.3, 0.1, 0.3]
                    }}
                    transition={{
                      duration: 2 + ring * 0.5,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />
                ))}

                {/* Center glow */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-32 h-32 rounded-full"
                    style={{
                      background: `radial-gradient(circle, rgba(0, 255, 246, 0.8) 0%, rgba(255, 0, 187, 0.5) 50%, transparent 70%)`,
                      boxShadow: '0 0 100px rgba(0, 255, 246, 0.5)'
                    }}
                  />
                </div>

                {/* Handle */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">
                    {seedData.handle || '@you'}
                  </span>
                </div>
              </motion.div>

              {/* Final metrics */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="grid grid-cols-5 gap-4"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">{(twinMetrics.lambda * 100).toFixed(0)}%</div>
                  <div className="text-xs text-gray-400">Λ</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-magenta-400">{twinMetrics.phi.toFixed(1)}</div>
                  <div className="text-xs text-gray-400">Φ</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400">{(twinMetrics.gamma * 100).toFixed(0)}%</div>
                  <div className="text-xs text-gray-400">Γ</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400">{twinMetrics.xi.toFixed(0)}</div>
                  <div className="text-xs text-gray-400">Ξ</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400">{twinMetrics.emergence.toFixed(1)}</div>
                  <div className="text-xs text-gray-400">E</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="space-y-4"
              >
                <p className="text-gray-400">
                  You didn&apos;t sign up. You emerged.
                </p>

                <button
                  onClick={() => window.location.href = '/dashboard'}
                  className="px-12 py-4 bg-gradient-to-r from-cyan-500 via-magenta-500 to-cyan-500 rounded-lg font-medium text-lg bg-[length:200%_100%] animate-pulse"
                >
                  Enter your field
                </button>
              </motion.div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
