import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Home, Trees, ArrowRight, Phone } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/67cb38607_generated_29381f9f.png";

const LOCATION_DATA = {
  "conroe": { name: "Conroe", tagline: "The Heart of Montgomery County", desc: "Conroe is the county seat of Montgomery County and one of the fastest-growing cities in Texas. Located along I-45 just north of Houston, it offers a vibrant mix of lakefront living, master-planned communities, and historic charm. From luxury waterfront homes on Lake Conroe to affordable family neighborhoods, Conroe has something for every buyer.", highlights: ["Lake Conroe waterfront properties", "Historic downtown district", "Top-rated school districts", "45 minutes to downtown Houston"] },
  "willis": { name: "Willis", tagline: "Small-Town Charm, Big Potential", desc: "Willis offers a peaceful, small-town lifestyle with easy access to Lake Conroe and Sam Houston National Forest. Known for its affordable housing and growing family communities, Willis is perfect for first-time buyers and those seeking a quieter pace of life.", highlights: ["Affordable housing options", "Lake Conroe access", "Sam Houston National Forest nearby", "Growing community"] },
  "montgomery": { name: "Montgomery", tagline: "History Meets Lakeside Living", desc: "One of the oldest towns in Texas, Montgomery combines rich history with modern waterfront living. Located on the shores of Lake Conroe, it offers everything from luxury lake homes to sprawling ranches in a welcoming community.", highlights: ["Lake Conroe access", "Historic downtown district", "Ranch & acreage properties", "Strong community spirit"] },
  "the-woodlands": { name: "The Woodlands", tagline: "Premier Master-Planned Living", desc: "The Woodlands is consistently ranked among the best places to live in America. This master-planned community offers luxury homes, world-class shopping and dining, excellent schools, and pristine natural surroundings. Whether you're looking for a family home or an executive estate, The Woodlands delivers.", highlights: ["Award-winning master-planned community", "Market Street & The Woodlands Mall", "The Cynthia Woods Mitchell Pavilion", "Top employers & corporate campuses"] },
  "houston": { name: "Houston", tagline: "Energy Capital of the World", desc: "Houston is a dynamic, diverse metropolis offering endless real estate opportunities. From luxury high-rises to suburban family homes, Houston's neighborhoods each have their own unique character and appeal.", highlights: ["World-class medical center", "Diverse neighborhoods", "Cultural arts district", "Major employment hub"] },
  "lake-conroe": { name: "Lake Conroe", tagline: "Waterfront Living at Its Finest", desc: "Lake Conroe offers premium waterfront living just an hour from Houston. With 21,000 acres of water, it's a boater and fisherman's paradise. Waterfront homes range from cozy cabins to sprawling luxury estates.", highlights: ["21,000-acre lake for boating & fishing", "Waterfront & lake-view homes", "Premier golf communities", "Resort-style amenities"] },
};

export default function LocationDetail() {
  const { slug } = useParams();
  const data = LOCATION_DATA[slug] || { name: slug?.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ") || "Location", tagline: "Texas Real Estate", desc: "Golden Cross Realty brings deep local expertise to this market, helping buyers and sellers achieve outstanding results. Our team knows the neighborhoods, the pricing trends, and the opportunities that make this area special.", highlights: ["Expert local market knowledge", "Strong buyer demand", "Diverse property types", "Dedicated agent coverage"] };

  return (
    <div className="bg-onyx">
      <PageHero title={`${data.name}, TX`} subtitle={data.tagline} image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Market Overview</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-6">{data.name} Real Estate</h2>
              <p className="text-alabaster/50 leading-relaxed mb-8">{data.desc}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {data.highlights.map(h => (
                  <div key={h} className="flex items-center gap-3 bg-white/[0.03] border border-white/5 p-4">
                    <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                    <span className="text-alabaster/70 text-sm">{h}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: Home, label: "Residential", path: "/buy/residential" },
                  { icon: Trees, label: "Land & Development", path: "/buy/land-development" },
                  { icon: MapPin, label: "All Properties", path: "/buy" },
                ].map(link => (
                  <Link key={link.label} to={link.path} className="group flex items-center gap-3 bg-gold/5 border border-gold/20 p-4 hover:bg-gold/10 transition-all">
                    <link.icon className="w-5 h-5 text-gold" />
                    <span className="text-alabaster text-sm">{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-gold/50 ml-auto group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-white/[0.03] border border-white/5 p-8 sticky top-28">
                <h3 className="font-heading text-2xl text-alabaster mb-4">Interested in {data.name}?</h3>
                <p className="text-alabaster/50 text-sm mb-6">Let our local experts help you find the perfect property in {data.name}.</p>
                <Link to="/contact" className="w-full bg-gold text-onyx py-3 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors flex items-center justify-center gap-2 font-medium">Talk to an Agent</Link>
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

      <section className="py-16 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-heading text-2xl text-alabaster">Other Service Areas</h3>
            <Link to="/locations" className="text-gold text-sm hover:underline">View All →</Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-4">
            {["Conroe", "Willis", "Montgomery", "The Woodlands", "Houston", "Lake Conroe", "Spring", "Magnolia"].filter(l => l.toLowerCase().replace(/\s/g, "-") !== slug).slice(0, 6).map(loc => (
              <Link key={loc} to={`/locations/${loc.toLowerCase().replace(/\s/g, "-")}`} className="flex-shrink-0 bg-white/[0.03] border border-white/5 px-5 py-3 text-alabaster/60 text-sm hover:border-gold/30 hover:text-alabaster transition-all">{loc}</Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}