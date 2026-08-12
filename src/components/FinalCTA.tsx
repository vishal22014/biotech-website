import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, Mail, Shield } from 'lucide-react';

interface FinalCTAProps {
  onOpenDemoModal: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenDemoModal }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setSubscribed(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#06b6d4', '#10b981', '#a855f7'],
    });
  };

  return (
    <section className="py-24 relative bg-slate-950 border-t border-bio-border/30 overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-bio-cyan/10 via-bio-emerald/10 to-bio-purple/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-14 border border-bio-cyan/40 shadow-2xl relative overflow-hidden text-center">
          
          {/* Subtle Cyber Grid */}
          <div className="absolute inset-0 biotech-grid-bg opacity-30 pointer-events-none" />

          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            {/* Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-bio-cyan/10 border border-bio-cyan/30 text-xs font-mono text-bio-cyan">
              <Sparkles className="w-3.5 h-3.5" />
              <span>JOIN THE GENERATIVE BIOLOGY REVOLUTION</span>
            </div>

            {/* Title */}
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              Ready to Accelerate Your Therapeutic <br />
              <span className="text-gradient-cyan">Pipeline with Generative AI?</span>
            </h2>

            {/* Paragraph */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
              Partner with Aetheris Bio to co-develop target antibodies, custom Cas nucleases, or leverage our enterprise bio-computation API.
            </p>

            {/* Actions: Demo Modal Trigger & Newsletter Signup */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
              <button
                onClick={onOpenDemoModal}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-bio-cyan via-bio-teal to-bio-emerald text-bio-dark font-bold text-sm tracking-wide shadow-xl shadow-bio-cyan/25 hover:shadow-bio-cyan/40 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Schedule Platform Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Newsletter Subscription Box */}
            <div className="pt-8 border-t border-slate-800/80 max-w-md mx-auto">
              <span className="block text-xs font-mono text-slate-400 mb-3">
                Subscribe to Aetheris Bioweekly Research Intelligence
              </span>

              {subscribed ? (
                <div className="p-3.5 rounded-2xl bg-bio-emerald/10 border border-bio-emerald/40 text-bio-emerald font-mono text-xs flex items-center justify-center space-x-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed! Research whitepaper sent to {email}.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="Enter researcher email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-bio-dark border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-bio-cyan"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-xl bg-bio-cyan/20 hover:bg-bio-cyan/30 text-bio-cyan border border-bio-cyan/40 text-xs font-mono font-bold transition"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

            {/* Compliance Note */}
            <div className="flex items-center justify-center space-x-2 text-[11px] font-mono text-slate-500 pt-2">
              <Shield className="w-3.5 h-3.5 text-bio-emerald" />
              <span>HIPAA Compliant | SOC-2 Type II Certified | ISO 27001 Bio-Data Security</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
