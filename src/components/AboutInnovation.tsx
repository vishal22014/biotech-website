import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { INNOVATION_MILESTONES } from '../data/biotechData';
import { Dna, ShieldAlert, CheckCircle2, Sparkles, Clock, TrendingUp, Layers } from 'lucide-react';

export const AboutInnovation: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<number>(3); // Default to 2026
  const [activeTab, setActiveTab] = useState<'comparison' | 'timeline'>('comparison');

  const comparisonData = [
    {
      feature: 'Target Discovery Time',
      traditional: '3 to 5 Years',
      aetheris: '14 to 30 Days',
      advantage: '40x Acceleration',
    },
    {
      feature: 'Candidate Screening Volume',
      traditional: '10,000 Molecules',
      aetheris: '120,000,000+ In Silico',
      advantage: '12,000x Scale',
    },
    {
      feature: 'Target Binding Affinity',
      traditional: 'Micromolar (µM)',
      aetheris: 'Sub-Nanomolar (0.42 nM)',
      advantage: '100x Precision',
    },
    {
      feature: 'Off-Target Gene Edits',
      traditional: '2.5% to 5.0%',
      aetheris: '< 0.02% Cleavage',
      advantage: 'Near Zero Toxicity',
    },
    {
      feature: 'Phase I Entry Success Rate',
      traditional: '12%',
      aetheris: '68% Predicted',
      advantage: '5.6x Higher Success',
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-bio-dark border-t border-bio-border/30 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-bio-cyan/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-bio-emerald/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-bio-emerald/10 border border-bio-emerald/30 text-xs font-mono text-bio-emerald mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR SCIENTIFIC PARADIGM</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            From Empirical Guesswork to <br />
            <span className="text-gradient-emerald">Deterministic Generative Biology</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Conventional biotechnology relies on high-throughput trial-and-error. Aetheris Bio rewrites this paradigm by modeling molecular thermodynamics directly with machine intelligence.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('comparison')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'comparison'
                  ? 'bg-bio-cyan text-bio-dark shadow-lg shadow-bio-cyan/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Platform Benchmark Matrix</span>
            </button>
            <button
              onClick={() => setActiveTab('timeline')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'timeline'
                  ? 'bg-bio-cyan text-bio-dark shadow-lg shadow-bio-cyan/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Breakthrough Milestones</span>
            </button>
          </div>
        </div>

        {/* TAB 1: Comparison Matrix */}
        {activeTab === 'comparison' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-bio-cyan/30 shadow-2xl overflow-x-auto"
          >
            <div className="min-w-[650px]">
              <div className="grid grid-cols-12 gap-4 pb-4 border-b border-slate-800 text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                <div className="col-span-4">Therapeutic Vector</div>
                <div className="col-span-3 text-slate-500">Legacy Biotech</div>
                <div className="col-span-3 text-bio-cyan">Aetheris Generative Engine</div>
                <div className="col-span-2 text-bio-emerald text-right">Advantage</div>
              </div>

              <div className="divide-y divide-slate-800/60">
                {comparisonData.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-12 gap-4 py-4 items-center hover:bg-slate-900/40 rounded-xl px-2 transition-colors"
                  >
                    <div className="col-span-4 font-semibold text-slate-200 text-sm flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-bio-cyan" />
                      <span>{row.feature}</span>
                    </div>
                    <div className="col-span-3 text-slate-400 text-xs flex items-center space-x-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-slate-500" />
                      <span>{row.traditional}</span>
                    </div>
                    <div className="col-span-3 text-bio-cyan font-mono text-sm font-bold flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-bio-emerald" />
                      <span>{row.aetheris}</span>
                    </div>
                    <div className="col-span-2 text-right">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-bio-emerald/10 border border-bio-emerald/30 text-[11px] font-mono text-bio-emerald font-bold">
                        {row.advantage}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: Interactive Breakthrough Timeline */}
        {activeTab === 'timeline' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Year Buttons */}
            <div className="lg:col-span-4 space-y-3">
              {INNOVATION_MILESTONES.map((item, index) => (
                <button
                  key={item.year}
                  onClick={() => setSelectedMilestone(index)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                    selectedMilestone === index
                      ? 'bg-gradient-to-r from-bio-cyan/20 to-bio-emerald/10 border-bio-cyan text-white shadow-xl shadow-bio-cyan/10'
                      : 'bg-slate-900/60 border-white/5 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <span className="font-mono text-2xl font-bold text-bio-cyan">{item.year}</span>
                    <div>
                      <h4 className="font-semibold text-sm text-white">{item.title}</h4>
                      <span className="text-[11px] text-bio-emerald font-mono">{item.badge}</span>
                    </div>
                  </div>
                  <TrendingUp className={`w-5 h-5 ${selectedMilestone === index ? 'text-bio-cyan' : 'text-slate-600'}`} />
                </button>
              ))}
            </div>

            {/* Right Detailed Milestone Showcase */}
            <div className="lg:col-span-8">
              {INNOVATION_MILESTONES[selectedMilestone] && (
                <motion.div
                  key={selectedMilestone}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="glass-panel-emerald rounded-3xl p-8 border border-bio-emerald/30 relative"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3.5 py-1 rounded-full bg-bio-emerald/20 border border-bio-emerald/40 text-xs font-mono text-bio-emerald font-bold">
                      MILESTONE {INNOVATION_MILESTONES[selectedMilestone].year}
                    </span>
                    <span className="text-xs font-mono text-bio-cyan bg-bio-cyan/10 px-3 py-1 rounded-full border border-bio-cyan/30">
                      {INNOVATION_MILESTONES[selectedMilestone].impactMetric}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-white mb-4">
                    {INNOVATION_MILESTONES[selectedMilestone].title}
                  </h3>

                  <p className="text-slate-300 text-base leading-relaxed mb-6 font-light">
                    {INNOVATION_MILESTONES[selectedMilestone].description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-bio-emerald/20 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-bio-dark/60 border border-white/10">
                      <span className="block text-slate-500">Validation Protocol</span>
                      <span className="text-bio-emerald font-bold">Closed-Loop Assay</span>
                    </div>
                    <div className="p-3 rounded-xl bg-bio-dark/60 border border-white/10">
                      <span className="block text-slate-500">Peer Reviewed</span>
                      <span className="text-bio-cyan font-bold">Nature Biotechnology 2025</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
};
