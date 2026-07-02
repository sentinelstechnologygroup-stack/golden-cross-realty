import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/5a9de3f77_generated_5a357ab2.png";

const SELL_LINKS = [
  { title: "Why List With Us", desc: "Discover what makes Golden Cross Realty the trusted choice for sellers.", path: "/why-list-with-us", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a66b8853_generated_e3b69091.png" },
  { title: "Free Home Evaluation", desc: "Find out the value of your house or property — free, no obligation.", path: "/free-home-evaluation", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a340cd97_generated_be827e50.png" },
  { title: "Sold Properties", desc: "See our recent successful closings across Montgomery County.", path: "/sold-properties", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/d2080747c_generated_5dcc8f75.png" },
];

export default function Sell() {
  return (
    <div className="bg-onyx">
      <PageHero title="Sell Your Property" subtitle="We guide you to sell quickly and smartly — at the right price, on the best terms." image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Selling Services</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Sell at the Right Price</h2>
            <p className="text-alabaster/50 leading-relaxed">Golden Cross Realty helps homeowners sell their property at the right price and on the best terms. We handle everything from pricing and marketing to negotiations, ensuring your property sells fast and at the best possible value.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SELL_LINKS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={item.path} className="group block">
                  <div className="relative overflow-hidden aspect-[4/3] mb-4">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover lume-shift" />
                    <div className="absolute inset-0 bg-onyx/30 group-hover:bg-onyx/10 transition-all" />
                  </div>
                  <h3 className="font-heading text-xl text-alabaster group-hover:text-gold transition-colors mb-1">{item.title}</h3>
                  <p className="text-alabaster/40 text-sm">{item.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Approach</p>
              <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Marketing & Negotiation Done Right</h2>
              <p className="text-alabaster/50 mb-8 leading-relaxed">We handle marketing, offers, and negotiations to get you the best deal. Our local expertise in Conroe and Montgomery County ensures your property is positioned to attract the right buyers quickly.</p>
              <ul className="space-y-4 mb-8">
                {[
                  "Accurate, market-driven property valuation",
                  "Professional marketing and broad listing exposure",
                  "Expert offer evaluation and negotiation",
                  "Full paperwork handling for a stress-free process",
                  "Trusted, transparent communication throughout",
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 text-alabaster/60 text-sm">
                    <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/free-home-evaluation" className="bg-gold text-onyx px-8 py-3 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block">Get Free Evaluation</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/[0.03] border border-white/5 p-8 text-center">
                <p className="font-heading text-4xl text-gold font-semibold">15+</p>
                <p className="text-alabaster/40 text-xs tracking-wider uppercase mt-2">Years Experience</p>
              </div>
              <div className="bg-white/[0.03] border border-white/5 p-8 text-center">
                <p className="font-heading text-4xl text-gold font-semibold">500+</p>
                <p className="text-alabaster/40 text-xs tracking-wider uppercase mt-2">Properties Sold</p>
              </div>
              <div className="bg-white/[0.03] border border-white/5 p-8 text-center">
                <p className="font-heading text-4xl text-gold font-semibold">5★</p>
                <p className="text-alabaster/40 text-xs tracking-wider uppercase mt-2">Client Reviews</p>
              </div>
              <div className="bg-white/[0.03] border border-white/5 p-8 text-center">
                <p className="font-heading text-4xl text-gold font-semibold">100%</p>
                <p className="text-alabaster/40 text-xs tracking-wider uppercase mt-2">Commitment</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}