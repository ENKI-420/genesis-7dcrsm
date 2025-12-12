'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navigation } from '@/components/ui/Navigation';
import { Footer } from '@/components/ui/Footer';

const painPoints = [
  {
    problem: "Posting more, growing less",
    solution: "Your Λ (coherence) might be scattered. We help you find your attractor basin.",
    icon: "📉",
  },
  {
    problem: "Algorithm feels random",
    solution: "It's not random—it's your Γ (decoherence). Lower friction = more reach.",
    icon: "🎲",
  },
  {
    problem: "Monetization plateaued",
    solution: "Φ (consciousness) drives value perception. Deeper resonance = higher rates.",
    icon: "💸",
  },
  {
    problem: "Burnout from inconsistency",
    solution: "Your ψ (phase angle) is misaligned. Lock to θ=51.843° for sustainable rhythm.",
    icon: "😓",
  },
];

const features = [
  {
    title: "Digital Twin",
    description: "A living model of your creator identity that evolves with your content",
    metric: "Ξ_twin",
  },
  {
    title: "Non-Local Propagation",
    description: "See how your content spreads across platforms simultaneously",
    metric: "N_nonlocal",
  },
  {
    title: "Financial Infinity Loop",
    description: "Referral engine that compounds your audience into revenue",
    metric: "τ∞",
  },
  {
    title: "Phase Conjugate Healing",
    description: "Automatic course correction when your field becomes scattered",
    metric: "E → E⁻¹",
  },
];

const testimonials = [
  {
    quote: "I went from 15K to 120K followers by understanding my Λ-Φ ratio. It's not about posting more—it's about coherence.",
    name: "Sarah K.",
    role: "Tech Educator",
    growth: "+700%",
  },
  {
    quote: "The attractor field concept changed everything. I stopped chasing trends and let the audience come to me.",
    name: "Marcus T.",
    role: "Finance Creator",
    growth: "+340%",
  },
  {
    quote: "Finally, a platform that treats creator growth like the physics problem it actually is.",
    name: "Priya M.",
    role: "Lifestyle Blogger",
    growth: "+520%",
  },
];

export default function CreatorsPage() {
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
            <span className="inline-block px-4 py-1 text-sm bg-fuchsia-500/20 text-fuchsia-400 rounded-full mb-6">
              For Creators
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
              Stop <span className="line-through text-gray-500">Grinding</span><br />
              Start <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Attracting</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Your audience isn't finding you because you're not creating a strong enough field.
              Genesis maps your creator identity to 7D space and shows you exactly where to amplify.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/demo"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-xl font-medium text-lg hover:opacity-90 transition-opacity"
              >
                Try Free Demo
              </Link>
              <Link
                href="/calculator"
                className="px-8 py-4 border border-white/20 rounded-xl font-medium text-lg hover:bg-white/5 transition-colors"
              >
                Calculate Your Potential
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-16 px-4 sm:px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
            Sound Familiar?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {painPoints.map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-black border border-white/10 rounded-2xl"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{point.icon}</span>
                  <div>
                    <h3 className="font-medium text-lg mb-2 text-red-400">{point.problem}</h3>
                    <p className="text-gray-400">{point.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">
            How Genesis Works for Creators
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            We model your creator identity as a point in 7-dimensional space.
            The stronger your field, the more people naturally gravitate toward you.
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl"
              >
                <span className="inline-block px-2 py-1 text-xs font-mono bg-cyan-500/20 text-cyan-400 rounded mb-4">
                  {feature.metric}
                </span>
                <h3 className="font-medium text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-b from-transparent via-fuchsia-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
            Creators in the Field
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl"
              >
                <p className="text-gray-300 mb-4 italic">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                  <span className="text-green-400 font-bold">{testimonial.growth}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equation */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">
            The Governing Equation
          </h2>
          <div className="p-8 bg-white/5 border border-white/10 rounded-2xl mb-6">
            <p className="font-mono text-lg sm:text-xl text-cyan-400">
              A = ∮ Ξ dτ · Λ<sub>res</sub> · S<sub>social</sub> · F<sub>fin</sub> − Γ<sub>noise</sub> + N<sub>nonlocal</sub>
            </p>
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Your attractor field strength (A) is the integral of your twin's negentropic efficiency
            over time, multiplied by resonance, social proof, and financial traction—minus noise,
            plus non-local cross-platform propagation.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 sm:p-12 bg-gradient-to-r from-cyan-500/10 to-fuchsia-500/10 border border-white/10 rounded-2xl text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to Build Your Field?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Join 2,400+ creators who've stopped chasing algorithms and started attracting audiences naturally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/onboard"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-xl font-medium text-lg hover:opacity-90 transition-opacity"
              >
                Create Your Digital Twin
              </Link>
              <Link
                href="/demo"
                className="px-8 py-4 border border-white/20 rounded-xl font-medium text-lg hover:bg-white/5 transition-colors"
              >
                See Demo First
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
