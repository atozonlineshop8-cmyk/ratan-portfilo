import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  Star,
  Globe2,
  Terminal,
  User,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { PERSONAL_INFO, TIMELINE_DATA, STATS_DATA } from '../data/portfolioData';
import { TiltCard } from './TiltCard';
import { MagneticButton } from './MagneticButton';

export const AboutSection: React.FC = () => {

  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return Award;
      case 'CheckCircle2': return CheckCircle2;
      case 'Star': return Star;
      case 'Globe2': return Globe2;
      default: return Sparkles;
    }
  };

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-500/30 text-red-400 text-xs font-mono tracking-wider shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <User className="w-3.5 h-3.5 text-red-400 animate-pulse" />
            <span>Developer Profile & Timeline</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600 text-glow-red">Ratan Majumder</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            A passionate engineer dedicated to building high-converting web applications, intelligent AI models, and robust IT ecosystems for international clients.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {STATS_DATA.map((stat, idx) => {
            const IconComponent = getStatIcon(stat.iconName);
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <TiltCard className="glass-panel p-6 rounded-2xl border border-red-900/30 hover:border-red-500/60 text-center space-y-2 relative overflow-hidden group h-full">
                  <div className="w-10 h-10 rounded-xl bg-red-950 border border-red-800 flex items-center justify-center text-red-400 mx-auto mb-2 shadow-[0_0_15px_rgba(239,68,68,0.3)] group-hover:scale-110 transition-transform">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-white tracking-tight font-mono">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-red-400 uppercase tracking-wider">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {stat.subtext}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Philosophy & Bio Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-red-900/40 space-y-6 shadow-[0_0_30px_rgba(239,68,68,0.1)]">
            <h3 className="text-2xl font-extrabold text-white flex items-center gap-3">
              <Terminal className="w-6 h-6 text-red-400" />
              <span>My Philosophy & Approach</span>
            </h3>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {PERSONAL_INFO.bio}
            </p>
            
            <div className="pt-6 border-t border-zinc-900 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono text-zinc-300">
              <div className="flex items-center gap-2 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />
                <span>Clean Code</span>
              </div>
              <div className="flex items-center gap-2 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />
                <span>24/7 Tech Support</span>
              </div>
              <div className="flex items-center gap-2 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />
                <span>Fluent English</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

