import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, RotateCw, Eye, Sliders, Zap } from 'lucide-react';

interface DnaCanvasProps {
  speedMultiplier?: number;
  interactive?: boolean;
}

export const DnaCanvas3D: React.FC<DnaCanvasProps> = ({
  speedMultiplier = 1,
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.015 * speedMultiplier);
  const [particleDensity, setParticleDensity] = useState<'Standard' | 'Dense' | 'Bioluminescent'>('Standard');
  const [viewMode, setViewMode] = useState<'Double Helix' | 'Triple Strand' | 'Quantum Cloud'>('Double Helix');
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const mousePos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle setup
    const particleCount = particleDensity === 'Dense' ? 120 : particleDensity === 'Bioluminescent' ? 180 : 80;
    const particles = Array.from({ length: particleCount }, () => ({
      x: (Math.random() - 0.5) * width,
      y: (Math.random() - 0.5) * height,
      z: (Math.random() - 0.5) * 300,
      size: Math.random() * 2.5 + 1,
      color: Math.random() > 0.5 ? '#06b6d4' : Math.random() > 0.2 ? '#10b981' : '#a855f7',
      pulse: Math.random() * Math.PI * 2,
    }));

    let angle = 0;
    const numBasePairs = viewMode === 'Triple Strand' ? 36 : 28;
    const radius = 90;
    const strandLength = 480;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2 + mousePos.current.x * 20;
      const centerY = height / 2 + mousePos.current.y * 20;

      angle += rotationSpeed;

      // Draw background molecular glow
      const radialGlow = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, 280);
      radialGlow.addColorStop(0, 'rgba(6, 182, 212, 0.15)');
      radialGlow.addColorStop(0.5, 'rgba(16, 185, 129, 0.05)');
      radialGlow.addColorStop(1, 'rgba(5, 8, 17, 0)');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // Render floating bioluminescent particles
      particles.forEach((p) => {
        p.pulse += 0.03;
        const scale = 300 / (300 + p.z);
        const px = centerX + p.x * scale;
        const py = centerY + p.y * scale;

        if (px > 0 && px < width && py > 0 && py < height) {
          ctx.beginPath();
          ctx.arc(px, py, p.size * scale * (1 + Math.sin(p.pulse) * 0.3), 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 12;
          ctx.shadowColor = p.color;
          ctx.globalAlpha = Math.min(1, Math.max(0.2, (300 + p.z) / 600));
          ctx.fill();
        }
      });

      // Render DNA Double Helix structure
      if (viewMode !== 'Quantum Cloud') {
        for (let i = 0; i < numBasePairs; i++) {
          const y = (i / numBasePairs - 0.5) * strandLength;
          const currentAngle = angle + i * 0.28;

          // Strand 1 position
          const x1 = Math.cos(currentAngle) * radius;
          const z1 = Math.sin(currentAngle) * radius;

          // Strand 2 position (180 deg offset)
          const x2 = Math.cos(currentAngle + Math.PI) * radius;
          const z2 = Math.sin(currentAngle + Math.PI) * radius;

          // 3D perspective projection
          const scale1 = 350 / (350 + z1);
          const scale2 = 350 / (350 + z2);

          const projX1 = centerX + x1 * scale1;
          const projY1 = centerY + y * scale1;

          const projX2 = centerX + x2 * scale2;
          const projY2 = centerY + y * scale2;

          // Draw base pair connecting bridge
          ctx.beginPath();
          ctx.moveTo(projX1, projY1);
          ctx.lineTo(projX2, projY2);

          const bridgeGradient = ctx.createLinearGradient(projX1, projY1, projX2, projY2);
          bridgeGradient.addColorStop(0, z1 > 0 ? '#06b6d4' : '#0284c7');
          bridgeGradient.addColorStop(0.5, '#a855f7');
          bridgeGradient.addColorStop(1, z2 > 0 ? '#10b981' : '#059669');

          ctx.strokeStyle = bridgeGradient;
          ctx.lineWidth = Math.max(1, (scale1 + scale2) * 1.4);
          ctx.globalAlpha = Math.min(0.9, (z1 + 150) / 300);
          ctx.shadowBlur = 10;
          ctx.shadowColor = z1 > z2 ? '#06b6d4' : '#10b981';
          ctx.stroke();

          // Draw Base Pair Nucleotides (Nodes)
          // Node 1
          ctx.beginPath();
          ctx.arc(projX1, projY1, Math.max(2, 6.5 * scale1), 0, Math.PI * 2);
          ctx.fillStyle = z1 > 0 ? '#38bdf8' : '#0284c7';
          ctx.fill();

          // Node 2
          ctx.beginPath();
          ctx.arc(projX2, projY2, Math.max(2, 6.5 * scale2), 0, Math.PI * 2);
          ctx.fillStyle = z2 > 0 ? '#34d399' : '#059669';
          ctx.fill();

          // If Triple Strand mode, render third synthetic strand
          if (viewMode === 'Triple Strand') {
            const x3 = Math.cos(currentAngle + Math.PI * 0.5) * (radius * 0.7);
            const z3 = Math.sin(currentAngle + Math.PI * 0.5) * (radius * 0.7);
            const scale3 = 350 / (350 + z3);
            const projX3 = centerX + x3 * scale3;
            const projY3 = centerY + y * scale3;

            ctx.beginPath();
            ctx.arc(projX3, projY3, Math.max(2, 5 * scale3), 0, Math.PI * 2);
            ctx.fillStyle = '#c084fc';
            ctx.shadowColor = '#a855f7';
            ctx.fill();
          }
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [rotationSpeed, particleDensity, viewMode]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mousePos.current = { x, y };
  };

  return (
    <div
      className="relative w-full h-[450px] lg:h-[550px] rounded-3xl overflow-hidden glass-panel-glow border border-bio-cyan/30 group"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mousePos.current = { x: 0, y: 0 };
      }}
    >
      {/* Background cyber grid */}
      <div className="absolute inset-0 biotech-grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-bio-dark via-transparent to-bio-dark/60 pointer-events-none" />

      {/* HTML5 Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />

      {/* Real-time Status Badge */}
      <div className="absolute top-4 left-4 flex items-center space-x-2 px-3 py-1.5 rounded-full bg-bio-dark/80 backdrop-blur-md border border-bio-cyan/30 text-xs font-mono text-bio-cyan">
        <span className="w-2 h-2 rounded-full bg-bio-emerald animate-ping" />
        <span className="w-2 h-2 rounded-full bg-bio-emerald" />
        <span>SIMULATION: {viewMode.toUpperCase()}</span>
      </div>

      {/* Interactive Controls Overlay */}
      {interactive && (
        <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-bio-dark/85 backdrop-blur-xl border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1.5 text-bio-cyan">
              <Sliders className="w-4 h-4" />
              <span>CONTROLS:</span>
            </div>

            {/* Speed Toggle */}
            <button
              onClick={() => setRotationSpeed(prev => (prev >= 0.04 ? 0.005 : prev + 0.01))}
              className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-bio-cyan/20 border border-slate-700 hover:border-bio-cyan/40 transition flex items-center space-x-1"
              title="Toggle Rotation Speed"
            >
              <RotateCw className="w-3 h-3 text-bio-cyan" />
              <span>{(rotationSpeed * 100).toFixed(0)}x Speed</span>
            </button>

            {/* View Mode Selector */}
            <button
              onClick={() => setViewMode(prev => prev === 'Double Helix' ? 'Triple Strand' : prev === 'Triple Strand' ? 'Quantum Cloud' : 'Double Helix')}
              className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-bio-emerald/20 border border-slate-700 hover:border-bio-emerald/40 transition flex items-center space-x-1"
            >
              <Eye className="w-3 h-3 text-bio-emerald" />
              <span>{viewMode}</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setParticleDensity(prev => prev === 'Standard' ? 'Dense' : prev === 'Dense' ? 'Bioluminescent' : 'Standard')}
              className="px-2.5 py-1 rounded-lg bg-bio-cyan/10 hover:bg-bio-cyan/20 text-bio-cyan border border-bio-cyan/30 transition flex items-center space-x-1"
            >
              <Sparkles className="w-3 h-3" />
              <span>{particleDensity} Mode</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
