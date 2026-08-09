import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ParticleBackground } from './components/ParticleBackground';
import { CustomCursor } from './components/CustomCursor';
import { SmoothScroll } from './components/SmoothScroll';

// Modals
import { LiveProjectModal } from './components/LiveProjectModal';
import { SourceCodeModal } from './components/SourceCodeModal';
import { ProjectEditModal } from './components/ProjectEditModal';
import { HireMeModal } from './components/HireMeModal';

import { INITIAL_PROJECTS } from './data/portfolioData';
import { Project } from './types';

export default function App() {
  // Load customized projects from localStorage if available, or fallback to INITIAL_PROJECTS
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem('ratan_portfolio_projects');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Remove duplicates and gemini-ai-suite if previously saved
          const uniqueSaved: Project[] = [];
          const seenTitles = new Set<string>();
          for (const item of parsed) {
            if (item.id === 'gemini-ai-suite' || item.title?.includes('Gemini AI Agent')) continue;
            const titleKey = item.title ? item.title.toLowerCase().replace(/[^a-z0-9]/g, '') : item.id;
            if (!seenTitles.has(titleKey)) {
              seenTitles.add(titleKey);
              uniqueSaved.push(item);
            }
          }
          // Overwrite localStorage with deduplicated clean list
          localStorage.setItem('ratan_portfolio_projects', JSON.stringify(uniqueSaved));
          return uniqueSaved;
        }
      }
    } catch (e) {
      console.error('Failed to parse localStorage projects:', e);
    }
    // Fallback to INITIAL_PROJECTS
    try {
      localStorage.setItem('ratan_portfolio_projects', JSON.stringify(INITIAL_PROJECTS));
    } catch (_) {}
    return INITIAL_PROJECTS;
  });

  // Modal States
  const [selectedLiveProject, setSelectedLiveProject] = useState<Project | null>(null);
  const [selectedSourceProject, setSelectedSourceProject] = useState<Project | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isHireMeModalOpen, setIsHireMeModalOpen] = useState(false);
  const [selectedServiceTitle, setSelectedServiceTitle] = useState('');

  // Save projects to state & localStorage
  const handleSaveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    try {
      localStorage.setItem('ratan_portfolio_projects', JSON.stringify(updatedProjects));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  };

  const handleResetDefaults = () => {
    setProjects(INITIAL_PROJECTS);
    try {
      localStorage.removeItem('ratan_portfolio_projects');
    } catch (e) {
      console.error('Failed to reset localStorage:', e);
    }
  };

  const handleOpenHireMe = (serviceTitle = '') => {
    setSelectedServiceTitle(serviceTitle);
    setIsHireMeModalOpen(true);
  };

  const handleViewProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#030002] text-zinc-100 selection:bg-red-600 selection:text-white font-sans antialiased overflow-x-hidden">
        {/* Luxury Custom Interactive Cursor */}
        <CustomCursor />

        {/* Interactive Cyber Particle Canvas */}
        <ParticleBackground />

        {/* Futuristic Navbar */}
        <Navbar onHireMeClick={() => handleOpenHireMe()} />

        {/* Main Content Sections */}
        <main className="relative z-10">
          <Hero
            onHireMeClick={() => handleOpenHireMe()}
            onViewProjectsClick={handleViewProjects}
          />

          <FeaturedProjects
            projects={projects}
            onOpenLiveDemo={(proj) => setSelectedLiveProject(proj)}
            onOpenSourceCode={(proj) => setSelectedSourceProject(proj)}
            onOpenEditModal={() => setIsEditModalOpen(true)}
          />

          <SkillsSection />

          <AboutSection />

          <ContactSection />
        </main>

        {/* Minimal Luxury Footer */}
        <Footer />

        {/* Modals & Overlays */}
        <LiveProjectModal
          project={selectedLiveProject}
          onClose={() => setSelectedLiveProject(null)}
        />

        <SourceCodeModal
          project={selectedSourceProject}
          onClose={() => setSelectedSourceProject(null)}
        />

        <ProjectEditModal
          projects={projects}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSaveProjects={handleSaveProjects}
          onResetDefaults={handleResetDefaults}
        />

        <HireMeModal
          isOpen={isHireMeModalOpen}
          onClose={() => setIsHireMeModalOpen(false)}
          initialService={selectedServiceTitle}
        />
      </div>
    </SmoothScroll>
  );
}

