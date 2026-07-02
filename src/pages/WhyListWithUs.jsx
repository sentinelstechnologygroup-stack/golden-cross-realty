import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, TrendingUp, Camera, Globe, Users, BarChart3, Award, Heart, Send } from "lucide-react";
import { saveHomeEvaluation } from "@/lib/localSubmissions";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-residential.png";

const BENEFITS = [
  { icon: TrendingUp, title: "Right Price, Best Terms", desc: "We assist sellers in marketing and purchasing property at the right price and on the best terms." },
  { icon: Camera, title: "Professional Marketing", desc: "High-end photography and broad listing exposure to attract qualified, motivated buyers." },
  { icon: Globe, title: "Maximum Exposure", desc: "Your property listed across multiple platforms with targeted marketing campaigns." },
  { icon: Users, title: "Dedicated Team", desc: "A passionate, faith-driven team committed to serving your family with honesty and care." },
  { icon: BarChart3, title: "Local Market Expertise", desc: "Deep knowledge of Conroe, Willis, Montgomery, and The Woodlands real estate markets." },
  { icon: Heart, title: "Trust & Integrity", desc: "Building long-term relationships rooted in trust, faith-based values, and exceptional results." },
];

export default function WhyListWithUs() {
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", phone: "", address: "", property_type: "House" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await saveHomeEvaluation({ ...form, source_page: "Why List With Us" });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-onyx">
      <PageHero title="Why List With Us" subtitle="Discover what makes Golden Cross Realty the trusted choice for sellers" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Free Evaluation</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-6">Get Your Personalized Property Evaluation</h2>

              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gold/10 border border-gold/30 p-10 text-center">
                  <CheckCircle className="w-12 h-12 text-gold mx-auto mb-4" />
                  <h3 className="font-heading text-2xl text-alabaster mb-2">Request Received</h3>
                  <p className="text-alabaster/50">We'll deliver your personalized evaluation soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <input required placeholder="First Name *" value={form.first_name} onChange={e => setForm({...form, first_name: e.target.value})} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input required placeholder="Last Name *" value={form.last_name} onChange={e => setForm({...form, last_name: e.target.value})} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  </div>
                  <input required type="email" placeholder="Email *" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  <input required placeholder="Property Address *" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  <select value={form.property_type} onChange={e => setForm({...form, property_type: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none">
                    {["House", "Apartment", "Condo", "Land", "Farm & Ranch"].map(t => <option key={t} value={t} className="bg-onyx">{t}</option>)}
                  </select>
                  <p className="text-alabaster/20 text-xs">By submitting this form, you agree that Golden Cross Realty may use your information to respond to your inquiry.</p>
                  <button type="submit" disabled={submitting} className="w-full bg-gold text-onyx py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors disabled:opacity-50 font-medium">
                    {submitting ? "Submitting..." : "Get My Evaluation"}
                  </button>
                </form>
              )}
            </div>

            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">The Golden Cross Difference</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-8">Why Sellers Choose Us</h2>
              <p className="text-alabaster/50 mb-8 leading-relaxed">Golden Cross Realty helps homeowners find out the value of their property and guides you to sell quickly and smartly. We handle everything from pricing and marketing to negotiations, ensuring your property sells fast and at the best possible value.</p>
              <div className="space-y-6">
                {BENEFITS.map(b => (
                  <div key={b.title} className="flex gap-4">
                    <b.icon className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-alabaster font-heading text-lg mb-1">{b.title}</h4>
                      <p className="text-alabaster/40 text-sm">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}