import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart, Handshake, Shield, CheckCircle, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/88c50bd82_generated_7cd3b2c1.png";

const VALUES = [
  { icon: Heart, title: "Our Vision", desc: "To inspire confident homeownership through trust and expertise." },
  { icon: Handshake, title: "Our Mission", desc: "To guide every client toward their ideal property choice." },
  { icon: Shield, title: "Our Motto", desc: "To serve with honesty, care, and lasting dedication." },
];

const SERVICES = [
  { num: "01", title: "Property Buying Assistance", desc: "Helping you find and secure your perfect home in Conroe, Willis, or Montgomery County easily. From viewing to closing, we make every step simple and stress-free." },
  { num: "02", title: "Property Selling Services", desc: "Guiding you to sell your property quickly and smartly. We handle marketing, offers, and negotiations to get you the best deal." },
  { num: "03", title: "Real Estate Investment Advisory", desc: "Offering expert advice to grow your real estate wealth across Montgomery County and surrounding Texas communities. Our team helps you choose the right properties for lasting returns." },
  { num: "04", title: "Property Management Services", desc: "Managing your Conroe and Montgomery County properties with care and full transparency. From tenants to maintenance, we take care of every detail for you." },
];

export default function About() {
  return (
    <div className="bg-onyx">
      <PageHero title="About Us" subtitle="A trusted real estate company in Conroe, TX" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">About Golden Cross Realty</p>
              <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Guiding You Home</h2>
              <p className="text-alabaster/50 leading-relaxed mb-4">Golden Cross Realty is a real estate company in Texas. Our main goal is to assist sellers and buyers in marketing and purchasing property for the right price under the best terms.</p>
              <p className="text-alabaster/50 leading-relaxed mb-4">We help homeowners find out the value of their house or property. Ready to find yours? Golden Cross Realty takes pride in connecting clients with properties that truly match their lifestyle and needs.</p>
              <p className="text-alabaster/50 leading-relaxed mb-6">From first-time buyers to seasoned investors, we guide each step with care and market insight. Our focus is on building long-term relationships rooted in trust, local expertise, and exceptional results in the Willis, TX real estate market.</p>
              <div className="flex flex-wrap gap-6">
                {["Top Listed Property", "Simple Online Tour", "24/7 Support"].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    <span className="text-alabaster/60 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/[0.03] border border-white/5 p-8">
              <p className="font-heading text-6xl text-gold font-semibold mb-2">15+</p>
              <p className="text-alabaster/40 text-sm tracking-wider uppercase">Years of Experience</p>
              <p className="text-alabaster/50 text-sm mt-6 leading-relaxed">Serving Conroe, Willis, Montgomery, The Woodlands, and surrounding Texas communities with trust and dedication.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 border-y border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Values</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">Rooted in Values, Committed to Your Journey</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white/[0.03] border border-white/5 p-10 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 flex items-center justify-center">
                  <v.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-heading text-2xl text-alabaster mb-3">{v.title}</h3>
                <p className="text-alabaster/40 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Services</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">Tailored Real Estate Solutions for You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/5 p-8 flex gap-6"
              >
                <p className="text-gold/50 text-xs flex-shrink-0">{s.num}</p>
                <div>
                  <h3 className="font-heading text-xl text-alabaster mb-3">{s.title}</h3>
                  <p className="text-alabaster/40 text-sm">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-heading text-4xl text-alabaster font-semibold mb-6">Ready to find your perfect property?</h2>
          <p className="text-alabaster/50 max-w-lg mx-auto mb-10">Your dream home or investment in Montgomery County is just one step away.</p>
          <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-flex items-center gap-2">
            Talk to an Agent <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}