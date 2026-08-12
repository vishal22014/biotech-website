import React, { useState, useEffect } from 'react';
import { Dna, Menu, X, ChevronRight, Activity, Sparkles } from 'lucide-react';
import { smoothScrollTo } from '../utils/smoothScroll';

interface NavbarProps {
  onOpenDemoModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemoModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Innovation', id: 'about' },
    { name: 'AI Engine', id: 'technology' },
    { name: 'Capabilities', id: 'capabilities' },
    { name: 'Lab Sandbox', id: 'sandbox' },
    { name: 'Clinical Impact', id: 'impact' },
  ];

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    smoothScrollTo(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-bio-dark/80 backdrop-blur-xl border-b border-bio-border/40 shadow-2xl shadow-cyan-950/20'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-bio-cyan to-bio-emerald p-0.5 shadow-lg shadow-bio-cyan/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-bio-dark rounded-[10px] flex items-center justify-center">
                <Dna className="w-6 h-6 text-bio-cyan group-hover:rotate-45 transition-transform duration-500" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-1">
                AETHERIS <span className="text-bio-cyan font-mono text-sm font-normal">BIO</span>
              </span>
              <span className="text-[10px] font-mono tracking-widest text-bio-emerald uppercase">
                Generative Therapeutics
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2 px-4 py-1.5 rounded-full bg-slate-900/60 border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-bio-cyan hover:bg-white/5 rounded-full transition-all duration-200 cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action & Status */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-bio-emerald/10 border border-bio-emerald/30 text-xs font-mono text-bio-emerald">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>CRISPR 3.0 Platform Live</span>
            </div>

            <button
              onClick={onOpenDemoModal}
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-semibold rounded-full group bg-gradient-to-br from-bio-cyan via-bio-teal to-bio-emerald group-hover:from-bio-cyan group-hover:to-bio-emerald text-white shadow-lg shadow-bio-cyan/20 hover:shadow-bio-cyan/40 transition-all duration-300 active:scale-95"
            >
              <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-bio-dark/60 rounded-full group-hover:bg-opacity-0 flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-bio-cyan group-hover:text-white" />
                <span>Schedule Demo</span>
                <ChevronRight className="w-3.5 h-3.5 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={onOpenDemoModal}
              className="px-3 py-1.5 rounded-lg bg-bio-cyan/10 border border-bio-cyan/30 text-xs text-bio-cyan font-medium"
            >
              Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900/80 border border-white/10 text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 px-4 pt-2 pb-6 bg-bio-dark/95 backdrop-blur-2xl border-b border-bio-cyan/20 shadow-2xl animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="px-4 py-3 text-sm font-medium text-slate-200 hover:text-bio-cyan hover:bg-bio-cyan/10 rounded-xl transition cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemoModal();
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-bio-cyan to-bio-emerald text-bio-dark font-bold text-sm flex items-center justify-center space-x-2 shadow-lg shadow-bio-cyan/20"
              >
                <Sparkles className="w-4 h-4" />
                <span>Schedule Platform Demo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
