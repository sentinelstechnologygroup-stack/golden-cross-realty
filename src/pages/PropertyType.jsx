import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Home, Building2, Trees, Crown } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const TYPE_DATA = {
  "residential": {
    title: "Residential Properties",
    subtitle: "Houses, villas, apartments, condos, townhouses & luxury estates",
    icon: Home,
    hero: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a340cd97_generated_be827e50.png",
    desc: "Perfect for families, individuals, or investors looking for high-quality homes in prime locations across Conroe, Willis, and Montgomery County. From cozy starter homes to luxury estates, Golden Cross Realty connects you with properties that truly match your lifestyle and needs.",
    features: ["Houses & villas", "Apartments & condos", "Townhouses", "Luxury estates", "Lakefront & golf course homes", "First-time buyer programs"],
  },
  "commercial": {
    title: "Commercial Properties",
    subtitle: "Office spaces, retail, hotels, warehouses & industrial",
    icon: Building2,
    hero: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/d2080747c_generated_5dcc8f75.png",
    desc: "Strategically located commercial spaces across Montgomery County are designed to boost your business potential. Whether you're expanding operations, investing in retail, or seeking industrial space, our team helps you find the right commercial property for your goals.",
    features: ["Office spaces", "Retail shops & malls", "Hotels & resorts", "Warehouses & industrial spaces", "Mixed-use properties", "Investment opportunities"],
  },
  "land-development": {
    title: "Land & Development",
    subtitle: "Residential, commercial, agricultural & mixed-use land",
    icon: Trees,
    hero: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/67cb38607_generated_29381f9f.png",
    desc: "A great choice for real estate investors or developers looking to build from scratch in Conroe, Willis, and The Woodlands, TX. We help you find the right parcel — from residential building lots to large agricultural tracts — and guide you through zoning, utilities, and development requirements.",
    features: ["Residential land", "Commercial land", "Agricultural land", "Mixed-use development", "Acreage tracts", "Builder connections"],
  },
  "luxury": {
    title: "Luxury Estates",
    subtitle: "Premium waterfront and custom-built estate properties",
    icon: Crown,
    hero: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/4aef72bdf_generated_0bf96dca.png",
    desc: "Golden Cross Realty's luxury division curates the finest properties Texas has to offer. From waterfront mansions on Lake Conroe to sprawling estates in The Woodlands, our specialists understand the nuances of high-value transactions and connect discerning buyers with properties that match their lifestyle.",
    features: ["Waterfront mansions and estates", "Custom architectural masterpieces", "Gated community properties", "Executive homes with premium finishes", "Lake Conroe waterfront", "Private retreats and compounds"],
  },
};

export default function PropertyType() {
  const { type } = useParams();
  const data = TYPE_DATA[type] || TYPE_DATA["residential"];
  const Icon = data.icon;

  return (
    <div className="bg-onyx">
      <PageHero title={data.title} subtitle={data.subtitle} image={data.hero} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <Icon className="w-6 h-6 text-gold" />
                <p className="text-gold text-xs tracking-[0.3em] uppercase">Property Overview</p>
              </div>
              <p className="text-alabaster/50 leading-relaxed text-lg mb-10">{data.desc}</p>

              <h3 className="font-heading text-2xl text-alabaster mb-6">What We Offer</h3>
              <div className="space-y-3 mb-12">
                {data.features.map(f => (
                  <div key={f} className="flex items-center gap-3 bg-white/[0.03] border border-white/5 p-4">
                    <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                    <span className="text-alabaster/70 text-sm">{f}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(TYPE_DATA).filter(([k]) => k !== type).map(([key, d]) => (
                  <Link key={key} to={`/buy/${key}`} className="group bg-white/[0.03] border border-white/5 p-4 text-center hover:border-gold/30 transition-all">
                    <d.icon className="w-5 h-5 text-gold/50 mx-auto mb-2" />
                    <p className="text-alabaster/60 text-xs group-hover:text-alabaster transition-colors">{d.title.replace(" Properties", "").replace(" Estates", "").replace(" & Development", "")}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-white/[0.03] border border-white/5 p-8 sticky top-28">
                <h3 className="font-heading text-2xl text-alabaster mb-4">Find Your {data.title.replace(" Properties", "").replace(" Estates", "").replace(" & Development", "")} Property</h3>
                <p className="text-alabaster/50 text-sm mb-6">Let our specialists match you with the perfect property.</p>
                <Link to="/contact" className="w-full bg-gold text-onyx py-3 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors flex items-center justify-center gap-2 mb-4 font-medium">Talk to an Agent</Link>
                <Link to="/buy" className="w-full border border-white/10 text-alabaster py-3 text-sm tracking-wider uppercase hover:border-gold transition-colors flex items-center justify-center gap-2">Browse All Properties</Link>
                <div className="mt-6 pt-6 border-t border-white/5">
                  <a href="tel:9365370568" className="flex items-center gap-3 text-alabaster/50 hover:text-gold transition-colors text-sm">
                    <Phone className="w-4 h-4" /> (936) 537-0568
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}