import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";

const LOCATIONS = [
  "Conroe", "Willis", "Montgomery", "The Woodlands", "Houston", "Spring",
  "Magnolia", "Tomball", "Huntsville", "Lake Conroe", "New Caney", "Cleveland"
];

export default function Footer() {
  return (
    <footer className="bg-onyx border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 border-2 border-gold flex items-center justify-center">
                <span className="font-heading text-xl font-bold text-gold">G</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-xl font-semibold text-alabaster">GOLDEN CROSS</span>
                <span className="text-gold text-[10px] font-body tracking-[0.3em] uppercase">Realty</span>
              </div>
            </div>
            <p className="text-alabaster/50 text-sm leading-relaxed mb-6">
              Guiding you home with expert real estate services in Conroe and surrounding Texas areas. Rooted in values, committed to your journey.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/GoldenCrossRealty/" target="_blank" rel="noopener noreferrer" className="text-alabaster/30 hover:text-gold transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="https://www.instagram.com/jonathancurreyrealtor/" target="_blank" rel="noopener noreferrer" className="text-alabaster/30 hover:text-gold transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="https://www.youtube.com/@GoldenCrossRealty" target="_blank" rel="noopener noreferrer" className="text-alabaster/30 hover:text-gold transition-colors"><Youtube className="w-5 h-5" /></a>
              <a href="https://www.linkedin.com/in/jonathan-currey-14583014/" target="_blank" rel="noopener noreferrer" className="text-alabaster/30 hover:text-gold transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-gold text-xs tracking-[0.3em] uppercase mb-6">Quick Links</h4>
            <div className="space-y-3">
              {[
                { label: "Properties", path: "/buy" },
                { label: "Sell Your Home", path: "/sell" },
                { label: "Meet the Team", path: "/meet-the-team" },
                { label: "About Us", path: "/about" },
                { label: "Blog", path: "/blog" },
                { label: "Contact Us", path: "/contact" },
              ].map(l => (
                <Link key={l.path} to={l.path} className="block text-alabaster/40 text-sm hover:text-alabaster transition-colors">{l.label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-gold text-xs tracking-[0.3em] uppercase mb-6">Service Areas</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {LOCATIONS.map(loc => (
                <Link key={loc} to={`/locations/${loc.toLowerCase().replace(/[\/\s]+/g, "-")}`} className="text-alabaster/40 text-xs hover:text-alabaster transition-colors">{loc}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-gold text-xs tracking-[0.3em] uppercase mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                <p className="text-alabaster/50 text-sm">3501 N Frazier St, Conroe, TX 77303</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:9365370568" className="text-alabaster/50 text-sm hover:text-alabaster transition-colors">(936) 537-0568</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="mailto:Broker@GoldenCrossRealty.com" className="text-alabaster/50 text-sm hover:text-alabaster transition-colors break-all">Broker@GoldenCrossRealty.com</a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                <p className="text-alabaster/50 text-sm">Mon–Sat: 9am–6pm</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-alabaster/30 text-xs">© 2026 Golden Cross Realty. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-alabaster/30 text-xs hover:text-alabaster transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-alabaster/30 text-xs hover:text-alabaster transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}