import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/67cb38607_generated_29381f9f.png";

const LOCATIONS = [
  { name: "Conroe", region: "Montgomery County", desc: "The county seat and heart of Montgomery County. Vibrant lakefront living, historic downtown, and master-planned communities." },
  { name: "Willis", region: "Montgomery County", desc: "Peaceful small-town charm with easy access to Lake Conroe and Sam Houston National Forest. Affordable family communities." },
  { name: "Montgomery", region: "Montgomery County", desc: "Rich Texas history meets modern lakeside living on the shores of Lake Conroe. Luxury lake homes and sprawling ranches." },
  { name: "The Woodlands", region: "Montgomery County", desc: "A premier master-planned community known for luxury living, excellent schools, and world-class amenities." },
  { name: "Houston", region: "Harris County", desc: "The energy capital of the world. Diverse neighborhoods, world-class dining, and endless real estate opportunity." },
  { name: "Spring", region: "Montgomery County", desc: "Thriving suburban community north of Houston with top-rated schools and modern amenities." },
  { name: "Magnolia", region: "Montgomery County", desc: "Charming small-town feel with rural beauty. Equestrian properties and acreage homesites." },
  { name: "Tomball", region: "Harris County", desc: "Small-town Texas spirit with big-city proximity. Excellent schools and family-friendly communities." },
  { name: "Huntsville", region: "Walker County", desc: "Home to Sam Houston State University. Rich in history and natural beauty with investment opportunities." },
  { name: "Lake Conroe", region: "Montgomery County", desc: "Premium waterfront living on 21,000 acres of water. Boating, fishing, and luxury lakefront estates." },
  { name: "New Caney", region: "Montgomery County", desc: "Growing community with affordable housing and easy access to Houston and The Woodlands." },
  { name: "Cleveland", region: "Liberty County", desc: "Rural East Texas charm with affordable properties and a welcoming community atmosphere." },
];

export default function Locations() {
  return (
    <div className="bg-onyx">
      <PageHero title="Service Areas" subtitle="Conroe, Willis, Montgomery, The Woodlands & surrounding Texas communities" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Texas Coverage</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Communities We Serve</h2>
            <p className="text-alabaster/50">Golden Cross Realty proudly serves home buyers, sellers, and investors across Conroe, Willis, Montgomery, The Woodlands, and surrounding Texas real estate markets. Our local expertise ensures you get the best guidance wherever you're looking.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((loc, i) => (
              <motion.div
                key={loc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
              >
                <Link
                  to={`/locations/${loc.name.toLowerCase().replace(/[\/\s]+/g, "-")}`}
                  className="group block bg-white/[0.03] border border-white/5 p-6 hover:border-gold/30 transition-all duration-300 h-full"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gold" />
                      <h3 className="font-heading text-xl text-alabaster group-hover:text-gold transition-colors">{loc.name}</h3>
                    </div>
                    <ArrowRight className="w-4 h-4 text-alabaster/20 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-gold/50 text-xs tracking-wider uppercase mb-2">{loc.region}</p>
                  <p className="text-alabaster/40 text-sm">{loc.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}