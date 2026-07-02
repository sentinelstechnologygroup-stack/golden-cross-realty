import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { DollarSign, Search, Home, FileText, CheckCircle, Key } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/5a9de3f77_generated_5a357ab2.png";

const STEPS = [
  { icon: DollarSign, title: "Get Pre-Approved", desc: "Before you start looking, get pre-approved for a mortgage. This tells you how much you can afford and shows sellers you're a serious buyer. We can connect you with trusted local lenders." },
  { icon: Search, title: "Share Your Preferences", desc: "Just share your preferences with us, and our agents will guide you through listings and tours — every step of the way. We set up automated search alerts so you never miss a match." },
  { icon: Home, title: "Tour Properties", desc: "Visit homes that match your criteria. Your agent will point out pros, cons, and potential issues you might miss. We help you evaluate each property objectively." },
  { icon: FileText, title: "Make an Offer", desc: "Found the one? We'll craft a competitive offer based on comparable sales, market conditions, and your goals. Our negotiation skills are your biggest advantage." },
  { icon: CheckCircle, title: "Inspections & Paperwork", desc: "Our experts take care of all the legal and financial paperwork so you can enjoy a smooth, stress-free process. We coordinate inspections and protect your interests." },
  { icon: Key, title: "Close & Move In", desc: "At closing, you'll sign the final documents and receive the keys to your new home. We're with you through every signature and beyond." },
];

export default function BuyersGuide() {
  return (
    <div className="bg-onyx">
      <PageHero title="Buyer's Guide" subtitle="Your roadmap to confidently purchasing property in Texas" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Step by Step</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">The Buying Journey</h2>
            <p className="text-alabaster/50 leading-relaxed">At Golden Cross Realty, we specialize in guiding first-time buyers through the entire journey. From understanding market trends to navigating the closing process, our expert team provides personalized support to ensure your home-buying experience is smooth, transparent, and rewarding.</p>
          </div>

          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8 bg-white/[0.03] border border-white/5 p-8"
              >
                <div className="flex-shrink-0 w-16 h-16 border border-gold/30 flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-gold/50 text-xs mb-1">Step {i + 1}</p>
                  <h3 className="font-heading text-2xl text-alabaster mb-3">{step.title}</h3>
                  <p className="text-alabaster/50 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block font-medium">Start Your Journey</Link>
          </div>
        </div>
      </section>
    </div>
  );
}