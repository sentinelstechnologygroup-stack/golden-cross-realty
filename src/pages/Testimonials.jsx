import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/5a9de3f77_generated_5a357ab2.png";

const REVIEWS = [
  { name: "Inda Roberts", text: "Jonathan is the best! From start to finish, he made the process super simple and easy! I highly recommend and would use him and his team again and again! 5 stars! He took me back to the house several times so I could decide on the right paint color and take more measurements. If you want someone who is kind, patient, funny and genuine — you've found him!" },
  { name: "Jessica", text: "Knowledgeable, efficient, very good listener to deliver what we wanted on our checklist. We enjoyed working with Jonathan and he helped deliver our new forever home in Walden." },
  { name: "Rick", text: "I recently used Golden Cross Realty and successfully purchased property on Lake Conroe. As an out of state client, communication was extremely important, and Jonathan Currey was very timely in keeping information flowing. He was instrumental in quickly closing the deal, and treated me fairly throughout the whole process. I would highly recommend Golden Cross Realty, and Jonathan Currey in particular." },
  { name: "Sarah M.", text: "Working with Golden Cross Realty was a blessing. They understood exactly what our family needed and found us the perfect home in Montgomery. The process was smooth from start to finish." },
  { name: "David & Lisa T.", text: "As first-time homebuyers, we were nervous about everything. The team walked us through each step with patience and clarity. We couldn't be happier with our new home in Willis." },
  { name: "Michael R.", text: "Sold our property in Conroe in record time. The marketing was professional and the negotiation skills were top-notch. We got above asking price thanks to their strategy." },
  { name: "Amanda F.", text: "Jonathan and his team went above and beyond to help us find the perfect ranch property. Their knowledge of the local market is unmatched. We couldn't be happier." },
  { name: "Robert & Maria G.", text: "From listing to closing, Golden Cross Realty delivered on every promise. Their staging recommendations and pricing strategy were spot on. Exceeded our expectations." },
  { name: "Christopher B.", text: "Golden Cross Realty stands head and shoulders above the rest. Their market insight, negotiation skills, and genuine care for clients set them apart. Highly recommended." },
];

export default function Testimonials() {
  return (
    <div className="bg-onyx">
      <PageHero title="Testimonials" subtitle="Real stories from clients we've guided home" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">5-Star Reviews</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-4">The Golden Cross Experience</h2>
            <p className="text-alabaster/50 max-w-2xl mx-auto">We combine local expertise, trusted guidance, and personalized service to make your real estate journey simple and successful. Here's what our clients have to say.</p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="break-inside-avoid bg-white/[0.03] border border-white/5 p-8"
              >
                <Quote className="w-6 h-6 text-gold/30 mb-4" />
                <p className="text-alabaster/60 text-sm leading-relaxed mb-6">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <p className="font-heading text-lg text-alabaster">{review.name}</p>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 text-gold fill-gold" />)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-heading text-4xl text-alabaster font-semibold mb-6">Ready to Write Your Own Success Story?</h2>
          <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block">Talk to an Agent</Link>
        </div>
      </section>
    </div>
  );
}