import React from 'react';
import { Dna, ArrowUp, Activity, ShieldCheck } from 'lucide-react';
import { smoothScrollTo } from '../utils/smoothScroll';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    smoothScrollTo(id);
  };

  return (
    <footer className="bg-bio-dark border-t border-slate-900 text-slate-400 py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Logo & Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bio-cyan to-bio-emerald p-0.5 shadow-lg shadow-bio-cyan/20">
                <div className="w-full h-full bg-bio-dark rounded-[10px] flex items-center justify-center">
                  <Dna className="w-6 h-6 text-bio-cyan" />
                </div>
              </div>
              <span className="font-display font-bold text-xl text-white">
                AETHERIS <span className="text-bio-cyan font-mono text-sm">BIO</span>
              </span>
            </div>

            <p className="text-xs leading-relaxed max-w-sm text-slate-400 font-light">
              Pioneering generative biotechnology, AI protein folding, and target gene therapies to eradicate intractable genetic diseases.
            </p>

            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-bio-emerald/10 border border-bio-emerald/30 text-xs font-mono text-bio-emerald w-fit">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>Bio-Nodes Operational (99.99% Uptime)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-mono text-xs text-white uppercase font-bold tracking-wider">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-bio-cyan transition">Paradigm Matrix</a></li>
              <li><a href="#technology" onClick={(e) => handleLinkClick(e, 'technology')} className="hover:text-bio-cyan transition">AI Molecular Folding</a></li>
              <li><a href="#capabilities" onClick={(e) => handleLinkClick(e, 'capabilities')} className="hover:text-bio-cyan transition">Capabilities</a></li>
              <li><a href="#sandbox" onClick={(e) => handleLinkClick(e, 'sandbox')} className="hover:text-bio-cyan transition">Codon Workbench</a></li>
            </ul>
          </div>

          {/* Clinical */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-mono text-xs text-white uppercase font-bold tracking-wider">Pipeline</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#impact" onClick={(e) => handleLinkClick(e, 'impact')} className="hover:text-bio-cyan transition">ATH-204 Oncology</a></li>
              <li><a href="#impact" onClick={(e) => handleLinkClick(e, 'impact')} className="hover:text-bio-cyan transition">ATH-309 ALS Protect</a></li>
              <li><a href="#impact" onClick={(e) => handleLinkClick(e, 'impact')} className="hover:text-bio-cyan transition">ATH-512 DMD Repair</a></li>
              <li><a href="#impact" onClick={(e) => handleLinkClick(e, 'impact')} className="hover:text-bio-cyan transition">Clinical Trials</a></li>
            </ul>
          </div>

          {/* Governance */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs text-white uppercase font-bold tracking-wider">Scientific Rigor</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              All therapeutic targets undergo rigorous in vitro and in vivo validation prior to IND filing.
            </p>
            <div className="flex items-center space-x-2 text-[11px] font-mono text-bio-cyan">
              <ShieldCheck className="w-4 h-4" />
              <span>FDA Regulatory Framework</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} Aetheris Therapeutics Inc. All rights reserved.
          </div>

          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-slate-300 transition">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-bio-cyan/20 border border-slate-800 hover:border-bio-cyan/40 text-slate-300 hover:text-bio-cyan transition"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
