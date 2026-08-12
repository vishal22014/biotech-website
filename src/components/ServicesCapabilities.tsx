import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAPABILITIES } from '../data/biotechData';
import { CapabilityItem } from '../types/biotech';
import { Dna, Zap, Cpu, Bot, ArrowRight, Check, X, Sparkles, Sliders } from 'lucide-react';

interface ServicesProps {
  onOpenDemoModal: () => void;
}

export const ServicesCapabilities: React.FC<ServicesProps> = ({ onOpenDemoModal }) => {
  const [selectedCapability, setSelectedCapability] = useState<CapabilityItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dna': return <Dna className="w-6 h-6 text-bio-cyan" />;
      case 'Zap': return <Zap className="w-6 h-6 text-bio-emerald" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-bio-purple" />;
      case 'Bot': return <Bot className="w-6 h-6 text-bio-teal" />;
      default: return <Dna className="w-6 h-6 text-bio-cyan" />;
    }
  };

  return (
    <section id="capabilities" className="py-24 relative bg-bio-dark border-t border-bio-border/30">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-bio-cyan/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-bio-emerald/10 border border-bio-emerald/30 text-xs font-mono text-bio-emerald mb-4">
            <Sliders className="w-3.5 h-3.5" />
            <span>PLATFORM CAPABILITIES</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            End-to-End Pipeline for <br />
            <span className="text-gradient-emerald">Therapeutic Gene &amp; Protein Discovery</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            From computational target design to automated wet-lab validation, Aetheris Bio provides an integrated end-to-end platform for biotech and pharmaceutical leaders.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPABILITIES.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-panel rounded-3xl p-6 border border-white/10 hover:border-bio-cyan/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Corner Glow Accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.gradient} blur-2xl group-hover:blur-xl transition-all pointer-events-none`} />

              <div>
                {/* Icon Header */}
                <div className="w-12 h-12 rounded-2xl bg-bio-dark border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-bio-cyan/50 transition-all">
                  {getIcon(item.iconName)}
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-bio-cyan transition-colors">
                  {item.title}
                </h3>

                <p className="text-slate-400 text-xs leading-relaxed mb-6 font-light">
                  {item.shortDesc}
                </p>
              </div>

              <div>
                {/* Stats row */}
                <div className="grid grid-cols-2 gap-2 py-3 border-t border-slate-800/80 mb-4 text-xs font-mono">
                  {item.stats.map((s, i) => (
                    <div key={i}>
                      <span className="block text-[10px] text-slate-500">{s.label}</span>
                      <span className="font-bold text-bio-cyan">{s.value}</span>
                    </div>
                  ))}
                </div>

                {/* View Details Button */}
                <button
                  onClick={() => setSelectedCapability(item)}
                  className="w-full py-2.5 rounded-xl bg-slate-900/80 hover:bg-bio-cyan/20 border border-white/10 hover:border-bio-cyan/40 text-xs font-semibold text-slate-200 hover:text-bio-cyan transition-all flex items-center justify-center space-x-1.5"
                >
                  <span>Explore Specs</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Detail Viewer */}
        <AnimatePresence>
          {selectedCapability && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bio-dark/80 backdrop-blur-xl"
              onClick={() => setSelectedCapability(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel-glow rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-bio-cyan/40 shadow-2xl relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCapability(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 rounded-2xl bg-bio-dark border border-bio-cyan/30">
                    {getIcon(selectedCapability.iconName)}
                  </div>
                  <div>
                    <span className="text-xs font-mono text-bio-cyan uppercase">Technical Specification</span>
                    <h3 className="font-display font-bold text-2xl text-white">{selectedCapability.title}</h3>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {selectedCapability.fullDesc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedCapability.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-bio-cyan/10 border border-bio-cyan/30 text-xs font-mono text-bio-cyan">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Detailed Metrics */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 mb-6 font-mono text-xs">
                  {selectedCapability.stats.map((s, i) => (
                    <div key={i}>
                      <span className="block text-slate-500">{s.label}</span>
                      <span className="text-lg font-bold text-bio-emerald">{s.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setSelectedCapability(null);
                      onOpenDemoModal();
                    }}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-bio-cyan to-bio-emerald text-bio-dark font-bold text-sm flex items-center justify-center space-x-2 shadow-lg shadow-bio-cyan/20"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Request Capability Pilot</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
