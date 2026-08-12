# Aetheris Bio — Next-Gen Generative Biotechnology Landing Page

A premium, animation-driven biotechnology landing page designed for **Aetheris Bio** (a fictional biotherapeutics platform pioneering AI-accelerated gene synthesis and novel protein design). Built with React, TypeScript, Vite, Tailwind CSS, Three.js, Framer Motion, and Lucide Icons.

---

## 🌟 Live Demo & Preview

- **Dev Server**: Run `npm run dev` (starts on `http://localhost:3000`)
- **Production Build**: Run `npm run build` (outputs optimized bundle to `dist/`)

---

## 🧬 Key Features & Page Sections

1. **Hero Section (`Hero.tsx`)**
   - Headline: *"Architecting Life with Generative Biology"*
   - **Interactive 3D DNA Canvas (`DnaCanvas3D.tsx`)**: Real-time rotating DNA double helix & bioluminescent particle cloud built on HTML5 Canvas / WebGL.
   - User Controls: Adjust rotation speed, particle density, and strand viewing mode (Double Helix, Triple Strand, Quantum Cloud).
   - Floating live metrics: Target Binding (0.42 nM), 45B Transformer Engine.

2. **Paradigm Shift & Innovation (`AboutInnovation.tsx`)**
   - **Interactive Benchmark Matrix**: Side-by-side comparison of Legacy Biotech vs. Aetheris AI-Driven Platform across discovery speed, screening volume, binding precision, off-target rate, and clinical success prediction.
   - **Breakthrough Timeline**: Interactive milestones (2023–2026) showcasing de novo protein folding, zero off-target CRISPR, automated wet-labs, and Phase II clinical progression.

3. **AI Molecular Folding Engine (`TechResearch.tsx`)**
   - **Live In Silico Workbench**: Interactive sliders to adjust target binding affinity (nM) and thermal melting temperature (Tm °C).
   - Disease domain toggles: Oncology (KRAS-G12D), Neurodegeneration (SOD1), Rare Mutations (DMD Exon-51).
   - Developer API Code Viewer: Interactive tab switcher between Python SDK (`aetheris_bio`) and JSON configuration payload.

4. **Capabilities & Technical Specs (`ServicesCapabilities.tsx`)**
   - Interactive 4-card grid: Generative Protein Engineering, Targeted Gene & Cell Therapy, High-Throughput Bio-Computing, and Robotic Wet-Lab Automation.
   - **Technical Spec Modal**: Click any capability card to view deep-dive architecture specs, screening throughput rates, and pilot request options.

5. **Interactive Molecular Lab Sandbox (`MoleculeSandbox.tsx`)**
   - **Flagship Interactive Codon Editor**: Select target presets (AETH-901 Neo-Antibody, AetherCas-v3, Polymerase Synthetase, BBB Shuttle).
   - Click individual amino acid sequence codons to simulate point mutations in real time.
   - Dynamic real-time calculation of Binding Affinity (nM), Thermal Stability (%), and Hydrophobic Solubility (%).
   - Export target PDB / FASTA sequence payload configuration.

6. **Statistics & Clinical Pipeline (`StatisticsImpact.tsx`)**
   - High-impact statistics: 120M+ Screened Candidates, 4.2x Trial Acceleration, 99.4% Binding Precision, 48 Patents.
   - **Active Clinical Pipeline**: Visual progress meters for Phase II, Phase I, Preclinical, and Discovery stages.

7. **Final CTA & Newsletter (`FinalCTA.tsx` & `DemoModal.tsx`)**
   - Interactive newsletter subscription with instant feedback & confetti animations.
   - **Schedule Demo Modal**: Multi-step interactive scheduling form with target selection, contact validation, and instant confirmation screen.

8. **Micro-Interactions & UX Polish (`CursorFollower.tsx`)**
   - Ambient bioluminescent glowing particle cursor follower with user toggle pill.
   - Glassmorphism design system, sci-fi cyber grid backgrounds, and custom glowing scrollbars.

---

## 🎨 Design & Animation Rationale

### Visual Identity & Aesthetics
- **Theme**: Dark bioluminescent sci-fi medical aesthetic (Midnight `#050811`, Bioluminescent Cyan `#06b6d4`, Emerald `#10b981`, Deep Purple `#a855f7`).
- **Typography**: Clean, high-legibility sans-serif pairing (`Plus Jakarta Sans` for body UI, `Outfit` for display headlines, `JetBrains Mono` for scientific code & sequence alignment).
- **Glassmorphism**: Backdrop blur utilities, glowing borders, and subtle radial gradient lighting create depth without clutter.

### Animation Approach
- **Scroll Animations**: Smooth entry reveals and staggered card animations using `framer-motion`.
- **Procedural Graphics**: Smooth 60fps canvas rendering of DNA base-pair strands, hydrogen bond lines, and floating bioluminescent particles.
- **Micro-Interactions**: Hover scale transformations, glowing cursor follower ring, interactive slider reactive values, and celebratory confetti upon form submissions.

---

## 🚀 Setup & Installation Instructions

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Steps

1. **Clone or Extract the Repository**:
   ```bash
   cd "Biotech Website"
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Launch Local Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your web browser.

4. **Build for Production**:
   ```bash
   npm run build
   ```
   The compiled production output will be generated in the `dist/` directory.

---

## 🛠 Project Structure

```
Biotech Website/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── index.html
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types/
    │   └── biotech.ts
    ├── data/
    │   └── biotechData.ts
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── DnaCanvas3D.tsx
        ├── AboutInnovation.tsx
        ├── TechResearch.tsx
        ├── ServicesCapabilities.tsx
        ├── MoleculeSandbox.tsx
        ├── StatisticsImpact.tsx
        ├── FinalCTA.tsx
        ├── Footer.tsx
        ├── DemoModal.tsx
        └── CursorFollower.tsx
```

---

