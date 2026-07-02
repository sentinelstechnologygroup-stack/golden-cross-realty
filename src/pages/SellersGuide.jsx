import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart3, Camera, Megaphone, FileText, Handshake, CheckCircle } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a66b8853_generated_e3b69091.png";

const STEPS = [
  { icon: BarChart3, title: "Market Analysis & Pricing", desc: "We provide a comprehensive comparative market analysis to determine the optimal listing price. Strategic pricing is the single most important factor in selling your property quickly and for top dollar." },
  { icon: Camera, title: "Staging & Photography", desc: "Professional staging consultation and high-end photography ensure your property makes the strongest possible first impression online and in person." },
  { icon: Megaphone, title: "Marketing & Exposure", desc: "Your property is listed across multiple platforms and promoted through targeted marketing campaigns to maximize visibility and attract qualified buyers." },
  { icon: FileText, title: "Showings & Open Houses", desc: "We manage all showing requests and host strategic open houses. Our goal is maximum exposure with minimum disruption to your life." },
  { icon: Handshake, title: "Offers & Negotiation", desc: "When offers come in, we analyze each one for strength, terms, and contingencies. Our expert negotiation ensures you get the best possible price and most favorable terms." },
  { icon: CheckCircle, title: "Closing & Beyond", desc: "We handle all the legal and financial paperwork so you can enjoy a smooth, stress-free process. Our transaction team ensures nothing falls through the cracks." },
];

export default function SellersGuide() {
  return (
    <div className="bg-onyx">
      <PageHero title="Seller's Guide" subtitle="Your complete guide to selling property in Texas" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">The Process</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Selling Made Simple</h2>
            <p className="text-alabaster/50 leading-relaxed">Thinking about selling? Golden Cross Realty guides you to sell your property quickly and smartly. We handle everything from pricing and marketing to negotiations, ensuring your property sells fast and at the best possible value.</p>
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
            <Link to="/free-home-evaluation" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block font-medium">Get Your Free Evaluation</Link>
          </div>
        </div>
      </section>
    </div>
  );
}