import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Play, CheckCircle, RefreshCw, Zap, Sliders, Dna, Database } from 'lucide-react';

export const TechResearch: React.FC = () => {
  const [selectedDisease, setSelectedDisease] = useState<'Oncology' | 'Neurodegeneration' | 'Rare Mutations'>('Oncology');
  const [affinityVal, setAffinityVal] = useState<number>(0.42);
  const [thermalStability, setThermalStability] = useState<number>(84.5);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [activeCodeTab, setActiveCodeTab] = useState<'python' | 'json'>('python');

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setAffinityVal(Number((Math.random() * 0.3 + 0.15).toFixed(2)));
      setThermalStability(Number((Math.random() * 8 + 85).toFixed(1)));
    }, 1200);
  };

  const diseasePresets = {
    Oncology: {
      geneTarget: 'KRAS-G12D mutant oncology ligand',
      sequence: 'ATGCGATCGATCGATCGATCGATCGATCGATCGATC',
      pLDDT: 98.4,
    },
    Neurodegeneration: {
      geneTarget: 'SOD1 toxic misfolded protein inhibitor',
      sequence: 'GCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTA',
      pLDDT: 97.2,
    },
    'Rare Mutations': {
      geneTarget: 'DMD Exon-51 base repair exon junction',
      sequence: 'TGCATGCATGCATGCATGCATGCATGCATGCATGCA',
      pLDDT: 99.1,
    },
  };

  const pythonSnippet = `import aetheris_bio as aeth

# Initialize 45B Transformer Generative Engine
engine = aeth.GenerativeEngine(model="aether-v3-pro")

# Configure target protein parameters
target = engine.load_target("${diseasePresets[selectedDisease].geneTarget}")
candidate = target.design_de_novo(
    affinity_target_nM=${affinityVal},
    thermal_stability_C=${thermalStability},
    zero_off_target=True
)

# Execute full explicit-solvent MD simulation
results = candidate.run_molecular_dynamics(steps=50_000_000)
print(f"pLDDT Score: {results.plddt_score}% | Binding: {results.affinity_nM} nM")`;

  const jsonSnippet = `{
  "platform": "Aetheris-Bio-v3",
  "disease_category": "${selectedDisease}",
  "gene_target": "${diseasePresets[selectedDisease].geneTarget}",
  "affinity_target_nM": ${affinityVal},
  "thermal_stability_C": ${thermalStability},
  "pLDDT_confidence": ${diseasePresets[selectedDisease].pLDDT},
  "wet_lab_validation_status": "QUEUED_FOR_ROBOTIC_SYNTHESIS"
}`;

  return (
    <section id="technology" className="py-24 relative bg-slate-950 border-t border-bio-border/30 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-bio-cyan/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-bio-cyan/10 border border-bio-cyan/30 text-xs font-mono text-bio-cyan mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>AI MOLECULAR ENGINE</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Generative Target Folding &amp; <br />
            <span className="text-gradient-cyan">In Silico Binding Workbench</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Test the live computational parameters below to simulate how our neural transformer predicts binding affinities and optimizes thermal stability in real time.
          </p>
        </div>

        {/* Workbench Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Panel: Simulator Controls */}
          <div className="lg:col-span-6 glass-panel-glow rounded-3xl p-6 sm:p-8 border border-bio-cyan/30 flex flex-col justify-between space-y-6">
            
            {/* Disease Selector */}
            <div>
              <label className="block text-xs font-mono text-bio-cyan mb-2 uppercase tracking-wider">
                1. Select Therapeutic Target Domain
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Oncology', 'Neurodegeneration', 'Rare Mutations'] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDisease(d)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      selectedDisease === d
                        ? 'bg-bio-cyan/20 border-bio-cyan text-white shadow-md'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Sliders */}
            <div className="space-y-5 bg-bio-dark/60 p-4 rounded-2xl border border-white/5">
              <div>
                <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                  <span className="text-slate-300">Target Binding Affinity (nM)</span>
                  <span className="text-bio-cyan font-bold">{affinityVal} nM</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="1.5"
                  step="0.05"
                  value={affinityVal}
                  onChange={(e) => setAffinityVal(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-bio-cyan"
                />
              </div>

              <div>
                <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                  <span className="text-slate-300">Thermal Melting Temp (Tm °C)</span>
                  <span className="text-bio-emerald font-bold">{thermalStability} °C</span>
                </div>
                <input
                  type="range"
                  min="65.0"
                  max="95.0"
                  step="0.5"
                  value={thermalStability}
                  onChange={(e) => setThermalStability(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-bio-emerald"
                />
              </div>
            </div>

            {/* DNA Base Alignment Display */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="flex items-center space-x-1">
                  <Dna className="w-3.5 h-3.5 text-bio-cyan" />
                  <span>Target Sequence:</span>
                </span>
                <span className="text-bio-emerald font-bold">pLDDT: {diseasePresets[selectedDisease].pLDDT}%</span>
              </div>
              <div className="bg-bio-dark p-2.5 rounded-xl border border-bio-cyan/20 overflow-x-auto text-bio-cyan tracking-widest font-bold">
                {diseasePresets[selectedDisease].sequence}
              </div>
            </div>

            {/* Run Action Button */}
            <button
              onClick={handleRunSimulation}
              disabled={isSimulating}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-bio-cyan to-bio-emerald text-bio-dark font-bold text-sm flex items-center justify-center space-x-2 shadow-lg shadow-bio-cyan/20 hover:scale-[1.01] transition-transform active:scale-95 disabled:opacity-50"
            >
              {isSimulating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Computing Quantum Physics Simulation...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Execute De Novo Folding Prediction</span>
                </>
              )}
            </button>
          </div>

          {/* Right Panel: Developer API & Code Output */}
          <div className="lg:col-span-6 glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between">
            <div>
              {/* Terminal Bar Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs font-mono text-slate-400 ml-2">aetheris-sdk-v3.py</span>
                </div>

                <div className="flex space-x-1">
                  <button
                    onClick={() => setActiveCodeTab('python')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono ${
                      activeCodeTab === 'python' ? 'bg-bio-cyan/20 text-bio-cyan font-bold' : 'text-slate-500'
                    }`}
                  >
                    Python SDK
                  </button>
                  <button
                    onClick={() => setActiveCodeTab('json')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono ${
                      activeCodeTab === 'json' ? 'bg-bio-cyan/20 text-bio-cyan font-bold' : 'text-slate-500'
                    }`}
                  >
                    JSON Config
                  </button>
                </div>
              </div>

              {/* Code Display */}
              <pre className="font-mono text-xs leading-relaxed text-slate-300 overflow-x-auto bg-bio-dark/90 p-4 rounded-2xl border border-slate-800/80 h-72">
                <code>{activeCodeTab === 'python' ? pythonSnippet : jsonSnippet}</code>
              </pre>
            </div>

            {/* SDK Status Indicator */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-bio-emerald" />
                <span>API Status: 200 OK (Latency 4ms)</span>
              </div>
              <span className="text-bio-cyan">v3.4.1-prod</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
