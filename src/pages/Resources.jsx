import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Calculator, FileText, Newspaper, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a66b8853_generated_e3b69091.png";

const RESOURCES = [
  { icon: BookOpen, title: "Buyer's Guide", desc: "Our Buyer's Guide walks you through each phase — from securing financing and exploring listings to making an offer and preparing for closing day.", path: "/resources/buyers-guide" },
  { icon: FileText, title: "Seller's Guide", desc: "Our Seller's Guide covers everything from pricing strategy and home prep to marketing, showings, and negotiation. Get the most out of your sale.", path: "/resources/sellers-guide" },
  { icon: Calculator, title: "Mortgage Calculator", desc: "Estimate your monthly payments, explore interest rate scenarios, and understand your buying power before you start house hunting.", path: "/resources/mortgage-calculator" },
  { icon: Newspaper, title: "Blog", desc: "Stay informed with market updates, real estate tips, community insights, and expert advice from the Golden Cross Realty team.", path: "/blog" },
];

export default function Resources() {
  return (
    <div className="bg-onyx">
      <PageHero title="Resources" subtitle="Tools, Tips & Expert Insights — All in One Place" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Knowledge Center</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Equip Yourself</h2>
            <p className="text-alabaster/50">Knowledge is power and we're here to equip you. Explore our growing library of guides and tools to navigate every step of the real estate journey with confidence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {RESOURCES.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={r.path} className="group block bg-white/[0.03] border border-white/5 p-10 hover:border-gold/30 transition-all h-full">
                  <r.icon className="w-8 h-8 text-gold mb-6" />
                  <h3 className="font-heading text-2xl text-alabaster group-hover:text-gold transition-colors mb-4">{r.title}</h3>
                  <p className="text-alabaster/40 text-sm leading-relaxed mb-6">{r.desc}</p>
                  <span className="inline-flex items-center gap-2 text-gold text-sm">
                    Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}