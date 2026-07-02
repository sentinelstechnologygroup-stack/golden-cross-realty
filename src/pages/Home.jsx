import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Home as HomeIcon, Building2, Trees, Crown, Star, Heart, Shield, Handshake } from "lucide-react";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/a70fb6c03_generated_38160a73.png";
const INTERIOR_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/5a9de3f77_generated_5a357ab2.png";
const MARBLE_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a66b8853_generated_e3b69091.png";

const STATS = [
  { value: "15+", label: "Years of Experience" },
  { value: "500+", label: "Properties Sold" },
  { value: "5", label: "Star Reviews" },
  { value: "100%", label: "Client Commitment" },
];

const PROPERTY_TYPES = [
  { title: "Residential", desc: "Houses, villas, apartments, condos, townhouses & luxury estates", icon: HomeIcon, path: "/buy/residential", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a340cd97_generated_be827e50.png" },
  { title: "Commercial", desc: "Office spaces, retail shops, hotels, warehouses & industrial", icon: Building2, path: "/buy/commercial", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/d2080747c_generated_5dcc8f75.png" },
  { title: "Land & Development", desc: "Residential, commercial, agricultural & mixed-use land", icon: Trees, path: "/buy/land-development", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/67cb38607_generated_29381f9f.png" },
  { title: "Luxury Estates", desc: "Premium waterfront and custom-built estate properties", icon: Crown, path: "/buy/luxury", img: "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/4aef72bdf_generated_0bf96dca.png" },
];

const LOCATIONS = [
  "Conroe", "Willis", "Montgomery", "The Woodlands", "Houston", "Spring",
  "Magnolia", "Tomball", "Huntsville", "Lake Conroe", "New Caney", "Cleveland"
];

const TESTIMONIALS = [
  { name: "Inda Roberts", text: "Jonathan is the best! From start to finish, he made the process super simple and easy! He took me back to the house several times so I could decide on the right paint color and take measurements. If you want someone who is kind, patient, funny and genuine — you've found him!" },
  { name: "Jessica", text: "Knowledgeable, efficient, very good listener to deliver what we wanted on our checklist. We enjoyed working with Jonathan and he helped deliver our new forever home in Walden." },
  { name: "Rick", text: "I successfully purchased property on Lake Conroe. As an out of state client, communication was extremely important, and Jonathan was very timely in keeping information flowing. He treated me fairly throughout the whole process. Highly recommend!" },
];

const VALUES = [
  { icon: Heart, title: "Our Vision", desc: "To inspire confident homeownership through trust and expertise." },
  { icon: Handshake, title: "Our Mission", desc: "To guide every client toward their ideal property choice." },
  { icon: Shield, title: "Our Motto", desc: "To serve with honesty, care, and lasting dedication." },
];

function AnimatedCounter({ value, label }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-heading text-5xl md:text-6xl text-gold font-semibold mb-2"
      >{value}</motion.p>
      <p className="text-alabaster/40 text-xs tracking-[0.2em] uppercase">{label}</p>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroTextX = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <div className="bg-onyx">
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div style={{ scale: heroScale }} className="absolute inset-0">
          <img src={HERO_IMG} alt="Luxury Texas estate at dusk" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-onyx/85 via-onyx/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-transparent" />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col justify-end pb-20 px-6 lg:px-12 max-w-[1440px] mx-auto">
          <motion.div style={{ x: heroTextX }}>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
            >
              Conroe & Montgomery County, Texas
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="font-heading text-6xl md:text-8xl lg:text-[110px] text-alabaster font-semibold leading-none tracking-tight mb-6"
            >
              Guiding You<br />Home
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-alabaster/60 text-lg max-w-xl mb-8"
            >
              Looking for a home that will meet your wants and needs? Golden Cross Realty is here to help you find your ideal home in Conroe, Willis, and across Montgomery County, Texas.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/buy" className="group flex items-center gap-3 bg-gold text-onyx px-8 py-4 hover:bg-gold-light transition-all duration-300 font-medium">
              <span className="text-sm tracking-wider uppercase">Explore Properties</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/sell" className="group flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 hover:bg-white/10 transition-all duration-300">
              <span className="text-alabaster text-sm tracking-wider uppercase">Sell Your Property</span>
              <ArrowRight className="w-4 h-4 text-alabaster/50 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/free-home-evaluation" className="group flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 hover:bg-white/10 transition-all duration-300">
              <span className="text-alabaster text-sm tracking-wider uppercase">Free Evaluation</span>
              <ArrowRight className="w-4 h-4 text-alabaster/50 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro / Trust */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Welcome to Golden Cross Realty</p>
              <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">A Trusted Real Estate Company in Conroe, TX</h2>
              <p className="text-alabaster/50 leading-relaxed mb-4">Golden Cross Realty is a trusted real estate company in Conroe, TX. Our main goal is to assist sellers and buyers in marketing and purchasing property at the right price and on the best terms.</p>
              <p className="text-alabaster/50 leading-relaxed mb-6">We help homeowners find out the value of their house or property across Willis, Montgomery, The Woodlands, and surrounding Texas communities. Ready to find yours?</p>
              <div className="flex flex-wrap gap-6 mb-6">
                {["Top Listed Property", "Simple Online Tour", "24/7 Support"].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-gold rounded-full" />
                    <span className="text-alabaster/60 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 text-gold text-sm hover:gap-3 transition-all">
                Click here to get started <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-white/[0.03] border border-white/5 p-8">
              <p className="text-alabaster/40 text-sm leading-relaxed italic mb-6">"Golden Cross Realty takes pride in connecting clients with properties that truly match their lifestyle and needs. From first-time buyers to seasoned investors, we guide each step with care and local market insight."</p>
              <p className="text-alabaster/40 text-sm leading-relaxed">Our focus is on building long-term relationships rooted in trust, faith-based values, and exceptional results in the Conroe and Montgomery County real estate market.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 border-y border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Values</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">Rooted in Values, Committed to Your Journey</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white/[0.03] border border-white/5 p-10 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 flex items-center justify-center">
                  <v.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-heading text-2xl text-alabaster mb-3">{v.title}</h3>
                <p className="text-alabaster/40 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/5 py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(s => <AnimatedCounter key={s.label} {...s} />)}
        </div>
      </section>

      {/* Property Types */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Homes, Investments & Dreams</p>
            <h2 className="font-heading text-4xl md:text-6xl text-alabaster font-semibold">All Under One Roof</h2>
            <p className="text-alabaster/50 max-w-xl mx-auto mt-4">Discover a place where finding your home in Conroe, TX, growing your investments, and building your dreams all come together seamlessly.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROPERTY_TYPES.map((type, i) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link to={type.path} className="group block">
                  <div className="relative overflow-hidden aspect-[3/4] mb-5">
                    <img src={type.img} alt={type.title} className="w-full h-full object-cover lume-shift" />
                    <div className="absolute inset-0 bg-gradient-to-t from-onyx/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <type.icon className="w-5 h-5 text-gold mb-2" />
                    </div>
                  </div>
                  <h3 className="font-heading text-2xl text-alabaster group-hover:text-gold transition-colors mb-1">{type.title}</h3>
                  <p className="text-alabaster/40 text-sm">{type.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 border-y border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">What We Do</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">Tailored Real Estate Solutions for You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "01", title: "Property Buying Assistance", desc: "Helping you find and secure your perfect home in Conroe, Willis, or Montgomery County easily. From viewing to closing, we make every step simple and stress-free." },
              { num: "02", title: "Property Selling Services", desc: "Guiding you to sell your property quickly and smartly. We handle marketing, offers, and negotiations to get you the best deal." },
              { num: "03", title: "Investment Advisory", desc: "Offering expert advice to grow your real estate wealth across Montgomery County and surrounding Texas communities. We help you choose the right properties for lasting returns." },
              { num: "04", title: "Property Management", desc: "Managing your properties with care and full transparency. From tenants to maintenance, we take care of every detail for you." },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/5 p-8"
              >
                <p className="text-gold/50 text-xs mb-4">{s.num}</p>
                <h3 className="font-heading text-xl text-alabaster mb-3">{s.title}</h3>
                <p className="text-alabaster/40 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Buy / Sell Split */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div className="relative overflow-hidden group">
            <img src={INTERIOR_IMG} alt="Luxury interior" className="w-full h-[500px] object-cover lume-shift" />
            <div className="absolute inset-0 bg-onyx/50 group-hover:bg-onyx/30 transition-all duration-500" />
            <div className="absolute inset-0 flex flex-col justify-end p-10">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">For Buyers</p>
              <h3 className="font-heading text-4xl text-alabaster font-semibold mb-4">Find Your Ideal Home</h3>
              <p className="text-alabaster/60 text-sm mb-6 max-w-md">From first-time buyers to seasoned investors, we guide each step with care and local market insight across Conroe and Montgomery County.</p>
              <Link to="/buy" className="inline-flex items-center gap-2 text-gold text-sm group-hover:gap-3 transition-all">
                Explore Properties <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden group">
            <img src={MARBLE_IMG} alt="Premium materials" className="w-full h-[500px] object-cover lume-shift" />
            <div className="absolute inset-0 bg-onyx/50 group-hover:bg-onyx/30 transition-all duration-500" />
            <div className="absolute inset-0 flex flex-col justify-end p-10">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">For Sellers</p>
              <h3 className="font-heading text-4xl text-alabaster font-semibold mb-4">Sell at the Right Price</h3>
              <p className="text-alabaster/60 text-sm mb-6 max-w-md">We help homeowners find out the value of their property and guide you to sell quickly and smartly with expert marketing and negotiation.</p>
              <Link to="/sell" className="inline-flex items-center gap-2 text-gold text-sm group-hover:gap-3 transition-all">
                Get Your Evaluation <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Territory</p>
            <h2 className="font-heading text-4xl md:text-6xl text-alabaster font-semibold">Communities We Serve</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {LOCATIONS.map((loc, i) => (
              <motion.div
                key={loc}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/locations/${loc.toLowerCase().replace(/[\/\s]+/g, "-")}`}
                  className="group flex items-center gap-3 bg-white/[0.03] border border-white/5 p-5 hover:border-gold/30 hover:bg-gold/5 transition-all duration-300"
                >
                  <HomeIcon className="w-4 h-4 text-gold/50 group-hover:text-gold transition-colors flex-shrink-0" />
                  <span className="text-alabaster/70 group-hover:text-alabaster text-sm transition-colors">{loc}</span>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/locations" className="text-gold text-sm hover:underline">View All Service Areas →</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Client Voices</p>
            <h2 className="font-heading text-4xl md:text-6xl text-alabaster font-semibold">The Golden Cross Experience</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white/[0.03] border border-white/5 p-8"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-gold fill-gold" />)}
                </div>
                <p className="text-alabaster/60 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <p className="text-alabaster font-heading text-lg">{t.name}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/testimonials" className="inline-flex items-center gap-2 border border-gold/30 px-8 py-3 text-gold text-sm hover:bg-gold/10 transition-all">
              Read All Reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">Ready to Begin?</p>
          <h2 className="font-heading text-4xl md:text-7xl text-alabaster font-semibold mb-6">Find Your Perfect Property in Conroe, TX</h2>
          <p className="text-alabaster/50 max-w-xl mx-auto mb-10">Your dream home or investment in Montgomery County is just one step away. Let Golden Cross Realty guide you through a seamless real estate experience.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors">Talk to an Agent</Link>
            <Link to="/free-home-evaluation" className="border border-white/20 text-alabaster px-10 py-4 text-sm tracking-wider uppercase hover:border-gold hover:text-gold transition-colors">Free Evaluation</Link>
          </div>
        </div>
      </section>
    </div>
  );
}