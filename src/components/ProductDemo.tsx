import React, { useState } from 'react';
import { Play, CheckCircle2, MessageSquare, Calendar, Bell, Star, Search, Filter, RefreshCw, Send, ShieldCheck, Sparkles, Building2, User } from 'lucide-react';
import { LIVE_DEMO_ACTIVITIES } from '../data/landingData';
import { LiveActivityItem } from '../types';

export const ProductDemo: React.FC = () => {
  const [activeClinicType, setActiveClinicType] = useState<'Dental Clinic' | 'Medical Spa' | 'Professional Services'>('Dental Clinic');
  const [activeTab, setActiveTab] = useState<'all' | 'Incoming Enquiry' | 'Appointment Booked' | 'Follow-up Sent' | 'Review Request'>('all');
  const [activities, setActivities] = useState<LiveActivityItem[]>(LIVE_DEMO_ACTIVITIES);

  // Custom Live Inquiry Sandbox State
  const [customInput, setCustomInput] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);

  const filteredActivities = activities.filter((act) => {
    const matchesClinic = act.clinicType === activeClinicType;
    const matchesTab = activeTab === 'all' || act.type === activeTab;
    return matchesClinic && matchesTab;
  });

  const handleSimulateInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim() || isSimulating) return;

    setIsSimulating(true);

    setTimeout(() => {
      const newActivity: LiveActivityItem = {
        id: `act-${Date.now()}`,
        time: 'Just now',
        customerName: 'Interactive Visitor',
        phoneOrEmail: '+1 (555) 990-[#00D4FF]',
        channel: 'WhatsApp',
        type: 'Appointment Booked',
        status: 'Completed',
        details: `Auto-processed: "${customInput}" → Verified slot & saved to EHR Calendar`,
        clinicType: activeClinicType,
      };

      setActivities((prev) => [newActivity, ...prev]);
      setCustomInput('');
      setIsSimulating(false);
    }, 800);
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'Incoming Enquiry':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Conversation':
        return 'bg-[#00D4FF]/20 text-[#00D4FF] border-[#00D4FF]/30';
      case 'Appointment Booked':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Follow-up Sent':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'Review Request':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <section id="product-demo" className="py-20 sm:py-28 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Interactive Operational Console</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight">
            See AYP Automation In Action.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Experience real-time visibility into incoming patient enquiries, instant conversations, locked calendar appointments, and automated review requests.
          </p>
        </div>

        {/* Business Type Filter Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {(['Dental Clinic', 'Medical Spa', 'Professional Services'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setActiveClinicType(type)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                activeClinicType === type
                  ? 'bg-[#0F172A] text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-4 h-4 text-[#00D4FF]" />
              <span>{type}</span>
            </button>
          ))}
        </div>

        {/* DASHBOARD PREVIEW CONTAINER */}
        <div className="mt-10 rounded-2xl bg-[#0F172A] border border-slate-800 shadow-2xl overflow-hidden text-white">
          {/* Dashboard Header Bar */}
          <div className="p-4 sm:p-6 bg-slate-900 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-[#00D4FF] text-slate-950 font-black flex items-center justify-center text-sm shadow">
                AYP
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white">AYP Control Console</h3>
                  <span className="px-2 py-0.5 text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800 rounded">
                    LIVE FEED
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Viewing: <span className="text-white font-medium">{activeClinicType}</span> • EHR Sync Active
                </p>
              </div>
            </div>

            {/* Quick KPI Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
                <span className="text-[10px] text-slate-400 block">Avg Response</span>
                <span className="text-emerald-400 font-bold">1.8 seconds</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
                <span className="text-[10px] text-slate-400 block">Auto-Booked Today</span>
                <span className="text-[#00D4FF] font-bold">14 Appointments</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
                <span className="text-[10px] text-slate-400 block">Staff Time Saved</span>
                <span className="text-sky-300 font-bold">4.2 Hours</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
                <span className="text-[10px] text-slate-400 block">5-Star Reviews</span>
                <span className="text-purple-300 font-bold">+8 This Week</span>
              </div>
            </div>
          </div>

          {/* Interactive Activity Filter Tabs */}
          <div className="px-4 sm:px-6 py-3 bg-slate-900/60 border-b border-slate-800 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-medium mr-2 hidden sm:inline">Filter Activity:</span>
            {[
              { id: 'all', label: 'All Events' },
              { id: 'Incoming Enquiry', label: 'Incoming Enquiries' },
              { id: 'Appointment Booked', label: 'Booked Appointments' },
              { id: 'Follow-up Sent', label: 'Follow-ups' },
              { id: 'Review Request', label: 'Review Loops' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-slate-700 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Activity Stream Feed */}
          <div className="p-4 sm:p-6 space-y-3 bg-[#0B1120] max-h-[420px] overflow-y-auto">
            {filteredActivities.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">
                No activity records match this filter. Select another filter or test below.
              </div>
            ) : (
              filteredActivities.map((act) => (
                <div
                  key={act.id}
                  className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-slate-300 shrink-0 mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-white text-sm">{act.customerName}</span>
                        <span className="text-slate-500 font-mono text-[11px]">{act.phoneOrEmail}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                          {act.channel}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${getTypeBadgeColor(act.type)}`}>
                          {act.type}
                        </span>
                      </div>
                      <p className="text-slate-300 text-xs mt-1 leading-relaxed">{act.details}</p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between text-[11px] text-slate-400 font-mono border-t sm:border-t-0 border-slate-800 pt-2 sm:pt-0 shrink-0">
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      {act.status}
                    </span>
                    <span>{act.time}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Live Simulator Test Input Bar */}
          <div className="p-4 bg-slate-900 border-t border-slate-800">
            <form onSubmit={handleSimulateInquiry} className="flex flex-col sm:flex-row items-center gap-3">
              <div className="flex-1 w-full relative">
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Test live automation: e.g. 'I need a teeth whitening session on Friday afternoon'"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00D4FF]"
                />
              </div>

              <button
                type="submit"
                disabled={!customInput.trim() || isSimulating}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#00D4FF] text-slate-950 font-bold text-xs hover:bg-sky-300 disabled:opacity-50 transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                {isSimulating ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Simulate Live Inquiry</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
