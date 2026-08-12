import React from 'react';
import { motion } from 'framer-motion';
import { METRICS, CLINICAL_PIPELINE } from '../data/biotechData';
import { TrendingUp, Activity, Globe, Award, CheckCircle2, ChevronRight } from 'lucide-react';

export const StatisticsImpact: React.FC = () => {
  return (
    <section id="impact" className="py-24 relative bg-bio-dark border-t border-bio-border/30 overflow-hidden">
      {/* Radial lighting background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-bio-cyan/5 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-bio-emerald/10 border border-bio-emerald/30 text-xs font-mono text-bio-emerald mb-4">
            <Activity className="w-3.5 h-3.5" />
            <span>CLINICAL PIPELINE &amp; IMPACT</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Quantifiable Acceleration &amp; <br />
            <span className="text-gradient-emerald">Active Clinical Pipeline</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Real-world performance validation from in silico generative predictions to active human clinical trials.
          </p>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {METRICS.map((met, index) => (
            <motion.div
              key={met.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-panel-glow rounded-3xl p-6 border border-bio-cyan/30 flex flex-col justify-between group hover:border-bio-cyan transition-all"
            >
              <div>
                <span className="text-[10px] font-mono text-bio-cyan uppercase tracking-wider block mb-2">
                  METRIC {index + 1}
                </span>
                <div className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight mb-2 group-hover:scale-105 transition-transform origin-left">
                  {met.prefix}{met.numericValue}{met.suffix}
                </div>
                <h4 className="font-semibold text-sm text-slate-200 mb-2">{met.label}</h4>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed font-light pt-3 border-t border-slate-800/80">
                {met.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Clinical Pipeline Showcase */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-800 mb-6 gap-4">
            <div>
              <span className="text-xs font-mono text-bio-emerald uppercase">Therapeutic Candidates</span>
              <h3 className="font-display font-bold text-2xl text-white">Active Clinical Pipeline Status</h3>
            </div>
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
              <span className="w-2.5 h-2.5 rounded-full bg-bio-emerald animate-ping" />
              <span>Phase II Human Trial Enrolling</span>
            </div>
          </div>

          {/* Pipeline Items */}
          <div className="space-y-6">
            {CLINICAL_PIPELINE.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-bio-dark/70 border border-slate-800 hover:border-bio-cyan/40 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center space-x-3">
                      <span className="font-display font-bold text-lg text-white">{item.title}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-bio-cyan/10 border border-bio-cyan/30 text-[11px] font-mono text-bio-cyan font-semibold">
                        {item.phase}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Indication: <span className="text-slate-200 font-medium">{item.indication}</span> | Target Gene: <span className="text-bio-emerald font-mono">{item.targetGene}</span>
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-mono text-bio-cyan font-bold">{item.progress}% Completed</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-bio-cyan to-bio-emerald rounded-full"
                  />
                </div>

                {/* Partner Badges */}
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-1">
                  <span>Partners: {item.partners.join(', ')}</span>
                  <span className="text-bio-emerald flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> Target Validated
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
