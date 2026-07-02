import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, MapPin, Bed, Bath, Maximize } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a340cd97_generated_be827e50.png";

const SOLD = [
  { address: "11330 Meadow Ln", city: "Willis", price: "$598,000", beds: 4, baths: "3.5", sqft: "2,944", desc: "Craftsman-style home on 1.4 fenced acres, offering privacy, charm, and convenient access to nearby amenities.", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a340cd97_generated_be827e50.png" },
  { address: "127 Harley Drive", city: "Montgomery", price: "$720,000", beds: 5, baths: "3.5", sqft: "3,198", desc: "Charming home in a quiet neighborhood near Lake Conroe. Perfect for families or anyone seeking a relaxed lifestyle.", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/4aef72bdf_generated_0bf96dca.png" },
  { address: "207 Wroxton Dr", city: "Conroe", price: "$460,000", beds: 3, baths: "2.5", sqft: "2,413", desc: "Mid-century modern custom home with updated kitchen. Includes fruit trees, 27KW generator, workshop, and no HOA.", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/a70fb6c03_generated_38160a73.png" },
  { address: "4444 Victory Dr", city: "Houston", price: "Sold", beds: 2, baths: "2", sqft: "1,249", desc: "Thoughtfully remodelled condo in a quiet, gated community just 5 miles from Loop 610.", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/d2080747c_generated_5dcc8f75.png" },
  { address: "17888 Nonesuch Rd", city: "Conroe", price: "Sold", beds: 4, baths: "2.5", sqft: "2,280", desc: "Beautifully crafted Mediterranean/Spanish-style custom home set on unrestricted lot with no HOA.", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/5a9de3f77_generated_5a357ab2.png" },
  { address: "7710 Timber Ridge Ct", city: "Spring", price: "Sold", beds: 4, baths: "3", sqft: "2,900", desc: "Beautiful family home in a desirable Spring neighborhood with excellent schools.", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a66b8853_generated_e3b69091.png" },
];

export default function SoldProperties() {
  return (
    <div className="bg-onyx">
      <PageHero title="Sold Properties" subtitle="Our track record of successful closings across Montgomery County" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Recent Closings</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-4">Successfully Sold</h2>
            <p className="text-alabaster/50 max-w-xl mx-auto">Every closed property represents a family who trusted Golden Cross Realty to guide them home. Here's a selection of our recent success stories.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLD.map((prop, i) => (
              <motion.div
                key={prop.address}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden aspect-[4/3] mb-4">
                  <img src={prop.img} alt={prop.address} className="w-full h-full object-cover lume-shift" />
                  <div className="absolute top-4 left-4 bg-gold text-onyx px-3 py-1 text-xs font-bold tracking-wider uppercase flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Sold
                  </div>
                </div>
                <p className="font-heading text-xl text-gold mb-1">{prop.price}</p>
                <p className="text-alabaster mb-1">{prop.address}</p>
                <p className="text-alabaster/40 text-sm flex items-center gap-1 mb-2"><MapPin className="w-3 h-3" /> {prop.city}, TX</p>
                <p className="text-alabaster/50 text-xs mb-3">{prop.desc}</p>
                <div className="flex gap-4 text-alabaster/30 text-xs">
                  <span className="flex items-center gap-1"><Bed className="w-3 h-3" /> {prop.beds} Beds</span>
                  <span className="flex items-center gap-1"><Bath className="w-3 h-3" /> {prop.baths} Baths</span>
                  <span className="flex items-center gap-1"><Maximize className="w-3 h-3" /> {prop.sqft} sqft</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block">List Your Property</Link>
          </div>
        </div>
      </section>
    </div>
  );
}