import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Home, Building2, Trees, Crown, Search, Shield, Handshake, TrendingUp } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a340cd97_generated_be827e50.png";

const TYPES = [
  { title: "Residential", desc: "Houses & villas, apartments & condos, townhouses, and luxury estates in prime Conroe and Montgomery County locations.", icon: Home, path: "/buy/residential", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a340cd97_generated_be827e50.png" },
  { title: "Commercial", desc: "Strategically located office spaces, retail shops & malls, hotels & resorts, and warehouses across Montgomery County.", icon: Building2, path: "/buy/commercial", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/d2080747c_generated_5dcc8f75.png" },
  { title: "Land & Development", desc: "Residential, commercial, agricultural, and mixed-use land for investors and developers in Conroe, Willis, and The Woodlands.", icon: Trees, path: "/buy/land-development", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/67cb38607_generated_29381f9f.png" },
  { title: "Luxury Estates", desc: "Premium waterfront and custom-built estate properties for discerning buyers seeking the finest homes in Texas.", icon: Crown, path: "/buy/luxury", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/4aef72bdf_generated_0bf96dca.png" },
];

const PROCESS = [
  { icon: Search, title: "Share Preferences", desc: "Tell us what you're looking for — location, size, budget, and lifestyle." },
  { icon: Shield, title: "Guided Tours", desc: "Our agents guide you through listings and tours every step of the way." },
  { icon: Handshake, title: "Offer & Negotiation", desc: "We handle offers and negotiations to secure the best possible deal." },
  { icon: TrendingUp, title: "Close & Move In", desc: "We manage all the paperwork so you enjoy a smooth, stress-free process." },
];

export default function Buy() {
  return (
    <div className="bg-onyx">
      <PageHero title="Properties" subtitle="Find your ideal home in Conroe, Willis, and across Montgomery County, Texas" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">The Collection</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Every Property Tells a Story</h2>
            <p className="text-alabaster/50 leading-relaxed">Golden Cross Realty takes pride in connecting clients with properties that truly match their lifestyle and needs. From first-time buyers to seasoned investors, we guide each step with care and local market insight across Conroe, Willis, Montgomery, The Woodlands, and surrounding Texas communities.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TYPES.map((type, i) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link to={type.path} className="group block relative overflow-hidden h-[400px]">
                  <img src={type.img} alt={type.title} className="w-full h-full object-cover lume-shift" />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx/90 via-onyx/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <type.icon className="w-6 h-6 text-gold mb-3" />
                    <h3 className="font-heading text-3xl text-alabaster font-semibold mb-2 group-hover:text-gold transition-colors">{type.title}</h3>
                    <p className="text-alabaster/50 text-sm mb-4">{type.desc}</p>
                    <span className="inline-flex items-center gap-2 text-gold text-sm">
                      View More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">The Journey</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">How We Guide You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {PROCESS.map((step, i) => (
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
                <p className="text-gold/50 text-xs mb-2">0{i + 1}</p>
                <h3 className="font-heading text-2xl text-alabaster mb-3">{step.title}</h3>
                <p className="text-alabaster/40 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Ready to Find Your Property?</h2>
          <p className="text-alabaster/50 max-w-lg mx-auto mb-10">Let our team match you with the perfect home, investment, or land across Montgomery County.</p>
          <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block">Talk to an Agent</Link>
        </div>
      </section>
    </div>
  );
}