'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navigation } from '@/components/ui/Navigation';
import { Footer } from '@/components/ui/Footer';

interface PlatformData {
  platform: string;
  followers: number;
  likes: number;
  comments: number;
  shares: number;
  posts: number;
}

const platformTemplates: Record<string, { icon: string; avgRate: number; weight: number }> = {
  instagram: { icon: '📸', avgRate: 3.5, weight: 1.0 },
  tiktok: { icon: '🎵', avgRate: 5.5, weight: 0.8 },
  twitter: { icon: '🐦', avgRate: 1.5, weight: 1.2 },
  youtube: { icon: '📺', avgRate: 4.0, weight: 1.5 },
  linkedin: { icon: '💼', avgRate: 2.5, weight: 1.3 },
  threads: { icon: '🧵', avgRate: 2.0, weight: 0.9 },
};

export default function EngagementCalculatorPage() {
  const [platforms, setPlatforms] = useState<PlatformData[]>([
    { platform: 'instagram', followers: 10000, likes: 350, comments: 25, shares: 15, posts: 10 },
  ]);

  const addPlatform = () => {
    const availablePlatforms = Object.keys(platformTemplates).filter(
      p => !platforms.find(existing => existing.platform === p)
    );
    if (availablePlatforms.length > 0) {
      setPlatforms([...platforms, {
        platform: availablePlatforms[0],
        followers: 1000,
        likes: 50,
        comments: 5,
        shares: 2,
        posts: 10,
      }]);
    }
  };

  const removePlatform = (index: number) => {
    setPlatforms(platforms.filter((_, i) => i !== index));
  };

  const updatePlatform = (index: number, field: keyof PlatformData, value: number | string) => {
    const updated = [...platforms];
    updated[index] = { ...updated[index], [field]: value };
    setPlatforms(updated);
  };

  const results = useMemo(() => {
    const platformResults = platforms.map(p => {
      const totalEngagement = p.likes + (p.comments * 2) + (p.shares * 3);
      const avgEngagementPerPost = totalEngagement / Math.max(p.posts, 1);
      const engagementRate = (avgEngagementPerPost / Math.max(p.followers, 1)) * 100;
      const template = platformTemplates[p.platform];
      const performanceVsAvg = engagementRate / template.avgRate;

      return {
        ...p,
        totalEngagement,
        avgEngagementPerPost,
        engagementRate,
        performanceVsAvg,
        weight: template.weight,
      };
    });

    // Calculate weighted average
    const totalWeight = platformResults.reduce((sum, p) => sum + p.weight * p.followers, 0);
    const weightedRate = platformResults.reduce(
      (sum, p) => sum + p.engagementRate * p.weight * p.followers,
      0
    ) / Math.max(totalWeight, 1);

    // Calculate Lambda (coherence) proxy
    const rateVariance = platformResults.length > 1
      ? Math.sqrt(platformResults.reduce((sum, p) =>
          sum + Math.pow(p.engagementRate - weightedRate, 2), 0) / platformResults.length)
      : 0;
    const lambda = Math.max(0, 1 - (rateVariance / 5));

    // Quality score
    const qualityScore = (weightedRate / 5) * lambda * 100;

    return {
      platformResults,
      weightedRate,
      lambda,
      qualityScore,
      totalFollowers: platforms.reduce((sum, p) => sum + p.followers, 0),
      totalEngagement: platformResults.reduce((sum, p) => sum + p.totalEngagement, 0),
    };
  }, [platforms]);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      <main className="pt-20 pb-16">
        {/* Hero */}
        <section className="px-4 sm:px-6 py-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link href="/tools" className="text-sm text-gray-500 hover:text-white mb-4 inline-block">
              ← Back to Tools
            </Link>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              Engagement Rate <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Calculator</span>
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto">
              Calculate your true engagement rate across all platforms with weighted averaging
              and see how it maps to your CRSM7D coherence (Λ).
            </p>
          </motion.div>
        </section>

        <div className="px-4 sm:px-6 max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Input Section */}
            <div className="lg:col-span-3 space-y-4">
              {platforms.map((platform, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{platformTemplates[platform.platform]?.icon}</span>
                      <select
                        value={platform.platform}
                        onChange={(e) => updatePlatform(index, 'platform', e.target.value)}
                        className="bg-transparent border-none text-lg font-medium capitalize appearance-none cursor-pointer"
                      >
                        {Object.keys(platformTemplates).map(p => (
                          <option key={p} value={p} className="bg-black capitalize">{p}</option>
                        ))}
                      </select>
                    </div>
                    {platforms.length > 1 && (
                      <button
                        onClick={() => removePlatform(index)}
                        className="text-gray-500 hover:text-red-400 transition-colors"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    <InputField
                      label="Followers"
                      value={platform.followers}
                      onChange={(v) => updatePlatform(index, 'followers', v)}
                    />
                    <InputField
                      label="Avg Likes"
                      value={platform.likes}
                      onChange={(v) => updatePlatform(index, 'likes', v)}
                    />
                    <InputField
                      label="Avg Comments"
                      value={platform.comments}
                      onChange={(v) => updatePlatform(index, 'comments', v)}
                    />
                    <InputField
                      label="Avg Shares"
                      value={platform.shares}
                      onChange={(v) => updatePlatform(index, 'shares', v)}
                    />
                    <InputField
                      label="Posts (sample)"
                      value={platform.posts}
                      onChange={(v) => updatePlatform(index, 'posts', v)}
                    />
                  </div>

                  {/* Individual Platform Result */}
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-sm text-gray-400">Engagement Rate:</span>
                      <span className="ml-2 text-lg font-bold text-cyan-400">
                        {results.platformResults[index]?.engagementRate.toFixed(2)}%
                      </span>
                    </div>
                    <div className={`text-sm ${
                      results.platformResults[index]?.performanceVsAvg >= 1
                        ? 'text-green-400'
                        : 'text-yellow-400'
                    }`}>
                      {results.platformResults[index]?.performanceVsAvg >= 1 ? '↑' : '↓'}
                      {' '}
                      {((results.platformResults[index]?.performanceVsAvg - 1) * 100).toFixed(0)}%
                      {' '}vs avg
                    </div>
                  </div>
                </motion.div>
              ))}

              {platforms.length < Object.keys(platformTemplates).length && (
                <button
                  onClick={addPlatform}
                  className="w-full p-4 border border-dashed border-white/20 rounded-xl text-gray-400 hover:border-white/40 hover:text-white transition-colors"
                >
                  + Add Another Platform
                </button>
              )}
            </div>

            {/* Results Section */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-gradient-to-br from-cyan-500/10 to-fuchsia-500/10 border border-white/10 rounded-xl p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-6">Your Results</h2>

                {/* Main Metric */}
                <div className="text-center mb-6">
                  <p className="text-sm text-gray-400 mb-2">Weighted Engagement Rate</p>
                  <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                    {results.weightedRate.toFixed(2)}%
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-gray-400">Total Followers</span>
                    <span className="font-bold">{results.totalFollowers.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-gray-400">Total Engagement</span>
                    <span className="font-bold">{results.totalEngagement.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-gray-400">Coherence (Λ)</span>
                    <span className="font-bold text-cyan-400">{results.lambda.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-400">Quality Score</span>
                    <span className={`font-bold ${
                      results.qualityScore >= 70 ? 'text-green-400' :
                      results.qualityScore >= 40 ? 'text-yellow-400' :
                      'text-red-400'
                    }`}>
                      {results.qualityScore.toFixed(0)}/100
                    </span>
                  </div>
                </div>

                {/* Interpretation */}
                <div className="mt-6 p-4 bg-white/5 rounded-lg">
                  <p className="text-sm text-gray-400">
                    {results.weightedRate >= 5
                      ? "Excellent engagement! Your audience is highly responsive. Consider monetization strategies."
                      : results.weightedRate >= 3
                      ? "Good engagement rate. Focus on consistency to boost coherence (Λ)."
                      : results.weightedRate >= 1
                      ? "Average engagement. Try deeper content to increase resonance."
                      : "Low engagement. Consider niche refinement or posting frequency adjustments."
                    }
                  </p>
                </div>

                {/* CTA */}
                <Link
                  href="/calculator"
                  className="block mt-6 w-full py-3 text-center bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  See Full Growth Projection
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <section className="px-4 sm:px-6 py-12 mt-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">
              How We Calculate Engagement
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <h3 className="font-medium mb-2 text-cyan-400">Weighted Formula</h3>
                <p className="text-sm text-gray-400">
                  Likes × 1 + Comments × 2 + Shares × 3, divided by followers.
                  Comments and shares indicate deeper engagement.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <h3 className="font-medium mb-2 text-fuchsia-400">Platform Weights</h3>
                <p className="text-sm text-gray-400">
                  Different platforms have different baseline rates.
                  We weight by platform and follower count for accuracy.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <h3 className="font-medium mb-2 text-purple-400">Coherence (Λ)</h3>
                <p className="text-sm text-gray-400">
                  Measures consistency across platforms. Lower variance = higher coherence = stronger field.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label className="text-xs text-gray-500 block mb-1">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:border-cyan-500 focus:outline-none"
      />
    </div>
  );
}
