import React, { useState, useEffect } from 'react';
import { ExternalLink, Lock, Play, Pause, Eye, Monitor, Image as ImageIcon, Loader2 } from 'lucide-react';
import { Project } from '../types';

interface WebsiteMockupPreviewProps {
  project: Project;
  onOpenLiveDemo: (project: Project) => void;
}

export const WebsiteMockupPreview: React.FC<WebsiteMockupPreviewProps> = ({ project, onOpenLiveDemo }) => {
  const [viewMode, setViewMode] = useState<'screenshot' | 'iframe'>(project.liveUrl ? 'iframe' : 'screenshot');
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [imgIndex, setImgIndex] = useState(0);
  const [isLoadingImg, setIsLoadingImg] = useState(true);

  const cleanUrl = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
    : 'demo.pro.bd';

  // Primary fast thumbnail with fallbacks
  const screenshotCandidates = [
    project.thumbnail,
    project.liveUrl ? `https://image.thum.io/get/width/1200/crop/800/noanimate/${project.liveUrl}` : '',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
  ].filter((url): url is string => Boolean(url));

  useEffect(() => {
    setImgIndex(0);
    setIsLoadingImg(true);
  }, [project.liveUrl, project.thumbnail]);

  const handleImgError = () => {
    if (imgIndex < screenshotCandidates.length - 1) {
      setImgIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-red-900/40 bg-zinc-950 shadow-2xl group/mockup flex flex-col">
      {/* Chrome / Browser Window Top Bar */}
      <div className="bg-zinc-900/95 border-b border-zinc-800 px-3 py-2 flex items-center justify-between gap-2 shrink-0 select-none">
        {/* Window Control Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>

        {/* Address Bar */}
        <div className="flex-1 max-w-xs sm:max-w-md mx-1 sm:mx-2 bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 flex items-center gap-1.5 text-[11px] font-mono text-zinc-300 overflow-hidden shadow-inner">
          <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
          <span className="text-zinc-500 text-[10px]">https://</span>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-red-300 font-semibold truncate hover:underline hover:text-white transition-colors"
          >
            {cleanUrl}
          </a>
          <span className="ml-auto text-[9px] px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/50 shrink-0 font-sans font-bold">
            LIVE
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1 shrink-0">
          {viewMode === 'screenshot' && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsAutoScrolling(!isAutoScrolling);
              }}
              className="p-1 px-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-[10px] font-mono flex items-center gap-1 transition-colors cursor-pointer"
              title={isAutoScrolling ? 'Pause Auto-Scroll' : 'Play Auto-Scroll'}
            >
              {isAutoScrolling ? (
                <>
                  <Pause className="w-3 h-3 text-amber-400" />
                  <span className="hidden sm:inline">Pause Scroll</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-emerald-400" />
                  <span className="hidden sm:inline">Auto Scroll</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setViewMode(viewMode === 'screenshot' ? 'iframe' : 'screenshot');
            }}
            className={`p-1 px-1.5 rounded text-[10px] font-mono flex items-center gap-1 transition-colors cursor-pointer ${
              viewMode === 'iframe'
                ? 'bg-red-600 text-white font-bold'
                : 'bg-zinc-800/80 text-zinc-400 hover:text-white hover:bg-zinc-700'
            }`}
            title={viewMode === 'iframe' ? 'Switch to Live Screenshot' : 'Switch to Live Interactive iFrame'}
          >
            {viewMode === 'iframe' ? <Monitor className="w-3 h-3 text-amber-300" /> : <ImageIcon className="w-3 h-3" />}
            <span className="hidden sm:inline">{viewMode === 'iframe' ? 'iFrame' : 'Preview'}</span>
          </button>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-1 rounded hover:bg-red-950 text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
            title="Open website directly in new tab"
          >
            <ExternalLink className="w-3.5 h-3.5 text-red-400" />
          </a>
        </div>
      </div>

      {/* Browser Canvas Area */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-zinc-950">
        
        {/* Status Badge */}
        <div className="absolute top-2 right-2 z-20 bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-full border border-red-500/40 text-[10px] font-mono text-red-300 flex items-center gap-1.5 shadow-lg pointer-events-none">
          <span className={`w-1.5 h-1.5 rounded-full ${isAutoScrolling && viewMode === 'screenshot' ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`} />
          <span>
            {viewMode === 'iframe'
              ? 'Interactive iFrame'
              : isAutoScrolling
              ? 'Auto-Scrolling Preview'
              : 'Static Preview'}
          </span>
        </div>

        {/* View Content */}
        {viewMode === 'iframe' ? (
          <iframe
            src={project.liveUrl}
            title={project.title}
            className="w-full h-full border-0 bg-white"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            loading="lazy"
          />
        ) : (
          <div
            className="relative w-full h-full overflow-hidden bg-zinc-950 cursor-pointer"
            onClick={() => onOpenLiveDemo(project)}
          >
            {isLoadingImg && (
              <div className="absolute inset-0 flex items-center justify-center bg-zinc-950 z-10 text-red-400 gap-2 text-xs font-mono">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading Live Website Preview...</span>
              </div>
            )}
            
            {/* Website Mockup Image with Smooth Vertical Auto-Scroll Animation */}
            <div className="relative w-full h-[450px] overflow-hidden">
              <img
                src={screenshotCandidates[imgIndex]}
                alt={project.title}
                referrerPolicy="no-referrer"
                loading="eager"
                onLoad={() => setIsLoadingImg(false)}
                onError={handleImgError}
                className={`w-full h-full object-cover object-top filter brightness-105 contrast-[1.02] transition-transform duration-700 ${
                  isAutoScrolling ? 'animate-web-scroll' : ''
                }`}
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/10 to-transparent pointer-events-none" />

            {/* Hover Action Overlay */}
            <div className="absolute inset-0 bg-black/65 opacity-0 group-hover/mockup:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 backdrop-blur-sm p-4 z-30">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenLiveDemo(project);
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_25px_rgba(239,68,68,0.7)] cursor-pointer hover:scale-105 transition-transform"
              >
                <Eye className="w-4 h-4 text-amber-300" />
                <span>Open Full Interactive Preview</span>
              </button>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-4 py-2 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 text-[11px] font-mono flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <span>Visit {cleanUrl} in New Tab</span>
                <ExternalLink className="w-3 h-3 text-red-400" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


