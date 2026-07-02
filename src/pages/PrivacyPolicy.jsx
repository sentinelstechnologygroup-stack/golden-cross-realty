import React from "react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a66b8853_generated_e3b69091.png";

export default function PrivacyPolicy() {
  return (
    <div className="bg-onyx">
      <PageHero title="Privacy Policy" subtitle="How we protect your information" image={HERO_IMG} />
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="prose prose-invert prose-sm max-w-none space-y-6">
            <p className="text-alabaster/50 leading-relaxed">Golden Cross Realty ("we," "us") is committed to protecting your privacy. We respect your privacy — your details will never be sold or shared. This Privacy Policy describes how we collect, use, and protect your personal information.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">Information We Collect</h3>
            <p className="text-alabaster/50 leading-relaxed">We collect information you provide directly, including your name, email address, phone number, property address, and any messages you send through our contact forms.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">How We Use Your Information</h3>
            <p className="text-alabaster/50 leading-relaxed">We use your information to respond to your inquiry and send you updates by email, SMS, or phone about our services and offers. You may unsubscribe at any time.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">Contact</h3>
            <p className="text-alabaster/50 leading-relaxed">For questions about this Privacy Policy, contact us at Broker@GoldenCrossRealty.com or (936) 537-0568.</p>
          </div>
        </div>
      </section>
    </div>
  );
}