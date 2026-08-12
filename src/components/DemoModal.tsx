import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2, ArrowRight, Dna, Building2, User, Mail, ShieldCheck } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<number>(1);
  const [interest, setInterest] = useState<string>('De Novo Protein Design');
  const [fullName, setFullName] = useState<string>('');
  const [institution, setInstitution] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#10b981', '#a855f7'],
    });
  };

  const resetAndClose = () => {
    setStep(1);
    setSubmitted(false);
    setFullName('');
    setInstitution('');
    setEmail('');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bio-dark/85 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="glass-panel-glow rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-bio-cyan/40 shadow-2xl relative overflow-hidden"
        >
          {/* Close X */}
          <button
            onClick={resetAndClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <div>
              {/* Header */}
              <div className="flex items-center space-x-2 text-bio-cyan font-mono text-xs mb-2">
                <Sparkles className="w-4 h-4" />
                <span>ENTERPRISE PLATFORM DEMO</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-1">
                Schedule Platform Access
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Connect with our computational biology team to evaluate Aetheris Bio for your pipeline.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {step === 1 ? (
                  <div className="space-y-4 animate-fadeIn">
                    <label className="block text-xs font-mono text-slate-300">
                      Select Primary Domain of Interest:
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        'De Novo Protein Design',
                        'CRISPR Gene Therapeutics',
                        'Bio-Compute API Access',
                        'Clinical Co-Development',
                      ].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setInterest(item)}
                          className={`p-3 rounded-xl border text-xs text-left font-medium transition ${
                            interest === item
                              ? 'bg-bio-cyan/20 border-bio-cyan text-white font-bold'
                              : 'bg-bio-dark border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full py-3.5 rounded-xl bg-bio-cyan text-bio-dark font-bold text-xs flex items-center justify-center space-x-1.5 shadow-lg shadow-bio-cyan/20 hover:bg-bio-cyan/90 transition"
                    >
                      <span>Next: Enter Contact Info</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5 animate-fadeIn">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">Full Name</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          placeholder="Dr. Eleanor Vance"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-bio-dark border border-slate-800 text-xs text-white focus:outline-none focus:border-bio-cyan"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">Institution / Pharma Company</label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          placeholder="Vertex Bioscience Labs"
                          value={institution}
                          onChange={(e) => setInstitution(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-bio-dark border border-slate-800 text-xs text-white focus:outline-none focus:border-bio-cyan"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">Work Email</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          placeholder="e.vance@vertexbio.org"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-bio-dark border border-slate-800 text-xs text-white focus:outline-none focus:border-bio-cyan"
                        />
                      </div>
                    </div>

                    <div className="flex space-x-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-4 py-3 rounded-xl bg-slate-800 text-slate-300 text-xs font-mono"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-3 rounded-xl bg-gradient-to-r from-bio-cyan to-bio-emerald text-bio-dark font-bold text-xs shadow-lg shadow-bio-cyan/20"
                      >
                        Confirm &amp; Request Demo Call
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          ) : (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-bio-emerald/20 border border-bio-emerald/40 text-bio-emerald flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="font-display font-bold text-2xl text-white">
                Demo Request Confirmed!
              </h3>

              <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="text-bio-cyan font-semibold">{fullName}</span>. A senior computational biologist from Aetheris Bio will reach out to <span className="text-bio-emerald font-mono">{email}</span> within 24 hours with custom API keys and sandbox clearance.
              </p>

              <div className="p-3 rounded-xl bg-bio-dark border border-slate-800 text-left text-[11px] font-mono text-slate-400 space-y-1">
                <div>Domain Selected: <span className="text-bio-cyan">{interest}</span></div>
                <div>Organization: <span className="text-slate-200">{institution}</span></div>
              </div>

              <button
                onClick={resetAndClose}
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
              >
                Close Window
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
