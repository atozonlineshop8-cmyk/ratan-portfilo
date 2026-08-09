import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Code2, Copy, Check, Github, ExternalLink, Terminal, FileCode } from 'lucide-react';
import { Project } from '../types';

interface SourceCodeModalProps {
  project: Project | null;
  onClose: () => void;
}

export const SourceCodeModal: React.FC<SourceCodeModalProps> = ({ project, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'code'>('overview');

  if (!project) return null;

  const sampleCodeSnippet = `// ${project.title} - Main Component Entry
// Author: Ratan Majumder (Full Stack Web Developer & AI Specialist)
import React from 'react';
import { motion } from 'framer-motion';

export default function ${project.title.replace(/[^a-zA-Z0-9]/g, '')}App() {
  return (
    <div className="min-h-screen bg-black text-white antialiased">
      {/* ${project.title} Header */}
      <header className="border-b border-red-900/40 p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">${project.title}</h1>
        <div className="flex gap-2">
          ${project.tags.map(t => `<span className="px-2 py-1 bg-red-950 text-red-400 text-xs rounded">${t}</span>`).join('\n          ')}
        </div>
      </header>

      {/* Main Content Viewport */}
      <main className="max-w-7xl mx-auto p-8 space-y-8">
        <section className="bg-zinc-950 border border-red-900/30 p-6 rounded-2xl">
          <p className="text-zinc-300">${project.fullDescription}</p>
        </section>
      </main>
    </div>
  );
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(sampleCodeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl h-[80vh] bg-zinc-950 rounded-2xl border border-red-500/40 shadow-[0_0_50px_rgba(239,68,68,0.3)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-zinc-900 px-6 py-4 border-b border-red-900/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-red-950 border border-red-800">
                <Code2 className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>{project.title}</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                    Source Code
                  </span>
                </h2>
                <p className="text-xs text-zinc-400 font-mono">
                  Repository Architecture & Clean Code Preview
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold flex items-center gap-1.5 border border-zinc-700"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repo</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              </a>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white hover:bg-red-900/50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="bg-zinc-950 px-6 pt-3 border-b border-zinc-900 flex items-center justify-between">
            <div className="flex gap-4 text-xs font-mono uppercase tracking-wider">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-2 border-b-2 font-bold transition-all ${
                  activeTab === 'overview'
                    ? 'border-red-500 text-red-400'
                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Architecture & Features
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`pb-2 border-b-2 font-bold transition-all ${
                  activeTab === 'code'
                    ? 'border-red-500 text-red-400'
                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Sample Code Structure
              </button>
            </div>

            {activeTab === 'code' && (
              <button
                onClick={copyCode}
                className="mb-2 px-3 py-1 rounded bg-red-950 hover:bg-red-900 text-red-300 border border-red-800 text-xs font-mono flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Snippet' : 'Copy Code'}</span>
              </button>
            )}
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 bg-zinc-950 font-mono text-xs">
            {activeTab === 'overview' ? (
              <div className="space-y-6">
                <div className="bg-zinc-900/80 p-5 rounded-xl border border-red-900/30">
                  <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-red-400" />
                    <span>Project Description</span>
                  </h3>
                  <p className="text-zinc-300 text-xs leading-relaxed font-sans">{project.fullDescription}</p>
                </div>

                <div className="bg-zinc-900/80 p-5 rounded-xl border border-red-900/30">
                  <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-red-400" />
                    <span>Tech Stack Badges</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded bg-red-950 text-red-300 border border-red-800 text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-zinc-900/80 p-5 rounded-xl border border-red-900/30">
                  <h3 className="text-sm font-bold text-white mb-2">Build & Deployment Commands</h3>
                  <pre className="bg-zinc-950 p-4 rounded-lg text-emerald-400 text-xs overflow-x-auto border border-zinc-800">
                    <code>{`# Clone repository
git clone ${project.githubUrl}
cd ${project.id}-project

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build`}</code>
                  </pre>
                </div>
              </div>
            ) : (
              <pre className="bg-zinc-900/90 p-5 rounded-xl text-zinc-300 text-xs overflow-x-auto border border-red-900/30 leading-relaxed">
                <code>{sampleCodeSnippet}</code>
              </pre>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
