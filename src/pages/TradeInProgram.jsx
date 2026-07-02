import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Key, RefreshCw, Shield, CheckCircle } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-luxury.png";

const STEPS = [
  { icon: Home, title: "Get Your Home Valued", desc: "We provide a comprehensive market analysis of your current property to establish its value." },
  { icon: Key, title: "Find Your Dream Home", desc: "Start shopping for your new home with confidence, knowing your current property's worth." },
  { icon: RefreshCw, title: "Seamless Transition", desc: "Buy your new home before selling your current one. No temporary housing, no stress." },
  { icon: Shield, title: "Guided Every Step", desc: "Our team manages both transactions simultaneously for a smooth, stress-free experience." },
];

export default function TradeInProgram() {
  return (
    <div className="bg-onyx">
      <PageHero title="Trade In Program" subtitle="Buy your new home before selling your current one" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">The Bridge</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Move Forward, Not Sideways</h2>
            <p className="text-alabaster/50 leading-relaxed">The traditional buy-sell dilemma — needing to sell before you can buy — stops families from making their next move. Our Trade-In Program eliminates that barrier. Buy your dream home first, then sell your current one on your terms, with zero overlap stress.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                <p className="text-gold/50 text-xs mb-2">Step 0{i + 1}</p>
                <h3 className="font-heading text-2xl text-alabaster mb-3">{step.title}</h3>
                <p className="text-alabaster/40 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="font-heading text-3xl text-alabaster font-semibold mb-6">Benefits at a Glance</h3>
              <ul className="space-y-4">
                {[
                  "No need to move twice or find temporary housing",
                  "Make a stronger, non-contingent offer on your new home",
                  "Avoid the stress of selling under pressure",
                  "Dedicated team manages both transactions simultaneously",
                  "Guided with honesty, care, and lasting dedication",
                ].map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                    <span className="text-alabaster/60 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/[0.03] border border-white/5 p-10 text-center">
              <h3 className="font-heading text-3xl text-alabaster mb-4">Ready to Trade Up?</h3>
              <p className="text-alabaster/50 text-sm mb-8">Let's discuss how the Trade-In Program can work for your situation.</p>
              <Link to="/contact" className="bg-gold text-onyx px-8 py-3 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block font-medium">Talk to an Agent</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}