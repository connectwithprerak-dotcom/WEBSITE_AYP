import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, Building2, User, Mail, Phone, Calendar, Sparkles, MessageSquare } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: 'Dental Clinic',
    dailyMissedEnquiries: '3-5 enquiries/day',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative overflow-hidden">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 text-[#00D4FF] text-[11px] font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                AYP PROCESS AUDIT
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                Schedule Your 15-Min Process Audit
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We'll analyze your current patient response workflow and design a tailored automation blueprint for your clinic.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Dr. Alexander Vance"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 focus:border-[#0F172A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Work Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="alexander@apexdental.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 focus:border-[#0F172A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 focus:border-[#0F172A] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Clinic / Practice Name</label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Apex Dental Care"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 focus:border-[#0F172A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Business Category</label>
                  <select
                    value={formData.businessType}
                    onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white focus:border-[#0F172A] focus:outline-none"
                  >
                    <option value="Dental Clinic">Dental Clinic</option>
                    <option value="Medical Spa">Medical Spa</option>
                    <option value="Specialty Healthcare">Specialty Healthcare</option>
                    <option value="Professional Services">Professional Services</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Estimated Daily Missed / Delayed Calls or Chats</label>
                <select
                  value={formData.dailyMissedEnquiries}
                  onChange={(e) => setFormData({ ...formData, dailyMissedEnquiries: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white focus:border-[#0F172A] focus:outline-none"
                >
                  <option value="1-2 enquiries/day">1-2 enquiries per day</option>
                  <option value="3-5 enquiries/day">3-5 enquiries per day</option>
                  <option value="6-10 enquiries/day">6-10 enquiries per day</option>
                  <option value="10+ enquiries/day">10+ enquiries per day</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#0F172A] text-white font-bold text-sm hover:bg-slate-800 transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Automation Audit</span>
                  <ArrowRight className="w-4 h-4 text-[#00D4FF]" />
                </button>
              </div>

              <p className="text-[11px] text-slate-400 text-center font-mono pt-1">
                🔒 Strictly confidential • Zero sales pressure
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900">
              Audit Request Received!
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
              Thank you, <strong className="text-slate-900">{formData.name}</strong>. An AYP Process Specialist will review <strong className="text-slate-900">{formData.businessName}</strong>'s workflow and send a customized automation roadmap to <span className="font-mono text-slate-800">{formData.email}</span>.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 text-left space-y-1.5 font-mono">
              <div>✓ Business: {formData.businessName} ({formData.businessType})</div>
              <div>✓ Target Velocity: Instant &lt;5s Response</div>
              <div>✓ Next Step: Calendar Invite Sent</div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleReset}
                className="w-full py-3 px-4 rounded-xl bg-[#0F172A] text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Return to Website
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
