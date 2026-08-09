import React, { useEffect, useState } from 'react';

export const AuroraBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Filmic Noise Texture */}
      <div className="absolute inset-0 bg-noise opacity-30 z-10" />

      {/* Aurora Ambient Blurred Blobs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-red-900/20 rounded-full blur-[140px] animate-pulse-glow" />
      <div className="absolute top-1/3 -right-40 w-[700px] h-[700px] bg-rose-950/20 rounded-full blur-[160px] animate-float" />
      <div className="absolute -bottom-40 left-1/4 w-[800px] h-[800px] bg-red-950/25 rounded-full blur-[180px] animate-pulse-glow" />

      {/* Cyber Grid Lines */}
      <div className="absolute inset-0 bg-cyber-grid opacity-60" />

      {/* Dynamic Mouse Spotlight Glow */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none transition-transform duration-200 ease-out z-0"
        style={{
          background: 'radial-gradient(circle, rgba(239, 68, 68, 0.08) 0%, rgba(153, 27, 27, 0.03) 45%, transparent 70%)',
          transform: `translate(${mousePos.x - 300}px, ${mousePos.y - 300}px)`,
        }}
      />
    </div>
  );
};
