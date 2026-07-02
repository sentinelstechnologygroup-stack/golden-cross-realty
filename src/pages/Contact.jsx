import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/a70fb6c03_generated_38160a73.png";

export default function Contact() {
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", phone: "", type: "Buyer", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.entities.ContactSubmission.create({ ...form, source_page: "Contact" });
    setSubmitted(true);
    setSubmitting(false);
  };

  return (
    <div className="bg-onyx">
      <PageHero title="Contact Us" subtitle="Your dream home or investment is just one step away." image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Start a Conversation</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-8">Let's Talk</h2>

              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gold/10 border border-gold/30 p-10 text-center">
                  <CheckCircle className="w-12 h-12 text-gold mx-auto mb-4" />
                  <h3 className="font-heading text-2xl text-alabaster mb-2">Thank You</h3>
                  <p className="text-alabaster/50">A member of Golden Cross Realty will reach out shortly to guide you every step of the way.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">First Name *</label>
                      <input required value={form.first_name} onChange={e => setForm({...form, first_name: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">Last Name *</label>
                      <input required value={form.last_name} onChange={e => setForm({...form, last_name: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">Email *</label>
                    <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">Phone</label>
                    <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">Are you a Buyer or Seller? *</label>
                    <div className="flex gap-4">
                      {["Buyer", "Seller"].map(t => (
                        <button type="button" key={t} onClick={() => setForm({...form, type: t})} className={`px-6 py-3 text-sm border transition-all ${form.type === t ? "border-gold bg-gold/10 text-gold" : "border-white/10 text-alabaster/40 hover:border-white/20"}`}>{t}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">Message</label>
                    <textarea rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none transition-colors resize-none" />
                  </div>
                  <p className="text-alabaster/20 text-xs">By submitting this form, you agree that Golden Cross Realty may use your information to respond to your inquiry and send you updates by email, SMS, or phone. We respect your privacy — your details will never be sold or shared.</p>
                  <button type="submit" disabled={submitting} className="w-full bg-gold text-onyx py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors flex items-center justify-center gap-2 disabled:opacity-50 font-medium">
                    {submitting ? "Sending..." : <><Send className="w-4 h-4" /> Send Message</>}
                  </button>
                </form>
              )}
            </div>

            <div className="lg:pl-8">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Get in Touch</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-8">Contact Us</h2>
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-alabaster mb-1">3501 N Frazier St</p>
                    <p className="text-alabaster/50 text-sm">Conroe, TX 77303</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                  <a href="tel:9365370568" className="text-alabaster hover:text-gold transition-colors">(936) 537-0568</a>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                  <a href="mailto:Broker@GoldenCrossRealty.com" className="text-alabaster hover:text-gold transition-colors break-all">Broker@GoldenCrossRealty.com</a>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="w-5 h-5 text-gold flex-shrink-0" />
                  <p className="text-alabaster">Mon–Sat: 9:00 AM – 6:00 PM</p>
                </div>
              </div>

              <div className="aspect-video bg-white/[0.03] border border-white/5 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-gold/30 mx-auto mb-2" />
                  <p className="text-alabaster/30 text-sm">Conroe, TX</p>
                  <p className="text-alabaster/20 text-xs mt-1">Guiding You Home</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}