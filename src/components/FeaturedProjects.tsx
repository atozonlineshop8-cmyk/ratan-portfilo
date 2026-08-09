import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  Code2,
  Sparkles,
  Search,
  ArrowUpRight,
  Layers
} from 'lucide-react';
import { Project } from '../types';
import { WebsiteMockupPreview } from './WebsiteMockupPreview';
import { TiltCard } from './TiltCard';

interface FeaturedProjectsProps {
  projects: Project[];
  onOpenLiveDemo: (project: Project) => void;
  onOpenSourceCode: (project: Project) => void;
  onOpenEditModal?: () => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({
  projects,
  onOpenLiveDemo,
  onOpenSourceCode,
  onOpenEditModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Applications' },
    { id: 'ai', label: 'AI Suite' },
    { id: 'ecommerce', label: 'eCommerce' },
    { id: 'admin', label: 'Admin & Dashboards' },
    { id: 'landing', label: 'Landing Pages' }
  ];

  // Deduplicate projects list to avoid duplicate project cards
  const uniqueProjects = projects.filter((project, index, self) =>
    index === self.findIndex((p) => (p.title ? p.title.toLowerCase().replace(/[^a-z0-9]/g, '') : p.id) === (project.title ? project.title.toLowerCase().replace(/[^a-z0-9]/g, '') : project.id))
  );

  const filteredProjects = uniqueProjects.filter((project) => {
    const matchesCategory =
      selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-red-950/80 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/30 text-red-400 text-xs font-mono tracking-wider mb-3 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-red-400 animate-spin" style={{ animationDuration: '8s' }} />
              <span>World-Class Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600 text-glow-red">Projects</span>
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl font-normal">
              High-performance web applications, intelligent AI tools, eCommerce engines, and enterprise software built for international clients.
            </p>
          </div>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-red-600 via-red-700 to-red-800 text-white shadow-[0_0_20px_rgba(239,68,68,0.45)] border border-red-400/50'
                    : 'bg-zinc-950/80 text-zinc-400 hover:text-white border border-red-900/20 hover:border-red-900/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-950 border border-red-900/30 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition-colors shadow-inner"
            />
          </div>
        </div>

        {/* Animated Grid with AnimatePresence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
              >
                <TiltCard className="group glass-panel rounded-2xl overflow-hidden border border-red-900/30 hover:border-red-500/70 transition-all duration-500 flex flex-col hover:shadow-[0_20px_50px_-10px_rgba(239,68,68,0.3)] h-full">
                  {/* Interactive Auto-Scrolling Website Browser Mockup */}
                  <div className="p-3 bg-zinc-950/80 border-b border-zinc-900">
                    <WebsiteMockupPreview project={project} onOpenLiveDemo={onOpenLiveDemo} />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-extrabold text-white group-hover:text-red-400 transition-colors flex items-center justify-between">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {project.title}
                        </a>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-red-400">
                          <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </a>
                      </h3>
                      <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Technology Badges */}
                    <div className="space-y-4 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 4).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-md bg-red-950/60 border border-red-900/40 text-red-300 text-[11px] font-mono"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="px-2 py-1 rounded bg-zinc-900 text-zinc-400 text-[10px] font-mono">
                            +{project.tags.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Live Demo Action Button */}
                      <div className="pt-3 border-t border-zinc-900">
                        <button
                          onClick={() => onOpenLiveDemo(project)}
                          className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-red-900 hover:from-red-500 hover:to-red-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(239,68,68,0.35)] hover:shadow-[0_0_30px_rgba(239,68,68,0.5)] transition-all cursor-pointer"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>View Live Website</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-zinc-950/60 rounded-2xl border border-red-900/30">
            <Layers className="w-12 h-12 text-red-500/40 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No projects found</h3>
            <p className="text-xs text-zinc-400 mt-1">Try resetting search filters or adding a custom project.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer hover:bg-red-500 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

