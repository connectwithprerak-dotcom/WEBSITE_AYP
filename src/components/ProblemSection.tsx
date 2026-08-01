import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, XCircle, CheckCircle2, Clock, PhoneMissed, UserX, RefreshCw, Zap } from 'lucide-react';
import { PROBLEMS_DATA } from '../data/landingData';

export const ProblemSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'traditional' | 'ayp'>('traditional');

  return (
    <section id="problem" className="py-20 sm:py-28 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            <span>The Silent Revenue Drain</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight">
            Every Business Has Hidden Revenue Leaks.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            In dental clinics and service businesses, revenue isn't lost because your team lacks skill. It's lost because manual customer acquisition processes are too slow, fragmented, and hard to scale.
          </p>
        </div>

        {/* Process Flow Comparison Toggle */}
        <div className="mt-10 max-w-md mx-auto flex items-center p-1.5 rounded-xl bg-slate-100 border border-slate-200">
          <button
            onClick={() => setActiveTab('traditional')}
            className={`flex-1 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeTab === 'traditional'
                ? 'bg-rose-600 text-white shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <XCircle className="w-4 h-4" />
            <span>Traditional Process (Broken)</span>
          </button>
          <button
            onClick={() => setActiveTab('ayp')}
            className={`flex-1 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeTab === 'ayp'
                ? 'bg-[#0F172A] text-white shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Zap className="w-4 h-4 text-[#00D4FF]" />
            <span>AYP Automated Flow</span>
          </button>
        </div>

        {/* Visual Process Flow Card (As explicitly requested in Section 2 example) */}
        <div className="mt-8 max-w-4xl mx-auto p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center justify-between">
            <span>Visual Process Flow Breakdown</span>
            <span
              className={`px-2.5 py-0.5 rounded text-[11px] font-mono ${
                activeTab === 'traditional'
                  ? 'bg-rose-100 text-rose-800 border border-rose-200'
                  : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
              }`}
            >
              {activeTab === 'traditional' ? 'High Drop-Off Risk' : '100% Retention Velocity'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
            {activeTab === 'traditional' ? (
              <>
                <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col justify-between space-y-3">
                  <div className="flex items-center space-x-2 text-slate-800 font-semibold text-sm">
                    <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs flex items-center justify-center font-bold">1</span>
                    <span>Customer Sends Enquiry</span>
                  </div>
                  <p className="text-xs text-slate-500">Inquiry arrives after hours or during busy front-desk walk-in hours.</p>
                  <div className="pt-2 text-[11px] text-slate-400 font-mono">Channel: Web form / WhatsApp</div>
                </div>

                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex flex-col justify-between space-y-3">
                  <div className="flex items-center space-x-2 text-rose-800 font-semibold text-sm">
                    <Clock className="w-5 h-5 text-rose-600" />
                    <span>No Response / 4+ Hr Delay</span>
                  </div>
                  <p className="text-xs text-rose-700">Staff busy with patients or clinic closed. Message sits in unread inbox.</p>
                  <div className="pt-2 text-[11px] text-rose-600 font-semibold">⚠️ 78% of customers buy from first responder</div>
                </div>

                <div className="p-4 rounded-xl bg-rose-100/70 border border-rose-300 flex flex-col justify-between space-y-3">
                  <div className="flex items-center space-x-2 text-rose-900 font-semibold text-sm">
                    <UserX className="w-5 h-5 text-rose-700" />
                    <span>Customer Chooses Competitor</span>
                  </div>
                  <p className="text-xs text-rose-800 font-medium">Customer books elsewhere. Clinic loses $1,400+ in lifetime value.</p>
                  <div className="pt-2 text-[11px] text-rose-800 font-bold">❌ Permanent Revenue Leak</div>
                </div>
              </>
            ) : (
              <>
                <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col justify-between space-y-3">
                  <div className="flex items-center space-x-2 text-slate-800 font-semibold text-sm">
                    <span className="w-6 h-6 rounded-full bg-[#0F172A] text-white text-xs flex items-center justify-center font-bold">1</span>
                    <span>Customer Sends Enquiry</span>
                  </div>
                  <p className="text-xs text-slate-500">Inquiry arrives anytime (24/7, 365 days a year).</p>
                  <div className="pt-2 text-[11px] text-slate-400 font-mono">Channel: Web / WhatsApp / SMS</div>
                </div>

                <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 flex flex-col justify-between space-y-3">
                  <div className="flex items-center space-x-2 text-sky-900 font-semibold text-sm">
                    <Zap className="w-5 h-5 text-[#00D4FF]" />
                    <span>AYP Instant Response (&lt;3s)</span>
                  </div>
                  <p className="text-xs text-sky-800">Answers FAQs, qualifies needs, and presents open EHR calendar slots.</p>
                  <div className="pt-2 text-[11px] text-sky-700 font-semibold">⚡ Instant Engagement</div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between space-y-3">
                  <div className="flex items-center space-x-2 text-emerald-900 font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Appointment Booked & Confirmed</span>
                  </div>
                  <p className="text-xs text-emerald-800 font-medium">Calendar locked, intake sent, staff notified automatically.</p>
                  <div className="pt-2 text-[11px] text-emerald-800 font-bold">✅ High Retention & Growth</div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 4 Key Problem Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {PROBLEMS_DATA.map((prob, idx) => (
            <div
              key={prob.id}
              className="b2b-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between group hover:border-slate-300 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-slate-400">0{idx + 1} / PROBLEM</span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                    {prob.stat}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 group-hover:text-[#0F172A] transition-colors">
                  {prob.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {prob.description}
                </p>
              </div>

              {/* Mini process contrast */}
              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-500">
                  <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span className="line-through">{prob.traditionalFlow[0]}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{prob.aypFlow[1]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
