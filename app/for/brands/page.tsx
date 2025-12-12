'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navigation } from '@/components/ui/Navigation';
import { Footer } from '@/components/ui/Footer';

const brandBenefits = [
  {
    title: "Find High-Coherence Creators",
    description: "Match with creators whose Λ (coherence) aligns with your brand values. No more guessing—see field compatibility scores.",
    metric: "Λ-match",
    icon: "🎯",
  },
  {
    title: "Predict Campaign Performance",
    description: "Use Ξ (negentropic efficiency) to forecast reach and engagement before you spend. Data-driven influencer selection.",
    metric: "Ξ-forecast",
    icon: "📊",
  },
  {
    title: "Non-Local Brand Propagation",
    description: "Your message spreads across platforms simultaneously through creator networks. N_nonlocal amplifies impact.",
    metric: "N_nonlocal",
    icon: "🌐",
  },
  {
    title: "Measure True Resonance",
    description: "Go beyond impressions. Track actual audience resonance with your brand through Φ (consciousness) metrics.",
    metric: "Φ-resonance",
    icon: "💫",
  },
];

const useCases = [
  {
    industry: "Tech & SaaS",
    example: "Find creators with high Λ in technical niches, ensuring authentic product advocacy.",
    result: "3.2x higher conversion vs traditional influencer matching",
  },
  {
    industry: "CPG & Lifestyle",
    example: "Map brand identity to CRSM7D space and find creators with overlapping attractor basins.",
    result: "47% reduction in campaign waste",
  },
  {
    industry: "Finance & B2B",
    example: "Identify creators with high Φ (depth) over reach, driving qualified leads.",
    result: "2.8x improvement in lead quality",
  },
];

const metrics = [
  { label: "Creator Profiles Mapped", value: "847K+" },
  { label: "Brand Campaigns Optimized", value: "12,400" },
  { label: "Avg. ROI Improvement", value: "+156%" },
  { label: "Prediction Accuracy", value: "89.3%" },
];

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      {/* Hero */}
      <section className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-4 py-1 text-sm bg-cyan-500/20 text-cyan-400 rounded-full mb-6">
              For Brands & Advertisers
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
              Influencer Marketing,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Mathematically Optimized</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Stop gambling on follower counts. Genesis maps every creator to 7D field space,
              showing you exactly who will resonate with your audience—and why.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-xl font-medium text-lg hover:opacity-90 transition-opacity"
              >
                Schedule Demo
              </Link>
              <Link
                href="/demo"
                className="px-8 py-4 border border-white/20 rounded-xl font-medium text-lg hover:bg-white/5 transition-colors"
              >
                See Platform
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-8 px-4 sm:px-6 bg-white/5 border-y border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {metrics.map((metric, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                  {metric.value}
                </p>
                <p className="text-sm text-gray-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">
            Why Brands Choose Genesis
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Traditional influencer platforms show you vanity metrics.
            We show you field dynamics—the physics of influence.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {brandBenefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{benefit.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-lg">{benefit.title}</h3>
                      <span className="text-xs font-mono bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded">
                        {benefit.metric}
                      </span>
                    </div>
                    <p className="text-gray-400">{benefit.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
            Industry Applications
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {useCases.map((useCase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-black border border-white/10 rounded-2xl"
              >
                <h3 className="text-cyan-400 font-medium mb-3">{useCase.industry}</h3>
                <p className="text-gray-400 mb-4">{useCase.example}</p>
                <p className="text-green-400 font-medium">{useCase.result}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
            How Brand Matching Works
          </h2>
          <div className="space-y-8">
            {[
              { step: 1, title: "Map Your Brand", desc: "We encode your brand identity, values, and target audience into CRSM7D coordinates." },
              { step: 2, title: "Find Field Overlaps", desc: "Our algorithm identifies creators whose attractor fields naturally align with your brand's position." },
              { step: 3, title: "Predict Outcomes", desc: "Using Ξ and N_nonlocal metrics, we forecast campaign reach, engagement, and conversion." },
              { step: 4, title: "Measure Resonance", desc: "Post-campaign, track actual audience resonance vs predicted—continuously improving the model." },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-fuchsia-500 flex items-center justify-center font-bold">
                  {step.step}
                </div>
                <div>
                  <h3 className="font-medium text-lg mb-1">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 sm:p-12 bg-gradient-to-r from-cyan-500/10 to-fuchsia-500/10 border border-white/10 rounded-2xl text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to Optimize Your Influencer Strategy?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              See how Genesis can transform your creator partnerships with field-theoretic matching.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-xl font-medium text-lg hover:opacity-90 transition-opacity"
              >
                Request Enterprise Demo
              </Link>
              <Link
                href="/tools"
                className="px-8 py-4 border border-white/20 rounded-xl font-medium text-lg hover:bg-white/5 transition-colors"
              >
                Try Free Tools
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
