import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { PROTEIN_PRESETS } from '../data/biotechData';
import { ProteinPreset } from '../types/biotech';
import { FlaskConical, RotateCcw, Zap, Sparkles, Activity, ShieldCheck, Dna, Sliders, Info, Download } from 'lucide-react';

export const MoleculeSandbox: React.FC = () => {
  const [activePreset, setActivePreset] = useState<ProteinPreset>(PROTEIN_PRESETS[0]);
  const [mutatedSequence, setMutatedSequence] = useState<string>(PROTEIN_PRESETS[0].sequence);
  const [affinity, setAffinity] = useState<number>(PROTEIN_PRESETS[0].bindingAffinity);
  const [stability, setStability] = useState<number>(PROTEIN_PRESETS[0].stabilityScore);
  const [solubility, setSolubility] = useState<number>(PROTEIN_PRESETS[0].solubility);
  const [mutationCount, setMutationCount] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sync state on preset change
  useEffect(() => {
    setMutatedSequence(activePreset.sequence);
    setAffinity(activePreset.bindingAffinity);
    setStability(activePreset.stabilityScore);
    setSolubility(activePreset.solubility);
    setMutationCount(0);
  }, [activePreset]);

  // Render molecular atom node simulation on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Atom nodes array based on preset structure color
    const numAtoms = 24;
    const atoms = Array.from({ length: numAtoms }, (_, i) => ({
      x: (Math.cos((i / numAtoms) * Math.PI * 2) * (width * 0.28)) + width / 2,
      y: (Math.sin((i / numAtoms) * Math.PI * 2) * (height * 0.28)) + height / 2,
      z: (Math.sin(i) * 50),
      radius: Math.random() * 5 + 4,
      color: i % 3 === 0 ? activePreset.structureColor : i % 2 === 0 ? '#10b981' : '#a855f7',
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
    }));

    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      angle += 0.015;

      const centerX = width / 2;
      const centerY = height / 2;

      // Render bonding lines between nearby atoms
      for (let i = 0; i < atoms.length; i++) {
        for (let j = i + 1; j < atoms.length; j++) {
          const dx = atoms[i].x - atoms[j].x;
          const dy = atoms[i].y - atoms[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(atoms[i].x, atoms[i].y);
            ctx.lineTo(atoms[j].x, atoms[j].y);
            ctx.strokeStyle = activePreset.structureColor;
            ctx.globalAlpha = Math.max(0.1, (110 - dist) / 110 * 0.5);
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        }
      }

      // Render atom nodes
      atoms.forEach((atom, idx) => {
        atom.x += Math.cos(angle + idx) * 0.4;
        atom.y += Math.sin(angle + idx) * 0.4;

        ctx.beginPath();
        ctx.arc(atom.x, atom.y, atom.radius, 0, Math.PI * 2);
        ctx.fillStyle = atom.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = atom.color;
        ctx.globalAlpha = 0.9;
        ctx.fill();
      });

      // Render central glowing core
      const coreGradient = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, 80);
      coreGradient.addColorStop(0, 'rgba(6, 182, 212, 0.3)');
      coreGradient.addColorStop(1, 'rgba(5, 8, 17, 0)');
      ctx.fillStyle = coreGradient;
      ctx.fillRect(0, 0, width, height);

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [activePreset]);

  // Simulate amino acid point mutation
  const handleMutateBase = (index: number) => {
    const bases = ['A', 'C', 'G', 'T', 'V', 'L', 'S', 'K'];
    const current = mutatedSequence[index];
    const newBase = bases[(bases.indexOf(current) + 1) % bases.length];
    
    const newSeq = mutatedSequence.substring(0, index) + newBase + mutatedSequence.substring(index + 1);
    setMutatedSequence(newSeq);
    setMutationCount((prev) => prev + 1);

    // Calculate dynamic synthetic metrics update
    setAffinity((prev) => Number((Math.max(0.08, prev + (Math.random() * 0.1 - 0.05))).toFixed(2)));
    setStability((prev) => Number((Math.min(99.9, Math.max(80, prev + (Math.random() * 2 - 1)))).toFixed(1)));
    setSolubility((prev) => Number((Math.min(99.9, Math.max(80, prev + (Math.random() * 2 - 1)))).toFixed(1)));
  };

  const handleReset = () => {
    setMutatedSequence(activePreset.sequence);
    setAffinity(activePreset.bindingAffinity);
    setStability(activePreset.stabilityScore);
    setSolubility(activePreset.solubility);
    setMutationCount(0);
  };

  return (
    <section id="sandbox" className="py-24 relative bg-slate-950 border-t border-bio-border/30 overflow-hidden">
      {/* Background accents */}
      <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-bio-purple/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-bio-purple/10 border border-bio-purple/30 text-xs font-mono text-bio-purple mb-4">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>INTERACTIVE MOLECULAR LAB</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            De Novo Molecule &amp; <br />
            <span className="text-gradient-purple">Base-Pair Mutation Workbench</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Select a target therapeutic preset below. Click on individual sequence amino acid codons to simulate point mutations and observe real-time thermodynamic changes.
          </p>
        </div>

        {/* Preset Selection Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {PROTEIN_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => setActivePreset(preset)}
              className={`p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between ${
                activePreset.id === preset.id
                  ? 'bg-bio-purple/20 border-bio-purple text-white shadow-xl shadow-bio-purple/15'
                  : 'bg-bio-dark/70 border-white/5 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div>
                <span className="text-[10px] font-mono text-bio-purple uppercase">{preset.category}</span>
                <h4 className="font-bold text-sm text-white mt-1">{preset.name}</h4>
              </div>
              <div className="mt-3 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>MW: {preset.mw} kDa</span>
                <span style={{ color: preset.structureColor }}>● Live</span>
              </div>
            </button>
          ))}
        </div>

        {/* Workbench Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Canvas Visualizer */}
          <div className="lg:col-span-6 relative w-full h-[400px] glass-panel-glow rounded-3xl border border-bio-purple/30 overflow-hidden flex items-center justify-center">
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Overlay Info pill */}
            <div className="absolute top-4 left-4 p-3 rounded-2xl bg-bio-dark/80 backdrop-blur-md border border-white/10 text-xs font-mono">
              <span className="text-bio-purple font-bold block">{activePreset.name}</span>
              <span className="text-slate-400 text-[10px]">{activePreset.formula}</span>
            </div>

            {/* Mutation counter pill */}
            <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-bio-cyan/10 border border-bio-cyan/30 text-xs font-mono text-bio-cyan">
              <span>Mutations Applied: {mutationCount}</span>
            </div>

            {/* Reset button */}
            {mutationCount > 0 && (
              <button
                onClick={handleReset}
                className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200 flex items-center space-x-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5 text-bio-purple" />
                <span>Reset Sequence</span>
              </button>
            )}
          </div>

          {/* Right Metrics & Mutation Matrix */}
          <div className="lg:col-span-6 space-y-6 glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display font-bold text-xl text-white">Amino Acid Codon Editor</h3>
                <span className="text-xs font-mono text-slate-500">Click base to mutate</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                {activePreset.description}
              </p>

              {/* Interactive Codons Matrix */}
              <div className="bg-bio-dark p-4 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-[10px] font-mono text-slate-500 block uppercase">Primary Sequence Alignment:</span>
                <div className="flex flex-wrap gap-1.5 font-mono text-xs max-h-32 overflow-y-auto p-1">
                  {mutatedSequence.split('').map((char, i) => (
                    <button
                      key={i}
                      onClick={() => handleMutateBase(i)}
                      className={`w-7 h-7 rounded-lg border flex items-center justify-center font-bold transition-all ${
                        char !== activePreset.sequence[i]
                          ? 'bg-bio-purple text-white border-bio-purple shadow-lg shadow-bio-purple/40 animate-pulse'
                          : 'bg-slate-900 text-bio-cyan border-slate-700 hover:border-bio-cyan'
                      }`}
                      title={`Position ${i + 1}: Click to mutate base ${char}`}
                    >
                      {char}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Output Indicators */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-2xl bg-bio-dark/60 border border-bio-cyan/30 text-center">
                <span className="block text-[10px] font-mono text-slate-400">Binding Affinity</span>
                <span className="text-lg font-bold text-bio-cyan font-mono">{affinity} nM</span>
              </div>

              <div className="p-3 rounded-2xl bg-bio-dark/60 border border-bio-emerald/30 text-center">
                <span className="block text-[10px] font-mono text-slate-400">Thermal Stability</span>
                <span className="text-lg font-bold text-bio-emerald font-mono">{stability}%</span>
              </div>

              <div className="p-3 rounded-2xl bg-bio-dark/60 border border-bio-purple/30 text-center">
                <span className="block text-[10px] font-mono text-slate-400">Hydro-Solubility</span>
                <span className="text-lg font-bold text-bio-purple font-mono">{solubility}%</span>
              </div>
            </div>

            {/* Download Config CTA */}
            <button
              onClick={() => alert(`Exported target sequence configuration for ${activePreset.name}!`)}
              className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-bio-purple/30 text-slate-200 font-semibold text-xs flex items-center justify-center space-x-2 transition"
            >
              <Download className="w-4 h-4 text-bio-purple" />
              <span>Export PDB / FASTA Target Payload</span>
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
