import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Home, TrendingUp, Shield } from "lucide-react";
import { saveHomeEvaluation } from "@/lib/localSubmissions";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-commercial.png";

export default function FreeHomeEvaluation() {
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", phone: "", address: "", city: "", state: "TX", zip: "", property_type: "House", bedrooms: "", bathrooms: "", square_feet: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await saveHomeEvaluation({
        ...form,
        source_page: "Free Home Evaluation",
        bedrooms: form.bedrooms ? Number(form.bedrooms) : undefined,
        bathrooms: form.bathrooms ? Number(form.bathrooms) : undefined,
        square_feet: form.square_feet ? Number(form.square_feet) : undefined,
      });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="bg-onyx">
      <PageHero title="Free Home Evaluation" subtitle="Curious what your property is really worth?" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-3">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Property Details</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-8">Tell Us About Your Property</h2>

              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gold/10 border border-gold/30 p-10 text-center">
                  <CheckCircle className="w-12 h-12 text-gold mx-auto mb-4" />
                  <h3 className="font-heading text-2xl text-alabaster mb-2">Evaluation Requested</h3>
                  <p className="text-alabaster/50">Our team will prepare your personalized property valuation and reach out shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <input required placeholder="First Name *" value={form.first_name} onChange={update("first_name")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input required placeholder="Last Name *" value={form.last_name} onChange={update("last_name")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="email" placeholder="Email *" value={form.email} onChange={update("email")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input placeholder="Phone" value={form.phone} onChange={update("phone")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  </div>
                  <input required placeholder="Property Address *" value={form.address} onChange={update("address")} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  <div className="grid grid-cols-3 gap-4">
                    <input placeholder="City" value={form.city} onChange={update("city")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input placeholder="State" value={form.state} onChange={update("state")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input placeholder="ZIP" value={form.zip} onChange={update("zip")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  </div>
                  <select value={form.property_type} onChange={update("property_type")} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none">
                    {["House", "Apartment", "Condo", "Land", "Farm & Ranch"].map(t => <option key={t} value={t} className="bg-onyx">{t}</option>)}
                  </select>
                  <div className="grid grid-cols-3 gap-4">
                    <input type="number" placeholder="Bedrooms" value={form.bedrooms} onChange={update("bedrooms")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input type="number" placeholder="Bathrooms" value={form.bathrooms} onChange={update("bathrooms")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input type="number" placeholder="Sq Ft" value={form.square_feet} onChange={update("square_feet")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  </div>
                  <textarea rows={3} placeholder="Additional notes..." value={form.notes} onChange={update("notes")} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none resize-none" />
                  <p className="text-alabaster/20 text-xs">By submitting this form, you agree that Golden Cross Realty may use your information to respond to your inquiry. We respect your privacy — your details will never be sold or shared.</p>
                  <button type="submit" disabled={submitting} className="w-full bg-gold text-onyx py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors disabled:opacity-50 font-medium">
                    {submitting ? "Submitting..." : "Request My Free Evaluation"}
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white/[0.03] border border-white/5 p-8 sticky top-28">
                <h3 className="font-heading text-2xl text-alabaster mb-6">Why Our Evaluations Stand Out</h3>
                <div className="space-y-6">
                  {[
                    { icon: TrendingUp, title: "Accurate Valuation", desc: "We help homeowners find out the true value of their property." },
                    { icon: Home, title: "Local Expertise", desc: "Our agents know Conroe, Willis, and Montgomery County inside and out." },
                    { icon: Shield, title: "No Obligation", desc: "Get your valuation with zero pressure or commitment." },
                  ].map(item => (
                    <div key={item.title} className="flex gap-4">
                      <item.icon className="w-6 h-6 text-gold flex-shrink-0" />
                      <div>
                        <h4 className="text-alabaster font-heading text-lg mb-1">{item.title}</h4>
                        <p className="text-alabaster/40 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}