import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Bot,
  UserCheck,
  Server,
  Layout,
  Monitor,
  Database,
  Figma,
  Palette,
  Image,
  Video,
  Share2,
  Search,
  KeyRound,
  Briefcase,
  ShoppingBag,
  Gauge,
  Layers,
  Sparkles,
  Globe,
  Wrench,
  Zap
} from 'lucide-react';
import { SKILLS_LIST } from '../data/portfolioData';
import { SkillItem } from '../types';
import { TiltCard } from './TiltCard';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Full Stack', 'AI & IT', 'Design & Media', 'Business & Services'];

  const filteredSkills = SKILLS_LIST.filter((skill) => {
    if (selectedCategory === 'All') return true;
    return skill.category === selectedCategory;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'Bot': return Bot;
      case 'UserCheck': return UserCheck;
      case 'Server': return Server;
      case 'Layout': return Layout;
      case 'Monitor': return Monitor;
      case 'Database': return Database;
      case 'Figma': return Figma;
      case 'Palette': return Palette;
      case 'Image': return Image;
      case 'Video': return Video;
      case 'Share2': return Share2;
      case 'Search': return Search;
      case 'KeyRound': return KeyRound;
      case 'Briefcase': return Briefcase;
      case 'ShoppingBag': return ShoppingBag;
      case 'Gauge': return Gauge;
      case 'Layers': return Layers;
      case 'Sparkles': return Sparkles;
      case 'Globe': return Globe;
      case 'Wrench': return Wrench;
      default: return Sparkles;
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-500/30 text-red-400 text-xs font-mono tracking-wider shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <Zap className="w-3.5 h-3.5 text-red-400 animate-pulse" />
            <span>Comprehensive Skillset</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Technical & Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600 text-glow-red">Skills</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Specialized core competencies engineered to take full-stack products, AI automations, and IT operations from concept to international market leader.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-red-600 via-red-700 to-red-800 text-white shadow-[0_0_20px_rgba(239,68,68,0.45)] border border-red-400/50'
                    : 'bg-zinc-950/80 text-zinc-400 hover:text-white border border-red-900/20 hover:border-red-900/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Glass Cards Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <AnimatePresence>
            {filteredSkills.map((skill, index) => {
              const IconComponent = getIcon(skill.iconName);
              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
                >
                  <TiltCard className="group glass-panel glass-panel-hover p-5 rounded-2xl border border-red-900/30 hover:border-red-500/70 flex flex-col justify-between space-y-4 cursor-pointer relative overflow-hidden h-full">
                    {/* Glowing Background Accent */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/10 rounded-full blur-2xl group-hover:bg-red-600/25 transition-all" />

                    {/* Top Row: Icon & Badge */}
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-red-950 to-zinc-950 border border-red-500/40 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.25)] group-hover:scale-110 transition-transform">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-red-950/90 text-red-300 border border-red-800">
                        {skill.experience}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-base font-extrabold text-white group-hover:text-red-400 transition-colors">
                        {skill.name}
                      </h3>
                      <p className="text-zinc-400 text-xs mt-1 leading-relaxed line-clamp-2">
                        {skill.description}
                      </p>
                    </div>

                    {/* Proficiency Meter */}
                    <div className="space-y-1.5 pt-2 border-t border-zinc-900">
                      <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
                        <span>Proficiency</span>
                        <span className="text-red-400 font-bold">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden p-0.5 border border-red-900/20">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-red-400 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.8)]"
                        />
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

