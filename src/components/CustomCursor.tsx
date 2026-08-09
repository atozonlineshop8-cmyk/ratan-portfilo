import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoverText, setHoverText] = useState<string | null>(null);

  useEffect(() => {
    // Only run on desktop with fine mouse pointer
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest('a, button, input, textarea, [role="button"], .cursor-pointer, .glass-panel');
      if (interactiveEl) {
        setIsHovered(true);
        const hint = interactiveEl.getAttribute('data-cursor-hint');
        setHoverText(hint || null);
      } else {
        setIsHovered(false);
        setHoverText(null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  // Calculate size & offsets mathematically to guarantee perfect alignment
  const ringSize = isMouseDown ? 24 : isHovered ? 52 : 36;
  const ringOffset = ringSize / 2;

  const dotSize = isMouseDown ? 4 : isHovered ? 8 : 6;
  const dotOffset = dotSize / 2;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden md:block select-none">
      {/* 1. Ambient Trailing Red Aura (Fluid Delay) */}
      <motion.div
        className="fixed top-0 left-0 rounded-full bg-red-600/20 blur-xl pointer-events-none"
        animate={{
          x: position.x - 32,
          y: position.y - 32,
          width: 64,
          height: 64,
          scale: isHovered ? 1.4 : 1,
          opacity: isHovered ? 0.8 : 0.4,
        }}
        transition={{
          type: 'spring',
          damping: 35,
          stiffness: 200,
          mass: 0.6,
        }}
      />

      {/* 2. Tactical Outer Follower Ring */}
      <motion.div
        className={`fixed top-0 left-0 rounded-full border pointer-events-none flex items-center justify-center transition-colors duration-200 ${
          isHovered
            ? 'bg-red-500/10 border-red-400 shadow-[0_0_20px_rgba(239,68,68,0.5)]'
            : 'bg-transparent border-red-500/60 shadow-[0_0_12px_rgba(239,68,68,0.25)]'
        }`}
        animate={{
          x: position.x - ringOffset,
          y: position.y - ringOffset,
          width: ringSize,
          height: ringSize,
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 400,
          mass: 0.15,
        }}
      >
        {/* Futuristic Corner Ticks on Hover */}
        {isHovered && (
          <>
            <span className="absolute -top-1 -left-1 w-1.5 h-1.5 border-t-2 border-l-2 border-red-400" />
            <span className="absolute -top-1 -right-1 w-1.5 h-1.5 border-t-2 border-r-2 border-red-400" />
            <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 border-b-2 border-l-2 border-red-400" />
            <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 border-b-2 border-r-2 border-red-400" />
          </>
        )}

        {/* Hover Hint Text if present */}
        {hoverText && (
          <span className="text-[9px] font-mono font-bold text-white uppercase tracking-wider px-1 animate-fade-in">
            {hoverText}
          </span>
        )}
      </motion.div>

      {/* 3. Center High-Precision Core Dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444] pointer-events-none"
        animate={{
          x: position.x - dotOffset,
          y: position.y - dotOffset,
          width: dotSize,
          height: dotSize,
        }}
        transition={{
          type: 'spring',
          damping: 45,
          stiffness: 800,
          mass: 0.05,
        }}
      />
    </div>
  );
};
