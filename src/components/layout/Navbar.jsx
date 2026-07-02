import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  {
    label: "Properties", path: "/buy", children: [
      { label: "Residential", path: "/buy/residential" },
      { label: "Commercial", path: "/buy/commercial" },
      { label: "Land & Development", path: "/buy/land-development" },
      { label: "Luxury Estates", path: "/buy/luxury" },
    ]
  },
  {
    label: "Sellers", path: "/sell", children: [
      { label: "Why List With Us", path: "/why-list-with-us" },
      { label: "Free Home Evaluation", path: "/free-home-evaluation" },
      { label: "Sold Properties", path: "/sold-properties" },
    ]
  },
  {
    label: "Buyers", path: "/resources/buyers-guide", children: [
      { label: "Buyer's Guide", path: "/resources/buyers-guide" },
      { label: "Mortgage Calculator", path: "/resources/mortgage-calculator" },
    ]
  },
  {
    label: "Team", path: "/meet-the-team", children: [
      { label: "Meet the Team", path: "/meet-the-team" },
      { label: "Our Partnered Builders", path: "/partnered-builders" },
    ]
  },
  { label: "Locations", path: "/locations" },
  { label: "Blog", path: "/blog" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setHoveredItem(null);
  }, [location.pathname]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass border-b border-white/5" : "bg-transparent"}`}>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-gold flex items-center justify-center">
                <span className="font-heading text-xl font-bold text-gold">G</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-xl font-semibold text-alabaster tracking-wide">GOLDEN CROSS</span>
                <span className="text-gold text-[10px] font-body tracking-[0.3em] uppercase">Realty</span>
              </div>
            </Link>

            <div className="hidden xl:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setHoveredItem(item.label)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <Link
                    to={item.path || "#"}
                    className={`px-3 py-2 text-sm font-body tracking-wide transition-colors duration-300 flex items-center gap-1 ${
                      location.pathname === item.path ? "text-gold" : "text-alabaster/70 hover:text-alabaster"
                    }`}
                  >
                    {item.label}
                    {item.children && <ChevronDown className="w-3 h-3" />}
                  </Link>
                  <AnimatePresence>
                    {item.children && hoveredItem === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 glass border border-white/10 rounded-sm min-w-[220px] py-2"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="block px-5 py-2.5 text-sm text-alabaster/70 hover:text-gold hover:bg-white/5 transition-all duration-200"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <Link to="/contact" className="ml-3 bg-gold text-onyx px-5 py-2 text-sm font-medium rounded-full hover:bg-gold-light transition-colors">
                Contact
              </Link>
            </div>

            <div className="hidden lg:flex xl:hidden items-center gap-4">
              <a href="tel:9365370568" className="text-alabaster/60 hover:text-gold transition-colors">
                <Phone className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={() => setMenuOpen(true)}
              className="xl:hidden text-alabaster p-2"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-onyx/95 backdrop-blur-xl flex flex-col"
          >
            <div className="flex justify-between items-center p-6">
              <span className="font-heading text-2xl font-semibold text-alabaster">GOLDEN CROSS <span className="text-gold text-xs font-body tracking-[0.3em]">REALTY</span></span>
              <button onClick={() => setMenuOpen(false)} className="text-alabaster p-2">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-8 py-6">
              <MobileNavSection title="Properties" items={[
                { label: "Browse All Properties", path: "/buy" },
                { label: "Residential", path: "/buy/residential" },
                { label: "Commercial", path: "/buy/commercial" },
                { label: "Land & Development", path: "/buy/land-development" },
                { label: "Luxury Estates", path: "/buy/luxury" },
              ]} />
              <MobileNavSection title="Sellers" items={[
                { label: "Sell Your Property", path: "/sell" },
                { label: "Why List With Us", path: "/why-list-with-us" },
                { label: "Free Home Evaluation", path: "/free-home-evaluation" },
                { label: "Sold Properties", path: "/sold-properties" },
              ]} />
              <MobileNavSection title="Buyers" items={[
                { label: "Buyer's Guide", path: "/resources/buyers-guide" },
                { label: "Mortgage Calculator", path: "/resources/mortgage-calculator" },
                { label: "Locations", path: "/locations" },
              ]} />
              <MobileNavSection title="Company" items={[
                { label: "Meet the Team", path: "/meet-the-team" },
                { label: "About Us", path: "/about" },
                { label: "Blog", path: "/blog" },
                { label: "Contact Us", path: "/contact" },
              ]} />
            </div>
            <div className="p-8 border-t border-white/10 flex gap-6">
              <a href="tel:9365370568" className="text-gold text-sm">(936) 537-0568</a>
              <a href="mailto:Broker@GoldenCrossRealty.com" className="text-gold text-sm">Broker@GoldenCrossRealty.com</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileNavSection({ title, items }) {
  return (
    <div className="mb-10">
      <h3 className="text-gold text-xs font-body tracking-[0.3em] uppercase mb-4">{title}</h3>
      <div className="space-y-1">
        {items.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="block py-2 text-alabaster text-2xl font-heading font-light hover:text-gold transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}