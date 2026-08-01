import React from 'react';
import {
  PhoneCall,
  Phone,
  CheckCheck,
  Sparkles,
  Bot,
  ArrowRight,
  Zap,
  CheckCircle2,
  Clock,
  Globe2,
  Languages,
  MessageSquareText,
  CalendarCheck2,
  HeartHandshake
} from 'lucide-react';

import aiVoiceImg from '../assets/images/ai_voice_receptionist_1785581270130.jpg';

interface CustomerInteractionSectionProps {
  onOpenConsultation?: () => void;
}

const WhatsAppLogo = () => (
  <svg className="w-5 h-5 fill-current text-[#25D366]" viewBox="0 0 24 24">
    <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.964 9.964 0 001.333 4.993L2 22l5.233-1.237a9.98 9.98 0 004.779 1.217h.004c5.505 0 9.988-4.478 9.989-9.985A9.98 9.98 0 0012.012 2zm.003 18.293h-.003a8.31 8.31 0 01-4.238-1.162l-.304-.18-3.11.736.736-3.033-.198-.315a8.292 8.292 0 01-1.272-4.356c0-4.582 3.73-8.31 8.314-8.31 2.218 0 4.303.865 5.871 2.435a8.27 8.27 0 012.432 5.867c0 4.583-3.73 8.313-8.232 8.318zm4.558-6.223c-.25-.125-1.478-.729-1.707-.812-.229-.083-.396-.125-.562.125-.167.25-.646.812-.792.979-.146.167-.292.188-.542.063-.25-.125-1.056-.389-2.012-1.242-.744-.663-1.247-1.482-1.393-1.732-.146-.25-.015-.385.11-.509.112-.112.25-.292.375-.438.125-.146.167-.25.25-.417.083-.167.042-.313-.021-.438-.063-.125-.562-1.354-.771-1.854-.204-.488-.411-.422-.562-.43h-.479c-.167 0-.438.063-.667.313s-.875.854-.875 2.083c0 1.229.896 2.417 1.02 2.583.125.167 1.764 2.693 4.274 3.777.597.258 1.063.412 1.427.528.6.19 1.146.163 1.577.099.48-.071 1.478-.604 1.687-1.188.208-.583.208-1.083.146-1.188-.063-.105-.229-.167-.479-.292z"/>
  </svg>
);

export const CustomerInteractionSection: React.FC<CustomerInteractionSectionProps> = ({
  onOpenConsultation,
}) => {
  return (
    <section id="customer-interaction" className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200/80 relative overflow-hidden">
      {/* Subtle ambient gradient highlights */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-sky-400/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-emerald-400/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-800 shadow-2xs">
            <Bot className="w-4 h-4 text-[#00D4FF]" />
            <span>AI Receptionist in Action</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            How AYP Handles Your Customers 24/7
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Whether your customers message on WhatsApp or call your business phone line, AYP’s AI Receptionist answers instantly, handles queries, and locks in appointments.
          </p>
        </div>

        {/* 3 Step Flow Quick Bar */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center font-bold text-sm shrink-0">
              <MessageSquareText className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">1. Instant Response</h4>
              <p className="text-[11px] text-slate-500">Replies in &lt;2 seconds 24/7 in English & Hindi</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 flex items-center justify-center font-bold text-sm shrink-0">
              <CalendarCheck2 className="w-4 h-4 text-sky-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">2. Calendar Sync</h4>
              <p className="text-[11px] text-slate-500">Locks bookings directly into your calendar</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-700 border border-purple-200 flex items-center justify-center font-bold text-sm shrink-0">
              <HeartHandshake className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">3. Follow-Up Care</h4>
              <p className="text-[11px] text-slate-500">Sends appointment reminders & review requests</p>
            </div>
          </div>
        </div>

        {/* Clean Visual Cards Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: WhatsApp Customer Handling */}
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-5 hover:border-emerald-300 transition-all">
            <div className="space-y-4">
              {/* Top Header */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
                  <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-2xs">
                    <WhatsAppLogo />
                  </div>
                  <span>WhatsApp AI Receptionist</span>
                </div>
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-md">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  Instant &lt;2s Reply
                </span>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Instant WhatsApp Chat & Booking
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                  Customers ask questions, view calendar availability, and receive booking confirmations directly inside WhatsApp.
                </p>
              </div>

              {/* Language Tag */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-2 text-xs text-slate-800 font-medium">
                <Languages className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Supports <strong>English</strong> & <strong>Hindi (हिंदी)</strong></span>
              </div>

              {/* Simple Authentic WhatsApp Chat UI Box */}
              <div className="rounded-xl bg-[#E5DDD5]/70 border border-slate-200 p-3.5 space-y-2.5 font-sans text-xs shadow-2xs">
                {/* Header Bar */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-300/80 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#075E54] flex items-center justify-center text-white font-bold text-[10px]">
                      AYP
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block text-xs leading-none">AYP WhatsApp Assistant</span>
                      <span className="text-[10px] text-emerald-700 font-medium">Online 24/7 • Verified</span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-700 text-white px-2 py-0.5 rounded font-medium">
                    24/7 Active
                  </span>
                </div>

                {/* Message 1: Customer query in Hindi/English */}
                <div className="flex justify-end">
                  <div className="max-w-[85%] p-2.5 rounded-xl bg-[#DCF8C6] text-slate-900 rounded-tr-none shadow-2xs space-y-0.5">
                    <p className="text-xs text-slate-800">
                      Hi, kya kal afternoon me doctor appointment available hai?
                    </p>
                    <div className="flex items-center justify-end gap-1 text-[9px] text-slate-500">
                      <span>10:14 AM</span>
                      <CheckCheck className="w-3 h-3 text-sky-600" />
                    </div>
                  </div>
                </div>

                {/* Message 2: AI Reply offering slots */}
                <div className="flex justify-start">
                  <div className="max-w-[88%] p-2.5 rounded-xl bg-white text-slate-900 rounded-tl-none border border-slate-200 shadow-2xs space-y-1">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700">
                      <Sparkles className="w-3 h-3 text-emerald-600" />
                      <span>AYP AI Assistant</span>
                    </div>
                    <p className="text-xs text-slate-800 leading-snug">
                      Hello! Ji haan, Dr. Sarah <strong>2:30 PM</strong> aur <strong>4:15 PM</strong> par available hain. Aap kaunsa time prefer karenge?
                    </p>
                    <div className="text-[9px] text-slate-400 text-right">10:14 AM</div>
                  </div>
                </div>

                {/* Message 3: Customer response */}
                <div className="flex justify-end">
                  <div className="max-w-[80%] p-2.5 rounded-xl bg-[#DCF8C6] text-slate-900 rounded-tr-none shadow-2xs space-y-0.5">
                    <p className="text-xs text-slate-800">2:30 PM wala slot book kar dijiye.</p>
                    <div className="flex items-center justify-end gap-1 text-[9px] text-slate-500">
                      <span>10:15 AM</span>
                      <CheckCheck className="w-3 h-3 text-sky-600" />
                    </div>
                  </div>
                </div>

                {/* Message 4: AI Confirmation */}
                <div className="flex justify-start">
                  <div className="max-w-[88%] p-2.5 rounded-xl bg-white text-slate-900 rounded-tl-none border border-slate-200 shadow-2xs space-y-1">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700">
                      <Sparkles className="w-3 h-3 text-emerald-600" />
                      <span>AYP AI Assistant</span>
                    </div>
                    <p className="text-xs text-slate-800 leading-snug">
                      Great! Aapka appointment kal <strong>2:30 PM</strong> ke liye confirm ho gaya hai. SMS and Calendar details bhej diye gaye hain.
                    </p>
                  </div>
                </div>

                {/* Outcome Pill */}
                <div className="p-2 rounded-lg bg-emerald-100/90 border border-emerald-300 text-[11px] text-emerald-950 flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Appointment Booked in Calendar • SMS & WhatsApp details sent</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Voice Phone Call Handling */}
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-5 hover:border-sky-300 transition-all">
            <div className="space-y-4">
              {/* Top Header */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-bold text-sky-900">
                  <div className="w-5 h-5 rounded-full bg-sky-500 text-white flex items-center justify-center shadow-2xs">
                    <Phone className="w-3 h-3" />
                  </div>
                  <span>Voice Phone Receptionist</span>
                </div>
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-md">
                  <Zap className="w-3.5 h-3.5 text-sky-600" />
                  0 Hold Time
                </span>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  24/7 Inbound Phone Call Receptionist
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                  Connects directly to your business phone line. Answers callers in a natural human voice with zero missed calls.
                </p>
              </div>

              {/* Language Tag */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-2 text-xs text-slate-800 font-medium">
                <Globe2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Voice Calls in <strong>English</strong> & <strong>Hindi (हिंदी)</strong></span>
              </div>

              {/* Person calling photo visual */}
              <div className="rounded-xl overflow-hidden border border-slate-200 relative h-36 group">
                <img
                  src={aiVoiceImg}
                  alt="Customer making a phone call to AI Voice Receptionist"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
                  <span className="font-bold text-white text-xs flex items-center gap-1.5 drop-shadow-md">
                    <PhoneCall className="w-3.5 h-3.5 text-[#00D4FF]" />
                    Real-time Voice AI Line
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/90 text-white font-semibold text-[10px] shadow-2xs">
                    Human-like Voice Tone
                  </span>
                </div>
              </div>

              {/* Simple Phone Call Dialogue UI Box */}
              <div className="rounded-xl bg-[#0F172A] p-3.5 text-white border border-slate-800 space-y-3 font-sans text-xs shadow-2xs">
                {/* Header Bar */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-sky-950 border border-[#00D4FF]/40 flex items-center justify-center text-[#00D4FF]">
                      <PhoneCall className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-bold text-white block text-xs leading-none">Inbound Phone Call</span>
                      <span className="text-[10px] text-slate-400">Caller: +91 98765 43210</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active Call
                  </span>
                </div>

                {/* Call Dialogue Transcript */}
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-0.5">
                    <span className="text-slate-400 font-bold block text-[9px] tracking-wider uppercase">Caller Query:</span>
                    <p className="text-slate-200 italic text-xs">
                      "Namaste, kya aap insurance accept karte hain aur Thursday ko slot milega?"
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-0.5">
                    <span className="text-[#00D4FF] font-bold block text-[9px] tracking-wider uppercase">AYP Voice Receptionist:</span>
                    <p className="text-white font-medium text-xs leading-snug">
                      "Namaste! Ji haan, hum saare major insurances accept karte hain. Thursday ko 11:00 AM ka slot khali hai, kya main book kar doon?"
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-0.5">
                    <span className="text-slate-400 font-bold block text-[9px] tracking-wider uppercase">Caller:</span>
                    <p className="text-slate-200 italic text-xs">"Haan, 11:00 AM ka slot book kar dijiye. Thank you!"</p>
                  </div>

                  <div className="p-2 rounded-lg bg-emerald-950/80 border border-emerald-800 text-[11px] text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Call handled in 32s • Slot locked in calendar • SMS sent</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Action Banner */}
        <div className="mt-10 p-6 rounded-2xl bg-[#0F172A] text-white flex flex-col sm:flex-row items-center justify-between gap-5 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold text-white">
              Ready to automate your front desk phone & WhatsApp line?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              We build, train, and connect your custom AI Receptionist in 48 hours.
            </p>
          </div>
          {onOpenConsultation && (
            <button
              onClick={onOpenConsultation}
              className="px-6 py-2.5 rounded-xl bg-[#00D4FF] text-slate-950 font-bold text-xs sm:text-sm hover:bg-sky-300 transition-all cursor-pointer shrink-0 flex items-center gap-2 shadow-md"
            >
              <span>Book Process Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </section>
  );
};


