'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navigation } from '@/components/ui/Navigation';
import { Footer } from '@/components/ui/Footer';

const agencyFeatures = [
  {
    title: "Multi-Creator Portfolio Management",
    description: "Monitor all your managed creators' field dynamics in one dashboard. Track Λ, Φ, Γ across your entire roster.",
    icon: "📊",
  },
  {
    title: "White-Label Reports",
    description: "Generate beautiful, physics-backed growth reports for your clients. Show them the math behind the magic.",
    icon: "📄",
  },
  {
    title: "Predictive Casting",
    description: "Match the right creator to the right brand campaign using attractor field compatibility scores.",
    icon: "🎯",
  },
  {
    title: "Bulk Twin Creation",
    description: "Onboard entire creator rosters at once. API access for seamless integration with your existing tools.",
    icon: "⚡",
  },
  {
    title: "Revenue Attribution",
    description: "Track how τ∞ referral loops compound across your managed creators. See true network effects.",
    icon: "💰",
  },
  {
    title: "Decoherence Alerts",
    description: "Get notified when any creator's Γ spikes. Intervene before burnout or audience fatigue.",
    icon: "🚨",
  },
];

const pricingTiers = [
  {
    name: "Agency Starter",
    price: "$299",
    period: "/month",
    creators: "Up to 25 creators",
    features: [
      "Full CRSM7D analytics",
      "Monthly reports",
      "Basic brand matching",
      "Email support",
    ],
  },
  {
    name: "Agency Pro",
    price: "$799",
    period: "/month",
    creators: "Up to 100 creators",
    features: [
      "Everything in Starter",
      "White-label reports",
      "Advanced forecasting",
      "API access",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    creators: "Unlimited creators",
    features: [
      "Everything in Pro",
      "Custom integrations",
      "Dedicated success manager",
      "SLA guarantees",
      "On-site training",
    ],
  },
];

export default function AgenciesPage() {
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
            <span className="inline-block px-4 py-1 text-sm bg-purple-500/20 text-purple-400 rounded-full mb-6">
              For Talent Agencies & Management
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
              Manage Creator Portfolios<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">With Physics-Grade Precision</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Give your managed creators an unfair advantage. Track, optimize, and predict growth
              across your entire roster with 7D field dynamics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-xl font-medium text-lg hover:opacity-90 transition-opacity"
              >
                Get Agency Access
              </Link>
              <Link
                href="/demo"
                className="px-8 py-4 border border-white/20 rounded-xl font-medium text-lg hover:bg-white/5 transition-colors"
              >
                See Platform Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">
            Agency-Grade Tools
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Everything you need to scale creator management without losing the nuance.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {agencyFeatures.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-white/20 transition-colors"
              >
                <span className="text-3xl mb-4 block">{feature.icon}</span>
                <h3 className="font-medium text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
            Portfolio Dashboard Preview
          </h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden">
            <div className="grid grid-cols-4 gap-4 mb-6 text-sm font-medium text-gray-400 border-b border-white/10 pb-4">
              <div>Creator</div>
              <div>Λ (Coherence)</div>
              <div>Φ (Consciousness)</div>
              <div>Ξ (Efficiency)</div>
            </div>
            {[
              { name: "@techexplainer", lambda: 0.82, phi: 8.4, xi: 57.3, trend: "up" },
              { name: "@fitlifepro", lambda: 0.76, phi: 6.2, xi: 42.1, trend: "up" },
              { name: "@moneywise", lambda: 0.68, phi: 9.1, xi: 48.9, trend: "down" },
              { name: "@dailyvibes", lambda: 0.91, phi: 5.4, xi: 39.2, trend: "up" },
              { name: "@codemaster", lambda: 0.73, phi: 7.8, xi: 51.6, trend: "stable" },
            ].map((creator, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="grid grid-cols-4 gap-4 py-3 border-b border-white/5 items-center"
              >
                <div className="font-medium">{creator.name}</div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${creator.lambda * 100}%` }} />
                  </div>
                  <span className="text-sm text-gray-400">{creator.lambda.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-fuchsia-500 rounded-full" style={{ width: `${(creator.phi / 10) * 100}%` }} />
                  </div>
                  <span className="text-sm text-gray-400">{creator.phi.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-green-400">{creator.xi.toFixed(1)}</span>
                  <span className={creator.trend === 'up' ? 'text-green-400' : creator.trend === 'down' ? 'text-red-400' : 'text-gray-400'}>
                    {creator.trend === 'up' ? '↑' : creator.trend === 'down' ? '↓' : '→'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">
            Agency Pricing
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Scale your creator management with predictable pricing.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingTiers.map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl border ${
                  tier.popular
                    ? 'bg-gradient-to-b from-cyan-500/10 to-fuchsia-500/10 border-cyan-500/50'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                {tier.popular && (
                  <span className="inline-block px-3 py-1 text-xs bg-cyan-500/20 text-cyan-400 rounded-full mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold">{tier.price}</span>
                  <span className="text-gray-400">{tier.period}</span>
                </div>
                <p className="text-sm text-gray-400 mb-6">{tier.creators}</p>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <span className="text-green-400">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block w-full py-3 text-center rounded-lg font-medium transition-colors ${
                    tier.popular
                      ? 'bg-gradient-to-r from-cyan-500 to-fuchsia-500 hover:opacity-90'
                      : 'border border-white/20 hover:bg-white/5'
                  }`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 sm:p-12 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-white/10 rounded-2xl text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to Level Up Your Agency?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Join 340+ talent agencies using Genesis to manage and grow their creator portfolios.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-xl font-medium text-lg hover:opacity-90 transition-opacity"
              >
                Book Agency Demo
              </Link>
              <Link
                href="/demo"
                className="px-8 py-4 border border-white/20 rounded-xl font-medium text-lg hover:bg-white/5 transition-colors"
              >
                Try Individual Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
