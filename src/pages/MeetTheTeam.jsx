import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const TEAM_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/88c50bd82_generated_7cd3b2c1.png";

const TEAM_MEMBERS = [
  { name: "Jonathan Currey", title: "Broker / Owner", phone: "(936) 537-0568", bio: "Jonathan is the heart of Golden Cross Realty. As Broker and Owner, he combines deep local market expertise with a genuine, client-first approach. Clients consistently praise his patience, kindness, and dedication — taking them back to properties multiple times and making every step of the journey simple and stress-free." },
  { name: "Damaris Putman", title: "Realtor® | Greater Houston & Lake Conroe Specialist", phone: "(281) 900-6425", bio: "Damaris specializes in the Greater Houston and Lake Conroe markets. Her attention to detail and commitment to listening to her clients' needs make her a trusted advisor for buyers and sellers across the region." },
  { name: "Roberto Berroteran", title: "Realtor® | New Construction & Investment Specialist", phone: "(832) 807-3140", bio: "Roberto brings expertise in new construction and investment properties. He helps clients identify opportunities, analyze ROI, and make confident decisions for both short-term and long-term investment goals." },
];

export default function MeetTheTeam() {
  return (
    <div className="bg-onyx">
      <PageHero title="Our Team" subtitle="Faith-driven Realtors® dedicated to serving families across Montgomery, Harris, and surrounding counties" image={TEAM_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our People</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Strength in Our People</h2>
            <p className="text-alabaster/50 leading-relaxed">At Golden Cross Realty, our strength lies in our people — a team of passionate, faith-driven Realtors® dedicated to serving families across Montgomery, Harris, and surrounding counties. Guided by honesty, integrity, and a genuine desire to help others, we combine local expertise with heartfelt service to make every real estate experience smooth, meaningful, and successful.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="aspect-[3/4] bg-white/[0.03] border border-white/5 mb-4 overflow-hidden flex items-center justify-center relative">
                  <div className="text-center p-6">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                      <span className="font-heading text-3xl text-gold">{member.name.split(" ").map(n => n[0]).join("")}</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-onyx/95 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6">
                    <p className="text-alabaster/60 text-sm leading-relaxed mb-6 text-center">{member.bio}</p>
                    <a href={`tel:${member.phone.replace(/[^\d]/g, "")}`} className="flex items-center gap-2 text-gold text-sm">
                      <Phone className="w-4 h-4" /> {member.phone}
                    </a>
                  </div>
                </div>
                <h3 className="font-heading text-xl text-alabaster group-hover:text-gold transition-colors">{member.name}</h3>
                <p className="text-gold/60 text-xs tracking-wider uppercase mt-1">{member.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-heading text-4xl text-alabaster font-semibold mb-6">Ready to Work With Us?</h2>
          <p className="text-alabaster/50 max-w-lg mx-auto mb-10">Whether you're buying, selling, or investing — let's start the conversation.</p>
          <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block">Talk to an Agent</Link>
        </div>
      </section>
    </div>
  );
}