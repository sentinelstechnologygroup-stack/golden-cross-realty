import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2, Home, Trees, Building } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a340cd97_generated_be827e50.png";

const BUILDERS = [
  { name: "Hill Country Homes", specialty: "Custom Luxury Homes", desc: "Award-winning custom builder specializing in modern farmhouse and contemporary designs across Conroe and The Woodlands." },
  { name: "Texas Heritage Builders", specialty: "Ranch Style Properties", desc: "Building authentic Texas ranch homes and country estates with a focus on quality craftsmanship and natural materials." },
  { name: "Meridian Custom Homes", specialty: "Modern Architecture", desc: "Innovative designs with smart home technology, energy efficiency, and contemporary aesthetics for the modern Texas family." },
  { name: "Lakeview Development", specialty: "Waterfront Properties", desc: "Specialists in lakefront homes on Lake Conroe, featuring premium finishes and stunning water views." },
  { name: "Lone Star Estates", specialty: "Master-Planned Communities", desc: "Creating vibrant communities with amenity-rich neighborhoods, family-friendly design, and long-term value." },
  { name: "Oakwood Custom Builders", specialty: "Eco-Friendly Homes", desc: "Sustainable building practices, energy-efficient design, and premium materials for environmentally conscious buyers." },
];

export default function PartneredBuilders() {
  return (
    <div className="bg-onyx">
      <PageHero title="Our Partnered Builders" subtitle="Trusted partners who share our standard of excellence" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Builder Network</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Build Your Dream</h2>
            <p className="text-alabaster/50 leading-relaxed">We've partnered with the finest builders in Montgomery County to give our clients exclusive access to new construction opportunities. Each builder in our network has been vetted for quality, reliability, and client satisfaction.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BUILDERS.map((builder, i) => (
              <motion.div
                key={builder.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/5 p-8 hover:border-gold/30 transition-all"
              >
                <Building2 className="w-8 h-8 text-gold mb-4" />
                <h3 className="font-heading text-xl text-alabaster mb-1">{builder.name}</h3>
                <p className="text-gold/60 text-xs tracking-wider uppercase mb-4">{builder.specialty}</p>
                <p className="text-alabaster/40 text-sm">{builder.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block font-medium">Explore New Construction</Link>
          </div>
        </div>
      </section>
    </div>
  );
}