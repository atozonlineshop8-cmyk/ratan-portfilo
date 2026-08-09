import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Mail,
  Send,
  MessageSquare,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Facebook,
  Gamepad2,
  Copy,
  Check,
  Sparkles
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TiltCard } from './TiltCard';
import { MagneticButton } from './MagneticButton';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Trigger celebratory confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ef4444', '#f43f5e', '#b91c1c', '#ffffff']
    });

    const formattedMessage = `Hello Ratan Majumder! 👋
I am contacting you from your portfolio website.

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📌 Subject: ${formData.subject}
📝 Message: ${formData.message}`;

    const rawPhone = PERSONAL_INFO.whatsapp.replace(/[^0-9]/g, '');
    const encodedText = encodeURIComponent(formattedMessage);
    const waUrl = `https://wa.me/${rawPhone}?text=${encodedText}`;

    setWhatsappLink(waUrl);

    // Auto-open WhatsApp in new tab
    window.open(waUrl, '_blank');

    setSubmitted(true);
  };

  const handleCopyDiscord = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL_INFO.discord);
    setCopiedId('discord');
    setToastMessage('Discord username copied.');
    
    setTimeout(() => {
      setCopiedId(null);
    }, 2500);

    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const directChannels = [
    {
      id: 'email',
      name: 'Email Direct',
      value: PERSONAL_INFO.email,
      icon: Mail,
      href: `mailto:${PERSONAL_INFO.email}`,
      color: 'border-red-500/30 hover:border-red-500 hover:shadow-[0_0_25px_rgba(239,68,68,0.25)] text-red-400 bg-red-950/20',
      badgeColor: 'bg-red-500/10 text-red-400 border-red-500/30',
      badge: 'Email Client',
      type: 'link'
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Direct',
      value: PERSONAL_INFO.whatsapp,
      icon: MessageCircle,
      href: `https://wa.me/${PERSONAL_INFO.whatsapp.replace(/[^0-9]/g, '')}`,
      color: 'border-emerald-500/30 hover:border-emerald-500 hover:shadow-[0_0_25px_rgba(16,185,129,0.25)] text-emerald-400 bg-emerald-950/20',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      badge: 'Instant Chat',
      type: 'link'
    },
    {
      id: 'facebook',
      name: 'Facebook Profile',
      value: 'Ratan Majumder',
      icon: Facebook,
      href: PERSONAL_INFO.facebook,
      color: 'border-blue-500/30 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.25)] text-blue-400 bg-blue-950/20',
      badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      badge: 'Social Profile',
      type: 'link'
    },
    {
      id: 'telegram',
      name: 'Telegram Messenger',
      value: PERSONAL_INFO.telegram,
      icon: Send,
      href: `https://t.me/${PERSONAL_INFO.telegram.replace('@', '')}`,
      color: 'border-sky-500/30 hover:border-sky-500 hover:shadow-[0_0_25px_rgba(14,165,233,0.25)] text-sky-400 bg-sky-950/20',
      badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
      badge: 'Direct DM',
      type: 'link'
    },
    {
      id: 'discord',
      name: 'Discord Community',
      value: PERSONAL_INFO.discord,
      icon: Gamepad2,
      href: '#',
      color: 'border-indigo-500/30 hover:border-indigo-500 hover:shadow-[0_0_25px_rgba(99,102,241,0.25)] text-indigo-400 bg-indigo-950/20',
      badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
      badge: 'Copy Username',
      type: 'copy',
      onClick: handleCopyDiscord
    }
  ];

  return (
    <section id="contact" className="py-24 relative z-10 overflow-hidden">
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 right-6 sm:right-8 z-[9999] flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-zinc-950/95 border border-indigo-500/60 shadow-[0_0_35px_rgba(99,102,241,0.4)] text-white backdrop-blur-xl pointer-events-none"
          >
            <div className="p-1.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/40">
              <Check className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-xs font-mono font-bold tracking-wide text-zinc-100">
              {toastMessage}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-500/30 text-red-400 text-xs font-mono tracking-wider shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <MessageSquare className="w-3.5 h-3.5 text-red-400 animate-bounce" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600 text-glow-red">Extraordinary</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Have a project in mind, need technical assistance, or looking to hire a top-tier Full Stack & AI Developer? Connect directly through your preferred channel below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <TiltCard className="glass-panel p-6 sm:p-8 rounded-2xl border border-red-900/40 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-white">Direct Channels</h3>
                  <p className="text-xs text-zinc-400 mt-1">Instant messaging & social media links</p>
                </div>
                <Sparkles className="w-5 h-5 text-red-500/60" />
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {directChannels.map((channel) => {
                  const Icon = channel.icon;
                  const isCopy = channel.type === 'copy';

                  return (
                    <motion.div
                      key={channel.id}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    >
                      {isCopy ? (
                        <button
                          type="button"
                          onClick={channel.onClick}
                          className={`w-full p-4 rounded-xl bg-zinc-950/90 border flex items-center justify-between gap-3 group transition-all duration-300 cursor-pointer ${channel.color}`}
                        >
                          <div className="flex items-center gap-3.5 text-left">
                            <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 group-hover:border-indigo-500/50 group-hover:scale-110 transition-all">
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-zinc-400 font-mono">{channel.name}</span>
                                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${channel.badgeColor}`}>
                                  {channel.badge}
                                </span>
                              </div>
                              <div className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors mt-0.5">
                                {channel.value}
                              </div>
                            </div>
                          </div>
                          
                          <div className="p-2 rounded-lg bg-zinc-900/80 group-hover:bg-indigo-500/20 text-zinc-500 group-hover:text-indigo-400 transition-colors">
                            {copiedId === channel.id ? (
                              <Check className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </div>
                        </button>
                      ) : (
                        <a
                          href={channel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-full p-4 rounded-xl bg-zinc-950/90 border flex items-center justify-between gap-3 group transition-all duration-300 ${channel.color}`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 group-hover:scale-110 transition-all">
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-zinc-400 font-mono">{channel.name}</span>
                                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${channel.badgeColor}`}>
                                  {channel.badge}
                                </span>
                              </div>
                              <div className="text-sm font-bold text-white group-hover:text-white transition-colors mt-0.5">
                                {channel.value}
                              </div>
                            </div>
                          </div>
                          <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" />
                        </a>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </TiltCard>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <TiltCard className="glass-panel p-8 sm:p-10 rounded-2xl border border-red-500/40 shadow-[0_0_35px_rgba(239,68,68,0.25)]">
              <div className="mb-6">
                <h3 className="text-2xl font-black text-white">Send Ratan a Message</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Fill out the project details below and get a detailed response with cost estimate and timeline.
                </p>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 mx-auto shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                    <CheckCircle2 className="w-8 h-8 animate-bounce" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white">Opening WhatsApp Chat!</h4>
                    <p className="text-xs text-zinc-300 max-w-md mx-auto mt-1">
                      Thank you <span className="text-red-400 font-bold">{formData.name}</span>! WhatsApp is launched with your pre-formatted message. Simply click <span className="text-emerald-400 font-semibold">Send</span> in WhatsApp to deliver your inquiry directly to Ratan Majumder.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-950 border border-emerald-500/30 text-left space-y-2 max-w-lg mx-auto font-mono text-xs text-zinc-300">
                    <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Auto-Typed Message Preview:</div>
                    <p className="text-[11px] text-zinc-300 whitespace-pre-line leading-relaxed bg-zinc-900 p-3 rounded-lg border border-zinc-800">
                      {`Hello Ratan Majumder! 👋
I am contacting you from your portfolio website.

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📌 Subject: ${formData.subject}
📝 Message: ${formData.message}`}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Click Here to Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="w-full sm:w-auto px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-300 uppercase">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Marcus Vance"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-zinc-950/90 border border-red-900/40 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-300 uppercase">Your Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. marcus@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-zinc-950/90 border border-red-900/40 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-red-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-300 uppercase">Subject / Project Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Need a Full Stack eCommerce App or AI Web Suite"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-zinc-950/90 border border-red-900/40 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-300 uppercase">Message & Requirements *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Detail your idea, goals, timeline, or preferred tech stack..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-zinc-950/90 border border-red-900/40 rounded-xl px-4 py-3 text-white text-xs focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>

                  <MagneticButton className="w-full">
                    <button
                      type="submit"
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-red-900 text-white font-extrabold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(239,68,68,0.4)] border border-red-400/50 flex items-center justify-center gap-2 hover:opacity-90 transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message to Ratan</span>
                    </button>
                  </MagneticButton>
                </form>
              )}
            </TiltCard>
          </div>

        </div>
      </div>
    </section>
  );
};
