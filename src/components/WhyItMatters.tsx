import React, { useState } from 'react';
import { TrendingUp, IndianRupee, Clock, Users, ArrowRight, ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';
import { WHY_IT_MATTERS_STATS } from '../data/landingData';

export const WhyItMatters: React.FC = () => {
  // Interactive Revenue Recovery Calculator state
  const [dailyMissedEnquiries, setDailyMissedEnquiries] = useState<number>(4);
  const [avgClientLtv, setAvgClientLtv] = useState<number>(15000);
  const [conversionRate, setConversionRate] = useState<number>(30); // 30% conversion when answered fast

  // Calculations
  const monthlyMissedEnquiries = dailyMissedEnquiries * 26; // ~26 working days
  const potentialNewPatients = Math.round(monthlyMissedEnquiries * (conversionRate / 100));
  const monthlyRecoverableRevenue = potentialNewPatients * avgClientLtv;
  const annualRecoverableRevenue = monthlyRecoverableRevenue * 12;

  return (
    <section className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-100 border border-sky-200 text-xs font-semibold text-sky-800">
            <TrendingUp className="w-3.5 h-3.5 text-sky-700" />
            <span>The Economics of Speed & Retention</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight">
            Why Response Speed Defines Your Growth.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            In modern consumer behavior, convenience and speed win. When a patient decides to book a dental appointment or service, they expect instant gratification.
          </p>
        </div>

        {/* 3 Core Editorial Statements + Stats Cards (Clean Napkin/Stripe visual layout) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="b2b-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-[#00D4FF] flex items-center justify-center font-bold">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 leading-snug">
                "Customers expect fast responses."
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {WHY_IT_MATTERS_STATS[0].description}
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <div className="text-3xl font-extrabold text-[#0F172A]">{WHY_IT_MATTERS_STATS[0].value}</div>
              <p className="text-xs font-medium text-slate-500 mt-0.5">{WHY_IT_MATTERS_STATS[0].label}</p>
            </div>
          </div>

          <div className="b2b-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-[#00D4FF] flex items-center justify-center font-bold">
                <IndianRupee className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 leading-snug">
                "Every unanswered enquiry is a potential lost opportunity."
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {WHY_IT_MATTERS_STATS[1].description}
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <div className="text-3xl font-extrabold text-[#0F172A]">{WHY_IT_MATTERS_STATS[1].value}</div>
              <p className="text-xs font-medium text-slate-500 mt-0.5">{WHY_IT_MATTERS_STATS[1].label}</p>
            </div>
          </div>

          <div className="b2b-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-[#00D4FF] flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 leading-snug">
                "Manual follow-ups limit business growth."
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {WHY_IT_MATTERS_STATS[2].description}
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <div className="text-3xl font-extrabold text-[#0F172A]">{WHY_IT_MATTERS_STATS[2].value}</div>
              <p className="text-xs font-medium text-slate-500 mt-0.5">{WHY_IT_MATTERS_STATS[2].label}</p>
            </div>
          </div>
        </div>

        {/* Interactive Revenue Recovery Calculator */}
        <div className="mt-16 bg-[#0F172A] text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="max-w-3xl space-y-3 mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-[#00D4FF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Revenue Recovery Estimator</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Calculate Your Clinic's Recoverable Revenue
            </h3>
            <p className="text-sm text-slate-300">
              Adjust your average daily uncaptured or delayed enquiries to see how much pipeline value AYP automation reclaims.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Controls Side */}
            <div className="lg:col-span-7 space-y-6 bg-slate-900/80 p-6 rounded-2xl border border-slate-800">
              {/* Slider 1: Missed Enquiries */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <label className="text-slate-300 font-medium flex items-center gap-1.5">
                    Uncaptured / Delayed Enquiries Per Day
                  </label>
                  <span className="font-mono font-bold text-[#00D4FF] text-base">{dailyMissedEnquiries} / day</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  step={1}
                  value={dailyMissedEnquiries}
                  onChange={(e) => setDailyMissedEnquiries(Number(e.target.value))}
                  className="w-full accent-[#00D4FF] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>1 enquiry</span>
                  <span>10 enquiries</span>
                  <span>20 enquiries</span>
                </div>
              </div>

              {/* Slider 2: Average Client LTV */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <label className="text-slate-300 font-medium flex items-center gap-1.5">
                    Average Value Per Customer / Patient
                  </label>
                  <span className="font-mono font-bold text-[#00D4FF] text-base">₹{avgClientLtv.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={50000}
                  step={1000}
                  value={avgClientLtv}
                  onChange={(e) => setAvgClientLtv(Number(e.target.value))}
                  className="w-full accent-[#00D4FF] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>₹2,000 (General)</span>
                  <span>₹15,000 (Dental/Clinic)</span>
                  <span>₹50,000 (Specialty)</span>
                </div>
              </div>
            </div>

            {/* Output Display Side */}
            <div className="lg:col-span-5 bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 text-center space-y-4">
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                Estimated Recovered Business Value
              </span>

              <div>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-emerald-400 font-mono tracking-tight">
                  ₹{annualRecoverableRevenue.toLocaleString()}
                </div>
                <div className="text-xs text-slate-400 font-mono mt-1">
                  / per year (₹{monthlyRecoverableRevenue.toLocaleString()} / month)
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
                Based on capturing approximately <strong className="text-white">{potentialNewPatients} extra booked clients</strong> every month that would otherwise drop off due to slow manual response times.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
