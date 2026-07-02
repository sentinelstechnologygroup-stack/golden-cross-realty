import React, { useState, useMemo } from "react";
import { Calculator, DollarSign, Percent, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "https://media.base44.com/images/public/6a466f0575b7f79f93bcff41/9a66b8853_generated_e3b69091.png";

export default function MortgageCalculator() {
  const [price, setPrice] = useState(350000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);

  const monthly = useMemo(() => {
    const principal = price * (1 - down / 100);
    const monthlyRate = rate / 100 / 12;
    const n = years * 12;
    if (monthlyRate === 0) return principal / n;
    return (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
  }, [price, down, rate, years]);

  const totalPaid = monthly * years * 12;
  const totalInterest = totalPaid - price * (1 - down / 100);

  return (
    <div className="bg-onyx">
      <PageHero title="Mortgage Calculator" subtitle="Estimate your monthly payments and understand your buying power" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Calculate</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-8">Your Numbers</h2>

              <div className="space-y-8">
                <div>
                  <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-3 flex items-center gap-2 block">
                    <DollarSign className="w-3 h-3" /> Home Price
                  </label>
                  <input type="range" min={50000} max={5000000} step={10000} value={price} onChange={e => setPrice(+e.target.value)} className="w-full accent-gold" />
                  <p className="text-alabaster font-heading text-2xl mt-2">${price.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-3 flex items-center gap-2 block">
                    <Percent className="w-3 h-3" /> Down Payment
                  </label>
                  <input type="range" min={0} max={50} step={1} value={down} onChange={e => setDown(+e.target.value)} className="w-full accent-gold" />
                  <p className="text-alabaster font-heading text-2xl mt-2">{down}% — ${(price * down / 100).toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-3 flex items-center gap-2 block">
                    <Percent className="w-3 h-3" /> Interest Rate
                  </label>
                  <input type="range" min={1} max={12} step={0.1} value={rate} onChange={e => setRate(+e.target.value)} className="w-full accent-gold" />
                  <p className="text-alabaster font-heading text-2xl mt-2">{rate.toFixed(1)}%</p>
                </div>
                <div>
                  <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-3 flex items-center gap-2 block">
                    <Clock className="w-3 h-3" /> Loan Term
                  </label>
                  <div className="flex gap-3">
                    {[15, 20, 30].map(y => (
                      <button key={y} onClick={() => setYears(y)} className={`px-6 py-3 text-sm border transition-all ${years === y ? "border-gold bg-gold/10 text-gold" : "border-white/10 text-alabaster/40"}`}>{y} Years</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white/[0.03] border border-white/5 p-10 sticky top-28">
                <p className="text-gold text-xs tracking-[0.3em] uppercase mb-6">Estimated Payment</p>
                <p className="font-heading text-6xl text-alabaster font-semibold mb-2">${Math.round(monthly).toLocaleString()}</p>
                <p className="text-alabaster/40 text-sm mb-10">per month</p>

                <div className="space-y-4 mb-10">
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="text-alabaster/50 text-sm">Loan Amount</span>
                    <span className="text-alabaster">${(price * (1 - down / 100)).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="text-alabaster/50 text-sm">Total Interest</span>
                    <span className="text-alabaster">${Math.round(totalInterest).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="text-alabaster/50 text-sm">Total Cost</span>
                    <span className="text-alabaster">${Math.round(totalPaid).toLocaleString()}</span>
                  </div>
                </div>

                <Link to="/contact" className="w-full bg-gold text-onyx py-3 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors flex items-center justify-center gap-2 font-medium">
                  <Calculator className="w-4 h-4" /> Talk to an Agent
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}