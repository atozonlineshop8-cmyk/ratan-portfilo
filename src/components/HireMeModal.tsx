import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Sparkles, CheckCircle2, MessageSquare, Mail, Phone, Calendar } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HireMeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const HireMeModal: React.FC<HireMeModalProps> = ({ isOpen, onClose, initialService = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: initialService || 'Web Developer',
    budget: '$50 - $200',
    timeline: '1-2 Weeks',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const [whatsappLink, setWhatsappLink] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedMessage = `Hello Ratan Majumder! 👋
I would like to hire you for a project. Here are my proposal details:

👤 Name: ${formData.name}
📧 Email: ${formData.email}
🛠 Service: ${formData.service}
💰 Budget: ${formData.budget}
📝 Details: ${formData.message}`;

    const rawPhone = PERSONAL_INFO.whatsapp.replace(/[^0-9]/g, '');
    const encodedText = encodeURIComponent(formattedMessage);
    const waUrl = `https://wa.me/${rawPhone}?text=${encodedText}`;

    setWhatsappLink(waUrl);

    // Try to open WhatsApp automatically in new tab
    window.open(waUrl, '_blank');

    setSubmitted(true);
  };

  const services = [
    'Web Developer',
    'Virtual Assistant',
    'Video Edit',
    'Thumbnail Design',
    'Business',
    'Other'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-2xl bg-zinc-950 rounded-2xl border border-red-500/40 shadow-[0_0_50px_rgba(239,68,68,0.3)] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-zinc-900 px-6 py-4 border-b border-red-900/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-red-950 border border-red-800 flex items-center justify-center text-red-400">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Hire Ratan Majumder</h2>
                <p className="text-xs text-zinc-400 font-mono">Fast Consultation & Project Booking</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white hover:bg-red-900/50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6">
            {submitted ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 mx-auto shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                  <CheckCircle2 className="w-8 h-8 animate-bounce" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Proposal Ready for WhatsApp!</h3>
                  <p className="text-xs text-zinc-300 max-w-md mx-auto mt-1">
                    Thank you <span className="text-red-400 font-bold">{formData.name}</span>! WhatsApp has been launched with your auto-typed project details. Simply tap <span className="text-emerald-400 font-semibold">Send</span> in WhatsApp to deliver your proposal directly to Ratan Majumder.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900 border border-emerald-500/30 text-left space-y-2 max-w-lg mx-auto font-mono text-xs text-zinc-300">
                  <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Auto-Formatted Message Preview:</div>
                  <p className="text-[11px] text-zinc-300 whitespace-pre-line leading-relaxed bg-zinc-950 p-2.5 rounded-lg border border-zinc-800">
                    {`Hello Ratan Majumder! 👋
I would like to hire you for a project. Here are my proposal details:

👤 Name: ${formData.name}
📧 Email: ${formData.email}
🛠 Service: ${formData.service}
💰 Budget: ${formData.budget}
📝 Details: ${formData.message}`}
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
                    <span>Open WhatsApp & Send Now</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      onClose();
                    }}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-zinc-300 uppercase">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Marcus Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-zinc-900 border border-red-900/40 rounded-xl px-3.5 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-zinc-300 uppercase">Your Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. marcus@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-zinc-900 border border-red-900/40 rounded-xl px-3.5 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-zinc-300 uppercase">Required Service</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-zinc-900 border border-red-900/40 rounded-xl px-3.5 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                    >
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-zinc-950 text-white">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-mono text-zinc-300 uppercase">Estimated Budget *</label>
                      <span className="text-[10px] font-mono text-red-400">Min $50 / Manual Typing Supported</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      <select
                        value={['$50 - $150', '$150 - $300', '$300 - $600', '$600 - $1,200', '$1,200+'].includes(formData.budget) ? formData.budget : 'custom'}
                        onChange={(e) => {
                          if (e.target.value !== 'custom') {
                            setFormData({ ...formData, budget: e.target.value });
                          }
                        }}
                        className="w-full bg-zinc-900 border border-red-900/40 rounded-xl px-3.5 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                      >
                        <option value="$50 - $150" className="bg-zinc-950">$50 - $150 (Basic / Tasks)</option>
                        <option value="$150 - $300" className="bg-zinc-950">$150 - $300 (Standard Project)</option>
                        <option value="$300 - $600" className="bg-zinc-950">$300 - $600 (Growth / Pro)</option>
                        <option value="$600 - $1,200" className="bg-zinc-950">$600 - $1,200 (Advanced Systems)</option>
                        <option value="$1,200+" className="bg-zinc-950">$1,200+ Enterprise</option>
                        <option value="custom" className="bg-zinc-950">✏️ Custom Amount (Type manually below)</option>
                      </select>

                      <input
                        type="text"
                        required
                        placeholder="Type manual amount (e.g. $50, $85, $250...)"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-zinc-900/90 border border-red-900/50 rounded-xl px-3.5 py-2 text-white text-xs focus:outline-none focus:border-red-500 placeholder-zinc-500 font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-zinc-300 uppercase">Project Brief / Details *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Describe your goals, requirements, features or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-zinc-900 border border-red-900/40 rounded-xl px-3.5 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-zinc-500 font-mono">
                    Direct Response guaranteed within 24 hours.
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-red-900 text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(239,68,68,0.4)] flex items-center gap-2 hover:opacity-90 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Project Proposal</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
