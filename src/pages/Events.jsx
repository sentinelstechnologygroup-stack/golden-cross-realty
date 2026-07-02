import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/team/golden-cross-team.png";

const EVENTS = [
  { title: "First-Time Homebuyer Workshop", date: "July 15, 2026", time: "10:00 AM – 12:00 PM", location: "Golden Cross Realty Office, Conroe, TX", desc: "Free workshop covering the buying process, financing options, and market insights. Perfect for those taking their first step into homeownership." },
  { title: "Lake Conroe Open House Weekend", date: "July 22-23, 2026", time: "1:00 PM – 5:00 PM", location: "Lake Conroe, TX", desc: "Tour our exclusive waterfront listings on Lake Conroe. Private viewings available by appointment." },
  { title: "Seller Strategy Seminar", date: "August 5, 2026", time: "6:00 PM – 8:00 PM", location: "Golden Cross Realty Office, Conroe, TX", desc: "Learn proven strategies to maximize your home's value. Covers staging, pricing, marketing, and negotiation tactics." },
  { title: "Community Appreciation BBQ", date: "August 19, 2026", time: "11:00 AM – 3:00 PM", location: "Heritage Park, Conroe, TX", desc: "Join Golden Cross Realty for our annual community BBQ. Great food, live music, and a chance to connect with your neighbors and our team." },
];

export default function Events() {
  return (
    <div className="bg-onyx">
      <PageHero title="Events" subtitle="Connect with Golden Cross Realty at upcoming events and workshops" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Upcoming</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">Events & Workshops</h2>
          </div>

          <div className="space-y-6">
            {EVENTS.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/5 p-8 hover:border-gold/30 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-shrink-0 w-20 h-20 bg-gold/10 border border-gold/20 flex flex-col items-center justify-center">
                    <Calendar className="w-5 h-5 text-gold mb-1" />
                    <p className="text-gold text-xs">{event.date.split(",")[0].split(" ")[0]}</p>
                    <p className="text-gold text-lg font-heading font-semibold">{event.date.split(",")[0].split(" ")[1]}</p>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-2xl text-alabaster mb-2">{event.title}</h3>
                    <p className="text-alabaster/40 text-sm mb-3">{event.desc}</p>
                    <div className="flex flex-wrap gap-4 text-alabaster/30 text-xs">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {event.time}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.location}</span>
                    </div>
                  </div>
                  <Link to="/contact" className="flex-shrink-0 border border-gold/30 px-6 py-3 text-gold text-sm hover:bg-gold/10 transition-all flex items-center gap-2">
                    RSVP <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}