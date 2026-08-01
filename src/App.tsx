import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CustomerInteractionSection } from './components/CustomerInteractionSection';
import { ProblemSection } from './components/ProblemSection';
import { WhyItMatters } from './components/WhyItMatters';
import { SolutionsSection } from './components/SolutionsSection';
import { FinalCTA } from './components/FinalCTA';
import { ConsultationModal } from './components/ConsultationModal';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827] flex flex-col font-sans selection:bg-[#00D4FF]/20 selection:text-[#0F172A]">
      {/* Sticky Top Navigation Bar */}
      <Navbar onOpenConsultation={handleOpenConsultation} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* SECTION 1: HERO (Headline, Supporting text, CTAs, Interactive Chat Simulation) */}
        <Hero onOpenConsultation={handleOpenConsultation} />

        {/* SECTION 2: THE PROBLEM (Revenue Leaks, 4 Problem cards, Traditional vs AYP Flow comparison) */}
        <ProblemSection />

        {/* SECTION 3: CUSTOMER INTERACTION (WhatsApp & 24/7 AI Voice Phone Call Agent Showcase) */}
        <CustomerInteractionSection onOpenConsultation={handleOpenConsultation} />

        {/* SECTION 4: WHY IT MATTERS (Statistics, Response Speed Economics, Interactive Revenue Recovery Calculator) */}
        <WhyItMatters />

        {/* SECTION 5: SOLUTIONS (AI Front Desk, Patient Care Manager + Workflow Modals) */}
        <SolutionsSection onOpenConsultation={handleOpenConsultation} />

        {/* SECTION 6: FINAL CTA & FOOTER (Automate Your Process. Grow Your Business.) */}
        <FinalCTA onOpenConsultation={handleOpenConsultation} />
      </main>

      {/* Interactive Process Audit / Consultation Modal */}
      <ConsultationModal isOpen={isConsultationOpen} onClose={handleCloseConsultation} />
    </div>
  );
}
