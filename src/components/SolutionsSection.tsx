import React, { useState } from 'react';
import { PhoneCall, HeartPulse, Sliders, CheckCircle2, ArrowRight, Sparkles, X, Shield, Clock, Zap } from 'lucide-react';
import { SOLUTIONS_DATA } from '../data/landingData';
import { SolutionCard } from '../types';

interface SolutionsSectionProps {
  onOpenConsultation: () => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onOpenConsultation }) => {
  const [selectedSolution, setSelectedSolution] = useState<SolutionCard | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'PhoneCall':
        return <PhoneCall className="w-6 h-6 text-[#00D4FF]" />;
      case 'HeartPulse':
        return <HeartPulse className="w-6 h-6 text-[#00D4FF]" />;
      case 'Sliders':
        return <Sliders className="w-6 h-6 text-[#00D4FF]" />;
      default:
        return <Zap className="w-6 h-6 text-[#00D4FF]" />;
    }
  };

  return (
    <section id="solutions" className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-900 text-white text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#00D4FF]" />
            <span>AYP Core Modular Solutions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight">
            Tailored Automation Solutions For Your Business.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Choose individual modules or deploy the full AYP automation suite across your practice or service business.
          </p>
        </div>

        {/* Core Solution Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {SOLUTIONS_DATA.map((sol) => (
            <div
              key={sol.id}
              className="b2b-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between group hover:border-slate-400 transition-all bg-white"
            >
              <div>
                {/* Header Icon + Tagline */}
                <div className="w-12 h-12 rounded-xl bg-[#0F172A] flex items-center justify-center mb-6 shadow-md">
                  {getIcon(sol.icon)}
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-1">{sol.title}</h3>
                <p className="text-xs font-semibold text-slate-500 mb-4">{sol.tagline}</p>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {sol.description}
                </p>

                {/* Feature Bullet Points */}
                <div className="space-y-2.5 mb-8">
                  {sol.features.map((ft, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{ft}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Metric & Detail Trigger */}
              <div className="pt-6 border-t border-slate-100 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span>Impact Metric:</span>
                  <span className="text-emerald-700 font-bold">{sol.metrics}</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedSolution(sol)}
                    className="flex-1 py-2.5 px-3 rounded-lg border border-slate-300 hover:border-slate-400 text-slate-800 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Inspect Workflow</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={onOpenConsultation}
                    className="py-2.5 px-3 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Deploy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Solution Workflow Inspection Modal */}
        {selectedSolution && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative space-y-6">
              <button
                onClick={() => setSelectedSolution(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-[#0F172A] flex items-center justify-center">
                  {getIcon(selectedSolution.icon)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{selectedSolution.title}</h3>
                  <p className="text-xs text-slate-500">{selectedSolution.tagline}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                <div className="font-bold text-slate-900 uppercase tracking-wider">Automated Workflow Scenario</div>
                <div className="space-y-2 text-slate-700">
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-slate-900 w-20 shrink-0">Trigger:</span>
                    <span>{selectedSolution.sampleWorkflow.trigger}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-slate-900 w-20 shrink-0">AYP Action:</span>
                    <span>{selectedSolution.sampleWorkflow.action}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-emerald-800 w-20 shrink-0">Outcome:</span>
                    <span className="font-semibold text-emerald-800">{selectedSolution.sampleWorkflow.result}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Key Features Included</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {selectedSolution.features.map((f, i) => (
                    <div key={i} className="p-2 rounded bg-slate-100 text-slate-800 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
                <button
                  onClick={() => setSelectedSolution(null)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setSelectedSolution(null);
                    onOpenConsultation();
                  }}
                  className="px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>Book Process Audit for {selectedSolution.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#00D4FF]" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
