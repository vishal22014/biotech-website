import React, { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export const CursorFollower: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [enabled]);

  return (
    <>
      {/* Bioluminescent Cursor Glow Ring */}
      {enabled && (
        <div
          className="fixed pointer-events-none z-40 w-16 h-16 rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out hidden lg:block"
          style={{
            left: `${pos.x}px`,
            top: `${pos.y}px`,
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.25) 0%, rgba(16, 185, 129, 0.08) 50%, transparent 70%)',
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.2)',
          }}
        />
      )}

      {/* Toggle Pill in Bottom Left */}
      <div className="fixed bottom-4 left-4 z-40 hidden lg:block">
        <button
          onClick={() => setEnabled(!enabled)}
          className="px-2.5 py-1.5 rounded-full bg-bio-dark/80 backdrop-blur-md border border-white/10 hover:border-bio-cyan/40 text-[11px] font-mono text-slate-400 hover:text-bio-cyan transition flex items-center space-x-1.5 shadow-lg"
          title="Toggle Ambient Cursor Bioluminescence"
        >
          {enabled ? <Eye className="w-3.5 h-3.5 text-bio-cyan" /> : <EyeOff className="w-3.5 h-3.5 text-slate-500" />}
          <span>{enabled ? 'Glow Cursor ON' : 'Glow Cursor OFF'}</span>
        </button>
      </div>
    </>
  );
};
