import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { AypLogo } from './AypLogo';

interface FinalCTAProps {
  onOpenConsultation: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenConsultation }) => {
  return (
    <footer className="bg-[#0F172A] text-white pt-20 pb-12 border-t border-slate-800 relative overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-sky-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* SECTION 8: FINAL CTA BANNER */}
        <div className="max-w-4xl mx-auto text-center space-y-8 pb-20 border-b border-slate-800">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-[#00D4FF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Operational Efficiency Guarantee</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Automate Your Process.{' '}
            <span className="block text-[#00D4FF] underline underline-offset-8 decoration-sky-500/40">
              Grow Your Business.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Stop losing qualified patient leads to slow manual response times. Schedule a complimentary 15-minute process audit with our automation team.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#00D4FF] text-slate-950 text-base font-bold hover:bg-sky-300 transition-all shadow-lg hover:shadow-sky-500/20 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Start Exploring</span>
              <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Complimentary Process Audit</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Tailored Clinic Workflow Map</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>No Long-Term Lock-in</span>
            </div>
          </div>
        </div>

        {/* FOOTER NAVIGATION & BRAND CREDENTIALS */}
        <div className="pt-12 pb-10 border-b border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Brand Info */}
          <div className="space-y-3">
            <div>
              <AypLogo variant="light" size="lg" showTagline={true} />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              AYP is a business solutions company helping clinics and service businesses improve customer acquisition, follow-ups, retention, and operational efficiency through smart process automation.
            </p>
          </div>

          <div className="text-xs text-slate-400 space-y-1.5 font-mono">
            <p>📍 New Delhi, India</p>
            <p>✉️ connect@ayp-process.com</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-4">
          <div>© {new Date().getFullYear()} AYP (Automating Your Process) Inc. All rights reserved.</div>
          <div className="flex items-center space-x-6">
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Security Overview</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
