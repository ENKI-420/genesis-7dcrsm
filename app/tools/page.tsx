'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navigation } from '@/components/ui/Navigation';
import { Footer } from '@/components/ui/Footer';

const tools = [
  {
    title: 'Growth Calculator',
    description: 'Calculate your CRSM7D field metrics and see projected growth based on your current stats.',
    href: '/calculator',
    icon: '📊',
    tag: 'Popular',
  },
  {
    title: 'Field Visualizer',
    description: 'See your creator identity mapped to 7D space with real-time attractor field dynamics.',
    href: '/demo',
    icon: '🌐',
    tag: 'Interactive',
  },
  {
    title: 'Engagement Rate Calculator',
    description: 'Calculate your true engagement rate across platforms with weighted averaging.',
    href: '/tools/engagement',
    icon: '💬',
    tag: 'Free',
  },
  {
    title: 'Content Calendar Optimizer',
    description: 'Find your optimal posting times based on θ-lock phase alignment.',
    href: '/tools/calendar',
    icon: '📅',
    tag: 'Coming Soon',
  },
  {
    title: 'Niche Resonance Analyzer',
    description: 'Discover which niches have the strongest field overlap with your content.',
    href: '/tools/niche',
    icon: '🎯',
    tag: 'Coming Soon',
  },
  {
    title: 'Collaboration Matcher',
    description: 'Find creators with complementary Λ-Φ profiles for maximum cross-pollination.',
    href: '/tools/collab',
    icon: '🤝',
    tag: 'Coming Soon',
  },
];

const quickStats = [
  { label: 'Calculations Run', value: '1.2M+' },
  { label: 'Creators Analyzed', value: '340K' },
  { label: 'Avg. Accuracy', value: '89%' },
];

export default function ToolsPage() {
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
              Free <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Creator Tools</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              No signup required. Use these CRSM7D-powered tools to analyze, optimize,
              and grow your creator presence.
            </p>

            {/* Quick Stats */}
            <div className="flex justify-center gap-8 mb-12">
              {quickStats.map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Tools Grid */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={tool.href}
                  className={`block p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-white/20 transition-all h-full ${
                    tool.tag === 'Coming Soon' ? 'opacity-60 pointer-events-none' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{tool.icon}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      tool.tag === 'Popular' ? 'bg-cyan-500/20 text-cyan-400' :
                      tool.tag === 'Interactive' ? 'bg-fuchsia-500/20 text-fuchsia-400' :
                      tool.tag === 'Free' ? 'bg-green-500/20 text-green-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {tool.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-medium mb-2">{tool.title}</h3>
                  <p className="text-sm text-gray-400">{tool.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How Tools Work */}
        <section className="px-4 sm:px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">
              Powered by CRSM7D Field Theory
            </h2>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-2 text-cyan-400">The Science</h3>
                  <p className="text-sm text-gray-400">
                    Every creator exists as a point in 7-dimensional space: (Λ, Φ, Γ, τ, ε, ψ, Ω).
                    Our tools calculate your position and predict how your field will evolve.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2 text-fuchsia-400">The Formula</h3>
                  <p className="text-sm font-mono text-gray-400">
                    Ξ = (Λ × Φ) / Γ<br />
                    E = Ξ × Ω
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Where Ξ is negentropic efficiency and E is emergence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 sm:px-6">
          <div className="max-w-4xl mx-auto p-8 bg-gradient-to-r from-cyan-500/10 to-fuchsia-500/10 border border-white/10 rounded-2xl text-center">
            <h2 className="text-2xl font-bold mb-4">
              Want More Than Calculators?
            </h2>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              Create your Digital Twin for continuous field monitoring, real-time strategy,
              and active optimization—not just one-time calculations.
            </p>
            <Link
              href="/onboard"
              className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Create Your Digital Twin
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
