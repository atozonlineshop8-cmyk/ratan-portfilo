import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  Code2,
  Bot,
  UserCheck,
  Server,
  Terminal,
  ShieldCheck,
  Award,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  MessageSquare,
  Cpu,
  Globe,
  Layers,
  Database
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { CountUpNumber } from './CountUpNumber';

interface HeroProps {
  onHireMeClick: () => void;
  onViewProjectsClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onHireMeClick, onViewProjectsClick }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);

  // Photo sources prioritized from public folder
  const photoSources = [
    '/profile.png',
    '/images/profile.png',
    '/images/profile.jpg',
    '/my_photo.png',
    PERSONAL_INFO.heroImage
  ];

  const roles = [
    { title: 'Full Stack Web Developer', icon: Code2, color: 'text-red-500' },
    { title: 'AI Developer & Automation Specialist', icon: Bot, color: 'text-red-400' },
    { title: 'Virtual Assistant & Operations', icon: UserCheck, color: 'text-rose-400' },
    { title: 'IT Expert & Cloud Infrastructure', icon: Server, color: 'text-red-500' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = roles[roleIndex].icon;

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background Cyber Mesh */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />

      {/* Floating 3D Tech Icons Background Elements */}
      <div className="absolute top-24 left-8 p-3 rounded-2xl bg-zinc-950/80 border border-red-500/20 text-red-500/70 backdrop-blur-md animate-float hidden lg:block z-0 shadow-lg" style={{ animationDelay: '0s' }}>
        <Cpu className="w-6 h-6" />
      </div>
      <div className="absolute top-1/2 left-4 p-3 rounded-2xl bg-zinc-950/80 border border-red-500/20 text-rose-500/70 backdrop-blur-md animate-float hidden lg:block z-0 shadow-lg" style={{ animationDelay: '2s' }}>
        <Globe className="w-6 h-6" />
      </div>
      <div className="absolute bottom-24 left-1/4 p-3 rounded-2xl bg-zinc-950/80 border border-red-500/20 text-red-400/70 backdrop-blur-md animate-float hidden lg:block z-0 shadow-lg" style={{ animationDelay: '4s' }}>
        <Database className="w-6 h-6" />
      </div>
      <div className="absolute top-32 right-12 p-3 rounded-2xl bg-zinc-950/80 border border-red-500/20 text-red-500/70 backdrop-blur-md animate-float hidden lg:block z-0 shadow-lg" style={{ animationDelay: '1s' }}>
        <Layers className="w-6 h-6" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Intro */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Top Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/70 border border-red-500/40 text-red-300 text-xs font-mono tracking-wider backdrop-blur-md shadow-[0_0_20px_rgba(239,68,68,0.2)]">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <Terminal className="w-3.5 h-3.5 text-red-400" />
              <span>Full Stack & AI Engineer</span>
            </div>

            {/* Name Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
                Ratan <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600 text-glow-red">Majumder</span>
              </h1>

              {/* Dynamic Animated Role Switcher */}
              <div className="h-14 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={roles[roleIndex].title}
                    initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
                    transition={{ duration: 0.4 }}
                    className="flex items-center gap-3 text-xl sm:text-2xl lg:text-3xl font-extrabold text-red-400"
                  >
                    <div className="p-2 rounded-xl bg-red-950/80 border border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.35)] shrink-0">
                      <CurrentIcon className="w-6 h-6 text-red-400" />
                    </div>
                    <span className="text-white border-b-2 border-red-500 pb-0.5 truncate">
                      {roles[roleIndex].title}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Role Checklist Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
              {roles.map((r, idx) => (
                <div
                  key={r.title}
                  className={`p-2 rounded-lg border text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
                    idx === roleIndex
                      ? 'bg-red-950/80 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                      : 'bg-zinc-950/60 border-zinc-800/80 text-zinc-400'
                  }`}
                >
                  <ShieldCheck className={`w-3.5 h-3.5 ${idx === roleIndex ? 'text-red-400' : 'text-zinc-600'}`} />
                  <span className="truncate">{r.title.split('&')[0]}</span>
                </div>
              ))}
            </div>

            {/* Professional Intro */}
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              {PERSONAL_INFO.shortIntro} Specialized in building enterprise web apps, integrating Gemini AI agents, managing virtual technical operations, and engineering high-impact digital experiences for international clients.
            </p>

            {/* Magnetic Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <MagneticButton onClick={onHireMeClick}>
                <div className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-red-900 text-white font-extrabold text-sm uppercase tracking-wider shadow-[0_0_35px_rgba(239,68,68,0.55)] border border-red-400/50 flex items-center gap-3 cursor-pointer overflow-hidden transition-transform duration-300">
                  <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <Sparkles className="w-5 h-5 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Hire Me Now</span>
                  <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                </div>
              </MagneticButton>

              <MagneticButton onClick={onViewProjectsClick}>
                <div className="px-8 py-4 rounded-xl bg-zinc-950/90 hover:bg-zinc-900 text-zinc-200 hover:text-white font-bold text-sm uppercase tracking-wider border border-red-900/50 hover:border-red-500/80 shadow-[0_0_20px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all flex items-center gap-2 cursor-pointer">
                  <span>View Projects</span>
                  <ExternalLink className="w-4 h-4 text-red-400" />
                </div>
              </MagneticButton>
            </div>

            {/* Experience & Trust Counters with Animated CountUp */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-red-950/80">
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-black text-white flex items-center gap-1">
                  <CountUpNumber end={3} suffix="+" />
                  <span className="text-red-500 text-lg font-mono">Yrs</span>
                </div>
                <div className="text-xs text-zinc-400 font-mono">Experience</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-black text-white flex items-center gap-1">
                  <CountUpNumber end={28} suffix="+" />
                </div>
                <div className="text-xs text-zinc-400 font-mono">Projects Done</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-black text-white flex items-center gap-1">
                  <CountUpNumber end={99.8} decimals={1} suffix="%" />
                </div>
                <div className="text-xs text-zinc-400 font-mono">Satisfaction</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Photo with Rotating Gradient Border Halo & Glowing Red Aura */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col items-center relative"
          >
            {/* Soft Floating Animation Container */}
            <div className="relative w-full max-w-md">
              
              {/* Pulsing Glowing Red Aura Behind Image */}
              <div className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-red-600/60 via-rose-700/40 to-red-900/30 blur-3xl opacity-80 animate-pulse-glow" />

              {/* Rotating Animated Gradient Halo Ring */}
              <div className="relative rounded-3xl p-[3px] overflow-hidden shadow-[0_0_50px_rgba(239,68,68,0.5)]">
                <div className="absolute inset-[-100%] animate-rotate-border bg-[conic-gradient(from_0deg,#ef4444,#dc2626,#f43f5e,#ef4444)] opacity-80" />
                
                {/* Main Image Container - Professional Executive Studio Spotlight */}
                <div className="relative rounded-[22px] overflow-hidden bg-zinc-950 border border-red-900/40 z-10 p-1.5 shadow-2xl">
                  <div className="relative rounded-[18px] overflow-hidden bg-gradient-to-b from-zinc-900 via-zinc-950 to-black flex items-center justify-center aspect-[4/5] sm:aspect-[3/4]">
                    
                    {/* Radial Backlight Ambient Spot */}
                    <div className="absolute w-64 h-64 rounded-full bg-red-600/25 blur-3xl top-8 left-1/2 -translate-x-1/2 pointer-events-none" />

                    <img
                      src={photoSources[photoIndex] || '/images/profile.jpg'}
                      alt="Ratan Majumder - Full Stack Web Developer & AI Expert"
                      loading="eager"
                      onError={() => {
                        if (photoIndex < photoSources.length - 1) {
                          setPhotoIndex((prev) => prev + 1);
                        }
                      }}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-10 relative"
                    />
                    
                    {/* Smooth Bottom Gradient Fade */}
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent pointer-events-none z-10" />
                  </div>

                  {/* Floating Info Badge Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/90 backdrop-blur-xl p-3.5 rounded-xl border border-red-500/40 shadow-[0_10px_30px_rgba(0,0,0,0.9)] flex items-center justify-between z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-red-950 border border-red-500/50 flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5 text-red-400" />
                      </div>
                      <div>
                        <div className="text-[11px] text-zinc-400 font-mono uppercase">Verified Expert</div>
                        <div className="text-xs sm:text-sm font-bold text-white">Full Stack & AI Developer</div>
                      </div>
                    </div>
                    <div className="px-2.5 py-1 rounded bg-red-950 text-red-400 text-[10px] font-mono border border-red-800 shrink-0">
                      5-Star Freelancer
                    </div>
                  </div>

                  {/* Top Status Tag */}
                  <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-red-500/40 text-[11px] font-mono text-red-300 flex items-center gap-2 shadow-lg z-10">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Available Globally</span>
                  </div>
                </div>
              </div>

              {/* Direct Contact Links Underneath the Photo (Email, WhatsApp, TG, Discord) */}
              <div className="mt-4 w-full bg-zinc-950/90 backdrop-blur-xl p-4 rounded-2xl border border-red-500/40 shadow-[0_10px_25px_rgba(239,68,68,0.2)] space-y-3 relative z-10">
                <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-red-400 font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    Quick Contact Channels
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">Instant Reach</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {/* Email */}
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-zinc-900/90 hover:bg-red-950/80 border border-red-900/40 hover:border-red-500/70 flex items-center gap-2.5 group transition-all"
                  >
                    <div className="p-1.5 rounded-lg bg-red-950 text-red-400 border border-red-800/60 group-hover:scale-110 transition-transform shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[10px] text-zinc-400 font-mono">Mail</div>
                      <div className="text-xs font-bold text-white group-hover:text-red-400 truncate">Email Me</div>
                    </div>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${PERSONAL_INFO.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-zinc-900/90 hover:bg-emerald-950/80 border border-emerald-900/40 hover:border-emerald-500/70 flex items-center gap-2.5 group transition-all"
                  >
                    <div className="p-1.5 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800/60 group-hover:scale-110 transition-transform shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[10px] text-zinc-400 font-mono">WhatsApp</div>
                      <div className="text-xs font-bold text-white group-hover:text-emerald-400 truncate">WhatsApp</div>
                    </div>
                  </a>

                  {/* Telegram */}
                  <a
                    href={`https://t.me/${PERSONAL_INFO.telegram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-zinc-900/90 hover:bg-sky-950/80 border border-sky-900/40 hover:border-sky-500/70 flex items-center gap-2.5 group transition-all"
                  >
                    <div className="p-1.5 rounded-lg bg-sky-950 text-sky-400 border border-sky-800/60 group-hover:scale-110 transition-transform shrink-0">
                      <Send className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[10px] text-zinc-400 font-mono">Telegram</div>
                      <div className="text-xs font-bold text-white group-hover:text-sky-400 truncate">Telegram (TG)</div>
                    </div>
                  </a>

                  {/* Discord */}
                  <a
                    href={PERSONAL_INFO.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-zinc-900/90 hover:bg-indigo-950/80 border border-indigo-900/40 hover:border-indigo-500/70 flex items-center gap-2.5 group transition-all"
                  >
                    <div className="p-1.5 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-800/60 group-hover:scale-110 transition-transform shrink-0">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[10px] text-zinc-400 font-mono">Discord</div>
                      <div className="text-xs font-bold text-white group-hover:text-indigo-400 truncate">Discord</div>
                    </div>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

