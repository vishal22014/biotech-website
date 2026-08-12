import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutInnovation } from './components/AboutInnovation';
import { TechResearch } from './components/TechResearch';
import { ServicesCapabilities } from './components/ServicesCapabilities';
import { MoleculeSandbox } from './components/MoleculeSandbox';
import { StatisticsImpact } from './components/StatisticsImpact';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { CursorFollower } from './components/CursorFollower';

export const App: React.FC = () => {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bio-dark text-slate-100 selection:bg-bio-cyan selection:text-bio-dark relative">
      {/* Ambient Bioluminescent Cursor Follower */}
      <CursorFollower />

      {/* Navigation Header */}
      <Navbar onOpenDemoModal={() => setIsDemoModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section with 3D DNA Canvas */}
        <Hero onOpenDemoModal={() => setIsDemoModalOpen(true)} />

        {/* Paradigm Shift / Innovation Section */}
        <AboutInnovation />

        {/* Technology & AI Molecular Simulator */}
        <TechResearch />

        {/* Platform Capabilities Grid & Specs Modal */}
        <ServicesCapabilities onOpenDemoModal={() => setIsDemoModalOpen(true)} />

        {/* Flagship Interactive Molecular Sandbox / Codon Workbench */}
        <MoleculeSandbox />

        {/* Statistics & Clinical Trial Pipeline */}
        <StatisticsImpact />

        {/* Final CTA & Newsletter */}
        <FinalCTA onOpenDemoModal={() => setIsDemoModalOpen(true)} />
      </main>

      {/* Comprehensive Footer */}
      <Footer />

      {/* Interactive Demo Request Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </div>
  );
};

export default App;
