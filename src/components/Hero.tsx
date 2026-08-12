import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Cpu, Dna, FlaskConical, Play, Sparkles } from 'lucide-react';
import { DnaCanvas3D } from './DnaCanvas3D';
import { smoothScrollTo } from '../utils/smoothScroll';

interface HeroProps {
  onOpenDemoModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemoModal }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-hero-gradient">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-bio-cyan/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-bio-emerald/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-bio-purple/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <motion.div
            className="lg:col-span-6 space-y-6 text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Pill Tag */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-bio-cyan/10 border border-bio-cyan/30 text-xs font-mono text-bio-cyan">
              <Sparkles className="w-3.5 h-3.5 text-bio-cyan animate-spin-slow" />
              <span className="tracking-wide">NEXT-GEN BIOTHERAPEUTICS ENGINE</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
              Architecting Life <br />
              <span className="text-gradient-cyan">Generative Biology</span> &amp; <br />
              Targeted Therapeutics.
            </h1>

            {/* Subheading */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl font-light">
              Aetheris Bio unifies 45-billion parameter transformer models with microfluidic wet-lab robotics to design de novo proteins, target rare mutations, and reduce clinical discovery timelines by <span className="text-bio-emerald font-semibold">4.2x</span>.
            </p>

            {/* Quick Feature Badges */}
            <div className="grid grid-cols-2 gap-3 pt-2 max-w-lg">
              <div className="flex items-center space-x-2 p-2.5 rounded-xl bg-slate-900/60 border border-white/5 backdrop-blur-sm">
                <Dna className="w-4 h-4 text-bio-cyan" />
                <span className="text-xs text-slate-300 font-medium">De Novo Protein Folding</span>
              </div>
              <div className="flex items-center space-x-2 p-2.5 rounded-xl bg-slate-900/60 border border-white/5 backdrop-blur-sm">
                <Cpu className="w-4 h-4 text-bio-emerald" />
                <span className="text-xs text-slate-300 font-medium">Zero Off-Target CRISPR</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                onClick={onOpenDemoModal}
                className="px-7 py-4 rounded-2xl bg-gradient-to-r from-bio-cyan via-bio-teal to-bio-emerald text-bio-dark font-bold text-sm tracking-wide shadow-xl shadow-bio-cyan/25 hover:shadow-bio-cyan/40 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center space-x-2 group"
              >
                <span>Request Platform Access</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#sandbox"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo('sandbox');
                }}
                className="px-7 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-bio-cyan/30 hover:border-bio-cyan/60 text-white font-medium text-sm transition-all duration-300 flex items-center justify-center space-x-2 backdrop-blur-md cursor-pointer"
              >
                <FlaskConical className="w-4 h-4 text-bio-cyan" />
                <span>Launch Lab Sandbox</span>
              </a>
            </div>

            {/* Real-time stats ticker bar */}
            <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between max-w-lg text-xs font-mono text-slate-400">
              <div>
                <span className="block font-bold text-white text-sm">120M+</span>
                <span className="text-slate-500">Molecules Screened</span>
              </div>
              <div className="h-8 w-[1px] bg-slate-800" />
              <div>
                <span className="block font-bold text-bio-cyan text-sm">99.4%</span>
                <span className="text-slate-500">Binding Accuracy</span>
              </div>
              <div className="h-8 w-[1px] bg-slate-800" />
              <div>
                <span className="block font-bold text-bio-emerald text-sm">Phase II</span>
                <span className="text-slate-500">Lead Candidate</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3D Visualizer & Floating Badges */}
          <motion.div
            className="lg:col-span-6 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            {/* 3D DNA Canvas */}
            <DnaCanvas3D interactive={true} />

            {/* Floating Live Metric Card Top Right */}
            <motion.div
              className="absolute -top-6 -right-2 sm:right-4 p-4 rounded-2xl glass-panel-glow border border-bio-cyan/40 shadow-2xl max-w-[200px]"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            >
              <div className="flex items-center space-x-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-bio-emerald" />
                <span className="text-[10px] font-mono text-bio-emerald uppercase">Affinity Verified</span>
              </div>
              <p className="text-xs font-bold text-white">0.42 nM Target Binding</p>
              <p className="text-[10px] text-slate-400">Experimental wet-lab proof</p>
            </motion.div>

            {/* Floating Live Metric Card Bottom Left */}
            <motion.div
              className="absolute -bottom-6 -left-2 sm:left-4 p-4 rounded-2xl glass-panel-emerald border border-bio-emerald/40 shadow-2xl max-w-[210px]"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1 }}
            >
              <div className="flex items-center space-x-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-bio-cyan animate-pulse" />
                <span className="text-[10px] font-mono text-bio-cyan uppercase">AI Model Active</span>
              </div>
              <p className="text-xs font-bold text-white">45B Transformer Engine</p>
              <p className="text-[10px] text-slate-400">10M iterations / sec</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
