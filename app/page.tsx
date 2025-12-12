'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navigation } from '@/components/ui/Navigation';
import { Footer } from '@/components/ui/Footer';

// Social proof data
const socialProof = {
  creators: '2,400+',
  avgGrowth: '340%',
  satisfaction: '94%',
};

const testimonials = [
  {
    quote: "Finally, a platform that treats creator growth like the physics problem it actually is.",
    author: "Sarah K.",
    role: "Tech Creator, 120K followers",
  },
  {
    quote: "I stopped chasing algorithms and let the attractor field do the work. 3x growth in 4 months.",
    author: "Marcus T.",
    role: "Finance Educator",
  },
  {
    quote: "The digital twin concept changed how I think about my entire content strategy.",
    author: "Priya M.",
    role: "Lifestyle & Wellness",
  },
];

export default function Home() {
  const [metrics, setMetrics] = useState({
    lambda: 0,
    phi: 0,
    gamma: 0.5,
    xi: 0,
    emergence: 0
  });

  useEffect(() => {
    // Animate metrics on load
    const interval = setInterval(() => {
      setMetrics(prev => ({
        lambda: Math.min(0.95, prev.lambda + 0.02),
        phi: Math.min(8.5, prev.phi + 0.17),
        gamma: Math.max(0.05, prev.gamma - 0.01),
        xi: (prev.lambda + 0.02) * (prev.phi + 0.17) / Math.max(0.05, prev.gamma - 0.01),
        emergence: ((prev.lambda + 0.02) * (prev.phi + 0.17) / Math.max(0.05, prev.gamma - 0.01)) * 0.3
      }));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <Navigation />

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 via-black to-magenta-900/10" />
        <div className="bg-grid absolute inset-0 opacity-30" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 text-center pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-light mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-magenta-400">
              Genesis
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-4">
            7D-CRSM Attractor Platform
          </p>

          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            We don&apos;t pitch to influencers. We architect an attractor field so powerful
            that creators gravitate in on their own.
          </p>

          {/* Live Metrics */}
          <div className="grid grid-cols-5 gap-4 mb-12 max-w-3xl mx-auto">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 rounded-lg p-4"
            >
              <div className="text-2xl font-bold text-cyan-400">
                {(metrics.lambda * 100).toFixed(0)}%
              </div>
              <div className="text-xs text-gray-500">Λ Coherence</div>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white/5 rounded-lg p-4"
            >
              <div className="text-2xl font-bold text-magenta-400">
                {metrics.phi.toFixed(1)}
              </div>
              <div className="text-xs text-gray-500">Φ Consciousness</div>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white/5 rounded-lg p-4"
            >
              <div className="text-2xl font-bold text-yellow-400">
                {(metrics.gamma * 100).toFixed(0)}%
              </div>
              <div className="text-xs text-gray-500">Γ Friction</div>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white/5 rounded-lg p-4"
            >
              <div className="text-2xl font-bold text-green-400">
                {metrics.xi.toFixed(0)}
              </div>
              <div className="text-xs text-gray-500">Ξ Efficiency</div>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-white/5 rounded-lg p-4"
            >
              <div className="text-2xl font-bold text-purple-400">
                {metrics.emergence.toFixed(1)}
              </div>
              <div className="text-xs text-gray-500">E Emergence</div>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link
              href="/onboard"
              className="inline-block px-12 py-4 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-lg font-medium text-lg hover:opacity-90 transition-opacity"
            >
              Enter the field
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 text-sm text-gray-600"
          >
            A_attractor = ∮ Ξ dτ · Λ · S · F − Γ + N_nonlocal
          </motion.p>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light text-center mb-16">
            The platform is an <span className="text-cyan-400">organism</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-lg p-8"
            >
              <div className="text-4xl mb-4">Ξ</div>
              <h3 className="text-xl font-medium mb-2">Digital Twin</h3>
              <p className="text-gray-400">
                See yourself rendered in 7D curvature. Your potential, patterns,
                and resonance field — all visible.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-lg p-8"
            >
              <div className="text-4xl mb-4">N</div>
              <h3 className="text-xl font-medium mb-2">Non-Local Propagation</h3>
              <p className="text-gray-400">
                Be everywhere at once. Your presence spreads across platforms
                without you posting more.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-lg p-8"
            >
              <div className="text-4xl mb-4">∞</div>
              <h3 className="text-xl font-medium mb-2">Financial Infinity</h3>
              <p className="text-gray-400">
                Revenue emerges automatically. Not monetization tools —
                a self-sustaining financial field.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-lg p-8"
            >
              <div className="text-4xl mb-4">Λ</div>
              <h3 className="text-xl font-medium mb-2">Coherence Rising</h3>
              <p className="text-gray-400">
                Growth feels inevitable. Not followers — a feeling of
                alignment and momentum.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-lg p-8"
            >
              <div className="text-4xl mb-4">Γ↓</div>
              <h3 className="text-xl font-medium mb-2">Friction Dissolving</h3>
              <p className="text-gray-400">
                Stress reduces automatically. The system heals through
                phase conjugation: E → E⁻¹.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-lg p-8"
            >
              <div className="text-4xl mb-4">A</div>
              <h3 className="text-xl font-medium mb-2">Attractor Field</h3>
              <p className="text-gray-400">
                The platform pulls you in. Not marketing — gravitational
                field dynamics.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="relative py-16 px-4 sm:px-8 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                {socialProof.creators}
              </div>
              <div className="text-sm text-gray-500">Creators in the field</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                {socialProof.avgGrowth}
              </div>
              <div className="text-sm text-gray-500">Avg. growth in 6 months</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                {socialProof.satisfaction}
              </div>
              <div className="text-sm text-gray-500">Satisfaction rate</div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <p className="text-gray-300 mb-4 italic">&quot;{testimonial.quote}&quot;</p>
                <div>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Field Equation */}
      <section className="relative py-24 px-4 sm:px-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 mb-4">The governing equation</p>
          <div className="text-lg sm:text-2xl md:text-3xl font-mono text-cyan-400 mb-8 overflow-x-auto">
            A = ∮ Ξ dτ · Λ · S · F − Γ + N
          </div>
          <p className="text-gray-400 mb-8">
            When |∂μ A_attractor| &gt; |∂μ user_resistance|, creators enter the field.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/demo"
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Try Free Demo
            </Link>
            <Link
              href="/calculator"
              className="px-8 py-3 border border-white/20 rounded-lg font-medium hover:bg-white/5 transition-colors"
            >
              Calculate Your Field
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
