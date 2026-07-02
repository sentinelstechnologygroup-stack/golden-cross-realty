import React from "react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a66b8853_generated_e3b69091.png";

export default function Terms() {
  return (
    <div className="bg-onyx">
      <PageHero title="Terms of Service" subtitle="Please review our terms and conditions" image={HERO_IMG} />
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="prose prose-invert prose-sm max-w-none space-y-6">
            <p className="text-alabaster/50 leading-relaxed">By accessing and using the Golden Cross Realty website, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">Use of Website</h3>
            <p className="text-alabaster/50 leading-relaxed">This website is provided for informational purposes regarding real estate services offered by Golden Cross Realty. All content, including text, images, and property information, is owned by or licensed to Golden Cross Realty.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">Disclaimer</h3>
            <p className="text-alabaster/50 leading-relaxed">Property information is believed to be accurate but is not guaranteed. All properties are subject to prior sale, change, or withdrawal. Golden Cross Realty is not responsible for typographical errors or omissions.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">Contact</h3>
            <p className="text-alabaster/50 leading-relaxed">For questions about these Terms, contact us at Broker@GoldenCrossRealty.com or (936) 537-0568.</p>
          </div>
        </div>
      </section>
    </div>
  );
}