import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/5a9de3f77_generated_5a357ab2.png";

const POSTS = [
  { title: "Top Neighborhoods in Conroe for Families", excerpt: "Discover the best family-friendly neighborhoods in Conroe, TX — from lakefront communities to master-planned developments with top-rated schools.", date: "June 15, 2026", readTime: "5 min", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a340cd97_generated_be827e50.png" },
  { title: "Lake Conroe Waterfront Living: What Buyers Need to Know", excerpt: "Everything you need to know about buying waterfront property on Lake Conroe — from flood zones to dock permits and property values.", date: "June 8, 2026", readTime: "7 min", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/4aef72bdf_generated_0bf96dca.png" },
  { title: "Montgomery County Real Estate Market Update Q2 2026", excerpt: "Inventory levels, average days on market, and pricing trends across Conroe, Willis, Montgomery, and The Woodlands. What buyers and sellers need to know.", date: "June 1, 2026", readTime: "4 min", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/a70fb6c03_generated_38160a73.png" },
  { title: "First-Time Homebuyer Programs in Texas", excerpt: "Explore the programs available to help first-time buyers achieve homeownership in the Lone Star State, from FHA loans to down payment assistance.", date: "May 25, 2026", readTime: "6 min", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/67cb38607_generated_29381f9f.png" },
  { title: "How to Prepare Your Home for Sale in Conroe", excerpt: "Professional staging can increase your sale price significantly. Our staging experts share their top strategies for maximum impact.", date: "May 18, 2026", readTime: "5 min", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/d2080747c_generated_5dcc8f75.png" },
  { title: "Conroe vs Willis vs Montgomery: Where Should You Live?", excerpt: "A detailed comparison of three popular Montgomery County areas. Schools, lifestyle, pricing, and commute times to help you decide.", date: "May 10, 2026", readTime: "8 min", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/5a9de3f77_generated_5a357ab2.png" },
];

export default function Blog() {
  return (
    <div className="bg-onyx">
      <PageHero title="Blog" subtitle="Market updates, expert insights, and community stories" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {POSTS.map((post, i) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[16/10] mb-5">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover lume-shift" />
                </div>
                <div className="flex items-center gap-4 text-alabaster/30 text-xs mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime} read</span>
                </div>
                <h3 className="font-heading text-xl text-alabaster group-hover:text-gold transition-colors mb-2">{post.title}</h3>
                <p className="text-alabaster/40 text-sm mb-4">{post.excerpt}</p>
                <span className="text-gold text-sm inline-flex items-center gap-1">Read More <ArrowRight className="w-3 h-3" /></span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}