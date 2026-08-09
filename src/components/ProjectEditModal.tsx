import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, RotateCcw, Image, Link, FileText, Tag, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectEditModalProps {
  projects: Project[];
  isOpen: boolean;
  onClose: () => void;
  onSaveProjects: (updatedProjects: Project[]) => void;
  onResetDefaults: () => void;
}

export const ProjectEditModal: React.FC<ProjectEditModalProps> = ({
  projects,
  isOpen,
  onClose,
  onSaveProjects,
  onResetDefaults
}) => {
  const [editableProjects, setEditableProjects] = useState<Project[]>(projects);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const currentProject = editableProjects.find((p) => p.id === selectedProjectId) || editableProjects[0];

  const handleFieldChange = (field: keyof Project, value: any) => {
    setEditableProjects((prev) =>
      prev.map((p) => (p.id === selectedProjectId ? { ...p, [field]: value } : p))
    );
  };

  const handleTagChange = (index: number, newTag: string) => {
    if (!currentProject) return;
    const newTags = [...currentProject.tags];
    newTags[index] = newTag;
    handleFieldChange('tags', newTags);
  };

  const addTag = () => {
    if (!currentProject) return;
    handleFieldChange('tags', [...currentProject.tags, 'New Tech']);
  };

  const removeTag = (index: number) => {
    if (!currentProject) return;
    handleFieldChange(
      'tags',
      currentProject.tags.filter((_, i) => i !== index)
    );
  };

  const handleSave = () => {
    onSaveProjects(editableProjects);
    setSuccessMsg('Project details saved successfully!');
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl h-[85vh] bg-zinc-950 rounded-2xl border border-red-500/40 shadow-[0_0_50px_rgba(239,68,68,0.3)] flex flex-col overflow-hidden"
        >
          {/* Top Bar */}
          <div className="bg-zinc-900 px-6 py-4 border-b border-red-900/40 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Customize Demo Projects</span>
                <span className="text-xs px-2 py-0.5 rounded bg-red-950 text-red-400 border border-red-800">
                  Easy Editor
                </span>
              </h2>
              <p className="text-xs text-zinc-400">
                Replace titles, images, descriptions, and links directly. Layout will adapt automatically.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white hover:bg-red-900/50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Container */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Sidebar Project Selector */}
            <div className="w-full md:w-64 bg-zinc-900/60 border-r border-red-900/30 p-3 space-y-2 overflow-y-auto shrink-0">
              <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider px-2 py-1">
                Select Project Card
              </div>
              {editableProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs font-semibold flex items-center gap-3 transition-all ${
                    proj.id === selectedProjectId
                      ? 'bg-gradient-to-r from-red-600 to-red-800 text-white shadow-md'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-black/40 flex items-center justify-center font-mono text-[10px]">
                    {idx + 1}
                  </span>
                  <span className="truncate">{proj.title}</span>
                </button>
              ))}
            </div>

            {/* Main Form Fields */}
            {currentProject && (
              <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-zinc-950">
                {/* Project Title */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-300 uppercase flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-red-400" />
                    <span>Project Title</span>
                  </label>
                  <input
                    type="text"
                    value={currentProject.title}
                    onChange={(e) => handleFieldChange('title', e.target.value)}
                    className="w-full bg-zinc-900 border border-red-900/40 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-red-500"
                  />
                </div>

                {/* Thumbnail Image URL */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-300 uppercase flex items-center gap-1.5">
                    <Image className="w-3.5 h-3.5 text-red-400" />
                    <span>Thumbnail Image URL</span>
                  </label>
                  <input
                    type="text"
                    value={currentProject.thumbnail}
                    onChange={(e) => handleFieldChange('thumbnail', e.target.value)}
                    className="w-full bg-zinc-900 border border-red-900/40 rounded-xl px-4 py-2.5 text-white text-xs font-mono focus:outline-none focus:border-red-500"
                  />
                  <div className="mt-2 h-24 rounded-lg overflow-hidden border border-zinc-800 relative bg-zinc-900">
                    <img
                      src={currentProject.thumbnail}
                      alt="Thumbnail preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 right-2 bg-black/80 px-2 py-0.5 rounded text-[10px] text-zinc-400 font-mono">
                      Image Preview
                    </span>
                  </div>
                </div>

                {/* Short Description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-300 uppercase flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-red-400" />
                    <span>Short Description</span>
                  </label>
                  <textarea
                    rows={2}
                    value={currentProject.description}
                    onChange={(e) => handleFieldChange('description', e.target.value)}
                    className="w-full bg-zinc-900 border border-red-900/40 rounded-xl px-4 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                  />
                </div>

                {/* Live Demo URL */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-300 uppercase flex items-center gap-1.5">
                    <Link className="w-3.5 h-3.5 text-red-400" />
                    <span>Live Demo Link</span>
                  </label>
                  <input
                    type="text"
                    value={currentProject.liveUrl}
                    onChange={(e) => handleFieldChange('liveUrl', e.target.value)}
                    className="w-full bg-zinc-900 border border-red-900/40 rounded-xl px-4 py-2.5 text-white text-xs font-mono focus:outline-none focus:border-red-500"
                  />
                </div>

                {/* Source Code URL */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-300 uppercase flex items-center gap-1.5">
                    <Link className="w-3.5 h-3.5 text-red-400" />
                    <span>Source Code Link</span>
                  </label>
                  <input
                    type="text"
                    value={currentProject.githubUrl}
                    onChange={(e) => handleFieldChange('githubUrl', e.target.value)}
                    className="w-full bg-zinc-900 border border-red-900/40 rounded-xl px-4 py-2.5 text-white text-xs font-mono focus:outline-none focus:border-red-500"
                  />
                </div>

                {/* Technology Badges */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono text-zinc-300 uppercase flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-red-400" />
                      <span>Technology Badges</span>
                    </label>
                    <button
                      type="button"
                      onClick={addTag}
                      className="text-xs text-red-400 hover:text-white flex items-center gap-1 font-mono"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Tag</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentProject.tags.map((tag, idx) => (
                      <div key={idx} className="flex items-center gap-1 bg-zinc-900 border border-red-900/40 rounded-lg px-2 py-1">
                        <input
                          type="text"
                          value={tag}
                          onChange={(e) => handleTagChange(idx, e.target.value)}
                          className="bg-transparent text-xs text-white focus:outline-none w-24 font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => removeTag(idx)}
                          className="text-zinc-500 hover:text-red-400"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Actions */}
          <div className="bg-zinc-900 px-6 py-4 border-t border-red-900/40 flex items-center justify-between">
            <button
              onClick={onResetDefaults}
              className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold font-mono flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4 text-red-400" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-3">
              {successMsg && (
                <span className="text-emerald-400 text-xs font-bold flex items-center gap-1 font-mono">
                  <CheckCircle2 className="w-4 h-4" />
                  {successMsg}
                </span>
              )}
              <button
                onClick={handleSave}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-800 text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(239,68,68,0.4)] flex items-center gap-2 hover:opacity-90"
              >
                <Save className="w-4 h-4" />
                <span>Save All Changes</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
