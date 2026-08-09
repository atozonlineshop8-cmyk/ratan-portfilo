import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Monitor, Smartphone, Shield, CheckCircle, RefreshCw } from 'lucide-react';
import { Project } from '../types';

interface LiveProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const LiveProjectModal: React.FC<LiveProjectModalProps> = ({ project, onClose }) => {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [tab, setTab] = useState<'iframe' | 'overview'>('iframe');
  const [loading, setLoading] = useState(false);
  const [iframeError, setIframeError] = useState(false);

  if (!project) return null;

  const refreshPreview = () => {
    setLoading(true);
    setIframeError(false);
    setTimeout(() => setLoading(false), 600);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-5xl h-[88vh] bg-zinc-950 rounded-2xl border border-red-500/40 shadow-[0_0_50px_rgba(239,68,68,0.3)] flex flex-col overflow-hidden"
        >
          {/* Top Browser Header Bar */}
          <div className="bg-zinc-900/90 border-b border-red-900/40 px-4 py-3 flex items-center justify-between gap-4">
            {/* Window Controls */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs text-zinc-400 font-mono hidden sm:inline-block">
                Demo Preview Simulator
              </span>
            </div>

            {/* Address Bar */}
            <div className="flex-1 max-w-xl mx-auto bg-zinc-950 border border-red-900/40 rounded-full px-4 py-1.5 flex items-center gap-2 text-xs font-mono text-zinc-300">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-zinc-500">https://</span>
              <span className="text-red-300 font-bold truncate">
                {project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '') : `${project.id}.ratan.dev`}
              </span>
              <button onClick={refreshPreview} className="ml-auto text-zinc-500 hover:text-white" title="Refresh">
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {/* Mode Tabs & Viewport Switcher & Close */}
            <div className="flex items-center gap-2">
              <div className="bg-zinc-950 rounded-lg p-1 border border-zinc-800 flex items-center gap-1 text-xs font-mono">
                <button
                  onClick={() => setTab('iframe')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    tab === 'iframe' ? 'bg-red-600 text-white font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Live Website
                </button>
                <button
                  onClick={() => setTab('overview')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    tab === 'overview' ? 'bg-red-600 text-white font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Overview
                </button>
              </div>

              <div className="bg-zinc-950 rounded-lg p-1 border border-zinc-800 flex items-center gap-1">
                <button
                  onClick={() => setViewMode('desktop')}
                  className={`p-1.5 rounded text-xs ${
                    viewMode === 'desktop' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Desktop View"
                >
                  <Monitor className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('mobile')}
                  className={`p-1.5 rounded text-xs ${
                    viewMode === 'mobile' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Mobile View"
                >
                  <Smartphone className="w-4 h-4" />
                </button>
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1"
              >
                <span>Open URL</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white hover:bg-red-900/50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Simulator Viewport Content */}
          <div className="flex-1 bg-zinc-950 overflow-y-auto p-3 sm:p-6 flex justify-center items-start">
            <div
              className={`transition-all duration-300 w-full ${
                viewMode === 'mobile' ? 'max-w-sm rounded-3xl border-8 border-zinc-800 shadow-2xl my-4 overflow-hidden' : 'max-w-full'
              }`}
            >
              {tab === 'iframe' && project.liveUrl ? (
                <div className="relative w-full h-[68vh] rounded-xl overflow-hidden border border-zinc-800 bg-white">
                  {loading && (
                    <div className="absolute inset-0 bg-zinc-950 z-20 flex items-center justify-center text-white">
                      <div className="flex flex-col items-center gap-2">
                        <RefreshCw className="w-8 h-8 text-red-500 animate-spin" />
                        <span className="text-xs font-mono text-zinc-400">Loading {project.liveUrl}...</span>
                      </div>
                    </div>
                  )}
                  <iframe
                    src={project.liveUrl}
                    title={project.title}
                    className="w-full h-full border-0"
                    onError={() => setIframeError(true)}
                  />
                  {iframeError && (
                    <div className="absolute inset-0 bg-zinc-950/95 p-6 text-center flex flex-col items-center justify-center text-white gap-3 z-10">
                      <ExternalLink className="w-10 h-10 text-red-500" />
                      <h3 className="text-lg font-bold">Security Restrictions Notice</h3>
                      <p className="text-xs text-zinc-400 max-w-md">
                        This site ({project.liveUrl}) prevents embedding directly inside security sandbox frames.
                      </p>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2"
                      >
                        <span>Open Site Directly in New Tab</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Mockup Card Banner */}
              <div className="relative rounded-xl overflow-hidden border border-red-900/30 bg-zinc-900 mb-6">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-80 object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold tracking-widest uppercase mb-2 inline-block shadow-md">
                    Live Demo Preview
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">{project.title}</h2>
                  <p className="text-zinc-300 text-sm mt-1 max-w-2xl">{project.description}</p>
                </div>
              </div>

              {/* Project Deep Dive Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-zinc-900/80 p-5 rounded-xl border border-red-900/30 space-y-3">
                  <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider font-mono">
                    Key Features Implemented
                  </h3>
                  <ul className="space-y-2">
                    {project.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                        <CheckCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-zinc-900/80 p-5 rounded-xl border border-red-900/30 space-y-3">
                  <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider font-mono">
                    Technology & Architecture
                  </h3>
                  <p className="text-xs text-zinc-400">{project.architecture}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-red-950/80 text-red-300 border border-red-800 text-xs font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="pt-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-lg bg-gradient-to-r from-red-600 to-red-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90 shadow-lg"
                    >
                      <span>Launch External Demo Site</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  </div>
</AnimatePresence>
  );
};
