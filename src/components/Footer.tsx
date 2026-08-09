import React from 'react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-zinc-950 border-t border-red-950/80 pt-16 pb-12 overflow-hidden">
      {/* Red Glow Background Effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-red-600/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-zinc-900">
          
          {/* Logo & Tagline */}
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-black flex items-center justify-center border border-red-500/40 shadow-[0_0_12px_rgba(239,68,68,0.4)]">
                <span className="text-white font-black text-xs">RM</span>
              </div>
              <span className="text-xl font-extrabold text-white tracking-wider">
                RATAN <span className="text-red-500">MAJUMDER</span>
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-mono">
              Full Stack Web Developer • AI Developer • Virtual Assistant • IT Expert
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-mono uppercase tracking-wider text-zinc-400">
            <a href="#hero" className="hover:text-red-400 transition-colors">Home</a>
            <a href="#projects" className="hover:text-red-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-red-400 transition-colors">Skills</a>
            <a href="#about" className="hover:text-red-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-red-400 transition-colors">Contact</a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-3.5 rounded-xl bg-zinc-900 hover:bg-red-950 border border-red-900/40 hover:border-red-500/80 text-zinc-300 hover:text-white transition-all shadow-lg group cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform text-red-400" />
          </button>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>© {new Date().getFullYear()} Ratan Majumder. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-1.5 text-zinc-400">
            <span>Designed & Engineered with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
            <span>for Global Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
