import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { AypLogo } from './AypLogo';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8FAFC]/90 backdrop-blur-md border-b border-slate-200/80 py-3.5 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="cursor-pointer flex items-center"
          >
            <AypLogo variant="dark" size="lg" showTagline={true} />
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
            <button
              onClick={() => scrollToSection('customer-interaction')}
              className="hover:text-[#0F172A] transition-colors py-1 cursor-pointer flex items-center gap-1.5 font-semibold text-slate-900"
            >
              <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
              AI Customer Care
            </button>
            <button
              onClick={() => scrollToSection('problem')}
              className="hover:text-[#0F172A] transition-colors py-1 cursor-pointer"
            >
              The Problem
            </button>
            <button
              onClick={() => scrollToSection('solutions')}
              className="hover:text-[#0F172A] transition-colors py-1 cursor-pointer"
            >
              Solutions
            </button>
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onOpenConsultation}
              className="hidden sm:inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm hover:shadow active:scale-[0.98] cursor-pointer"
            >
              <span>See How It Works</span>
              <ArrowRight className="w-4 h-4 text-[#00D4FF]" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
            <button
              onClick={() => scrollToSection('customer-interaction')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-50 transition-colors font-semibold text-slate-900"
            >
              AI Customer Care
            </button>
            <button
              onClick={() => scrollToSection('problem')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-50 transition-colors"
            >
              The Problem
            </button>
            <button
              onClick={() => scrollToSection('solutions')}
              className="text-left px-3 py-2 rounded-md hover:bg-slate-50 transition-colors"
            >
              Solutions
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-2.5 px-4 rounded-lg bg-[#0F172A] text-white text-sm font-semibold flex items-center justify-center space-x-2 shadow"
            >
              <span>Book Process Audit</span>
              <ArrowRight className="w-4 h-4 text-[#00D4FF]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
