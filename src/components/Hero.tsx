import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  Calendar,
  Clock,
  User,
  Building2,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Mic,
  Send,
  CheckCheck,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { HERO_CHAT_CONVERSATION } from '../data/landingData';

interface HeroProps {
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-advance through conversation steps for interactive feel
  useEffect(() => {
    if (!isPlaying) return;

    if (currentStep < HERO_CHAT_CONVERSATION.length) {
      const nextMsg = HERO_CHAT_CONVERSATION[currentStep];
      if (nextMsg.sender === 'assistant') {
        setIsTyping(true);
        const typingTimer = setTimeout(() => {
          setIsTyping(false);
          const advanceTimer = setTimeout(() => {
            setCurrentStep((prev) => prev + 1);
          }, 1400);
          return () => clearTimeout(advanceTimer);
        }, 900);
        return () => clearTimeout(typingTimer);
      } else {
        const userTimer = setTimeout(() => {
          setCurrentStep((prev) => prev + 1);
        }, 1200);
        return () => clearTimeout(userTimer);
      }
    } else {
      // Pause at end then loop smoothly
      const resetTimer = setTimeout(() => {
        setCurrentStep(0);
      }, 6000);
      return () => clearTimeout(resetTimer);
    }
  }, [currentStep, isPlaying]);

  const handleReplay = () => {
    setCurrentStep(0);
    setIsPlaying(true);
  };

  const scrollToCustomerInteraction = () => {
    const el = document.getElementById('customer-interaction');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSolutions = () => {
    const el = document.getElementById('solutions');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-20 pb-16 sm:pt-28 sm:pb-24 overflow-hidden bg-dots-pattern">
      {/* Background glow accents - Napkin / Apple subtle light blur */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-sky-100/50 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Clean SaaS Copy & Actions */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            {/* Top positioning pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/5 border border-slate-200 text-xs font-semibold text-slate-800 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
              <span className="text-slate-900 font-bold">Patient Growth Engine</span>
              <span className="text-slate-300">:</span>
              <span className="text-slate-600 font-medium">boosts your revenue 24/7</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] tracking-tight leading-[1.18]">
              Never Miss a Customer,{' '}
              <span className="inline-block relative text-[#0F172A] pb-1">
                <span className="relative z-10 underline decoration-[#00D4FF] decoration-4 underline-offset-8">
                  Day or Night.
                </span>
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-xl text-slate-600 max-w-2xl leading-relaxed font-normal">
              AYP helps you automate enquiries, appointment bookings, and follow-ups — so every customer gets an instant response and every opportunity gets captured.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <button
                onClick={scrollToCustomerInteraction}
                className="px-7 py-3.5 rounded-xl bg-[#0F172A] text-white text-sm sm:text-base font-semibold hover:bg-slate-800 transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>See How It Works</span>
                <ArrowRight className="w-4 h-4 text-[#00D4FF] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={scrollToSolutions}
                className="px-7 py-3.5 rounded-xl bg-white text-slate-800 border border-slate-300/90 text-sm sm:text-base font-semibold hover:bg-slate-50 transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Solutions</span>
              </button>
            </div>

            {/* Value Highlights */}
            <div className="pt-3 flex flex-wrap items-center gap-y-2.5 gap-x-6 text-xs sm:text-sm text-slate-600 font-medium border-t border-slate-200/60">
              <div className="flex items-center gap-1.5 pt-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Instant 3-Second Reply</span>
              </div>
              <div className="flex items-center gap-1.5 pt-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>From First Message to Booking — Automatically</span>
              </div>
              <div className="flex items-center gap-1.5 pt-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero Staff Workload</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: WhatsApp Phone Simulator */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            {/* Replay / Status Badge above phone */}
            <div className="w-full max-w-[320px] flex items-center justify-between mb-2.5 px-1 text-xs font-semibold text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-slate-800 font-bold text-[11px] sm:text-xs">Live WhatsApp AI Assistant</span>
              </div>
              <button
                onClick={handleReplay}
                className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs text-[11px] cursor-pointer"
              >
                <RefreshCw className="w-3 h-3 text-[#0F172A]" />
                <span>Replay</span>
              </button>
            </div>

            {/* REALISTIC SLEEK MOBILE PHONE FRAME */}
            <div className="relative mx-auto w-full max-w-[310px] sm:max-w-[330px] bg-[#0F172A] rounded-[38px] p-2.5 sm:p-3 shadow-2xl border-4 border-slate-800 ring-1 ring-slate-900/10">
              {/* Phone Top Notch / Dynamic Island */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-3 bg-slate-950 rounded-full z-30 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-slate-900 mr-2" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-900/60" />
              </div>

              {/* Inner Phone Screen */}
              <div className="relative w-full rounded-[28px] overflow-hidden bg-[#0B141A] text-slate-100 flex flex-col h-[450px] sm:h-[480px]">
                
                {/* WhatsApp Header Bar */}
                <div className="pt-6 pb-2.5 px-3 bg-[#1F2C34] text-white flex items-center justify-between border-b border-slate-800 shrink-0 z-20">
                  <div className="flex items-center space-x-2">
                    <ArrowLeft className="w-3.5 h-3.5 text-slate-300" />
                    
                    {/* Business Avatar */}
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-white text-xs overflow-hidden">
                        <Building2 className="w-4 h-4 text-[#00D4FF]" />
                      </div>
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#1F2C34] rounded-full flex items-center justify-center text-[7px] text-white font-bold">
                        ✓
                      </span>
                    </div>

                    {/* Business Info */}
                    <div className="leading-tight">
                      <div className="flex items-center gap-1">
                        <h3 className="text-[11px] font-bold text-white tracking-tight">Apex Dental Clinic</h3>
                      </div>
                      <p className="text-[9px] text-emerald-400 font-medium">online • AYP Automated</p>
                    </div>
                  </div>

                  {/* WhatsApp Action Icons */}
                  <div className="flex items-center space-x-2.5 text-slate-300">
                    <Video className="w-3.5 h-3.5 cursor-pointer hover:text-white" />
                    <Phone className="w-3.5 h-3.5 cursor-pointer hover:text-white" />
                    <MoreVertical className="w-3.5 h-3.5 cursor-pointer hover:text-white" />
                  </div>
                </div>

                {/* WhatsApp Chat Wall Container */}
                <div className="flex-1 p-2.5 overflow-y-auto space-y-2.5 relative bg-[#0B141A] bg-[radial-gradient(#1A262F_1px,transparent_1px)] [background-size:16px_16px]">
                  
                  {/* Date stamp pill */}
                  <div className="text-center my-1">
                    <span className="text-[9px] font-medium bg-[#182229] text-slate-400 px-2 py-0.5 rounded-md border border-slate-800">
                      TODAY
                    </span>
                  </div>

                  {/* Encrypted Security Notice */}
                  <div className="text-center my-0.5">
                    <span className="inline-block text-[8.5px] bg-[#182229]/90 text-amber-300/80 px-2 py-0.5 rounded-md border border-amber-500/10 max-w-[240px]">
                      🔒 Messages end-to-end encrypted. AYP Assistant active.
                    </span>
                  </div>

                  {/* Chat Messages */}
                  {HERO_CHAT_CONVERSATION.slice(0, currentStep).map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.sender === 'customer' ? 'justify-end' : 'justify-start'
                      } animate-in fade-in slide-in-from-bottom-1 duration-200`}
                    >
                      <div
                        className={`max-w-[85%] rounded-lg px-2.5 py-1.5 text-[11px] leading-snug relative shadow-2xs ${
                          msg.sender === 'customer'
                            ? 'bg-[#005C4B] text-[#E9EDEF] rounded-tr-none'
                            : 'bg-[#202C33] text-[#E9EDEF] rounded-tl-none border border-slate-700/40'
                        }`}
                      >
                        {msg.sender === 'assistant' && (
                          <div className="text-[8.5px] font-bold text-[#00D4FF] mb-0.5 flex items-center gap-1">
                            <span>Apex Assistant</span>
                            <span className="text-[7.5px] bg-slate-800 px-1 rounded text-slate-300">AI</span>
                          </div>
                        )}
                        
                        <p className="text-[10.5px] font-normal tracking-tight">{msg.text}</p>
                        
                        <div className="flex items-center justify-end gap-1 text-[8.5px] text-slate-400 mt-0.5">
                          <span>{msg.timestamp}</span>
                          {msg.sender === 'customer' && (
                            <CheckCheck className="w-2.5 h-2.5 text-[#53BDEB]" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Live Typing Dots for Assistant */}
                  {isTyping && (
                    <div className="flex justify-start animate-in fade-in duration-200">
                      <div className="bg-[#202C33] text-slate-300 rounded-lg rounded-tl-none px-2.5 py-1.5 border border-slate-700/50 flex items-center space-x-1">
                        <span className="text-[8.5px] text-[#00D4FF] font-semibold mr-1">AYP Typing</span>
                        <span className="w-1 h-1 rounded-full bg-[#00D4FF] animate-bounce" />
                        <span className="w-1 h-1 rounded-full bg-[#00D4FF] animate-bounce [animation-delay:0.2s]" />
                        <span className="w-1 h-1 rounded-full bg-[#00D4FF] animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  )}

                  {/* Floating Confirmed Appointment Card Overlay */}
                  {currentStep >= HERO_CHAT_CONVERSATION.length && (
                    <div className="mt-1 p-2.5 rounded-lg bg-[#111B21] border border-emerald-500/50 shadow-xl animate-in zoom-in-95 duration-300">
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 rounded-md bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                          <Calendar className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider">
                              Appointment Locked
                            </span>
                            <span className="text-[8px] bg-emerald-950 text-emerald-300 px-1 py-0.2 rounded border border-emerald-800 font-mono">
                              EHR Synced
                            </span>
                          </div>
                          <p className="text-[11px] font-bold text-white mt-0.5">
                            Dental Cleaning • Tomorrow 11:00 AM
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={onOpenConsultation}
                        className="mt-2 w-full py-1 text-[11px] font-semibold bg-[#00D4FF] text-slate-950 hover:bg-sky-300 rounded-md transition-colors flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <span>Automate Your WhatsApp</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>

                {/* WhatsApp Bottom Input Dock */}
                <div className="p-2 bg-[#1F2C34] flex items-center space-x-1.5 shrink-0 border-t border-slate-800">
                  <div className="flex-1 bg-[#2A3942] rounded-full px-2.5 py-1 flex items-center space-x-1.5 text-slate-400">
                    <Smile className="w-3.5 h-3.5 cursor-pointer hover:text-slate-200" />
                    <span className="text-[11px] text-slate-400 flex-1 truncate">Type a message</span>
                    <Paperclip className="w-3.5 h-3.5 cursor-pointer hover:text-slate-200" />
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#00A884] text-white flex items-center justify-center shrink-0 cursor-pointer shadow-2xs">
                    {currentStep < HERO_CHAT_CONVERSATION.length ? (
                      <Mic className="w-3.5 h-3.5" />
                    ) : (
                      <Send className="w-3 h-3" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Step Progress Pill below Phone */}
            <div className="w-full max-w-[310px] sm:max-w-[330px] mt-3 flex items-center justify-between px-1 text-[11px] text-slate-500 font-medium">
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Real WhatsApp Flow</span>
              </div>
              <div className="flex items-center space-x-1 font-mono text-[10px]">
                <span>Step {Math.min(currentStep, HERO_CHAT_CONVERSATION.length)} / {HERO_CHAT_CONVERSATION.length}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

