import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { GitHubLogo } from './BrandIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onChangeProject: (project: ProjectItem) => void;
  onInspectImage: (src: string, title: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onChangeProject,
  onInspectImage,
}) => {
  const [playEmbed, setPlayEmbed] = useState(false);

  useEffect(() => {
    setPlayEmbed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      const idx = PROJECTS.findIndex((p) => p.id === project.id);
      if (e.key === 'ArrowRight') {
        onChangeProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      } else if (e.key === 'ArrowLeft') {
        onChangeProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onChangeProject]);

  if (!project) return null;

  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-[#111113] border border-[var(--border-strong)] shadow-2xl overflow-hidden animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-7 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img src={project.logo} alt="" className="w-6 h-6 object-contain shrink-0" />
            <div className="min-w-0">
              <h2
                id="project-modal-title"
                className="font-display text-lg sm:text-xl font-bold truncate"
              >
                {project.title}
              </h2>
              <div className="font-mono-tech text-[11px] text-[var(--text-muted)] truncate">
                {project.year} · {project.categoryLabel}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onChangeProject(prevProject)}
              aria-label={`Previous project: ${prevProject.title}`}
              className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.06] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onChangeProject(nextProject)}
              aria-label={`Next project: ${nextProject.title}`}
              className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.06] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="p-2 ml-1 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.06] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-7">
          {project.awardBadge && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] font-mono-tech text-xs text-[var(--accent)]">
              {project.awardBadge}
            </div>
          )}

          {/* Embedded Media Showcase */}
          {project.youtubeEmbed && (
            <div className="rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-black aspect-video w-full relative">
              {playEmbed ? (
                <iframe
                  className="w-full h-full"
                  src={`${project.youtubeEmbed}${project.youtubeEmbed.includes('?') ? '&' : '?'}autoplay=1`}
                  title={`${project.title} Demo Video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayEmbed(true)}
                  className="w-full h-full flex flex-col items-center justify-center gap-3 schematic-grid bg-[#0d0d10] hover:bg-[#141418] transition-colors cursor-pointer group"
                >
                  <span className="w-16 h-16 rounded-full bg-[var(--accent)] text-[#09090b] flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--text-primary)]">
                    Load &amp; Play {project.title} Video
                  </span>
                </button>
              )}
            </div>
          )}

          {project.screenshots && project.screenshots.length > 0 && (
            <div
              className={
                project.screenshots[0].orientation === 'portrait'
                  ? 'flex flex-wrap justify-center gap-4'
                  : 'grid grid-cols-1 sm:grid-cols-2 gap-4'
              }
            >
              {project.screenshots.map((shot) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => onInspectImage(shot.src, `${project.title} — ${shot.alt}`)}
                  className={`group relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-black cursor-pointer ${
                    shot.orientation === 'portrait'
                      ? 'w-44 sm:w-52 aspect-[9/19.5]'
                      : 'aspect-video w-full'
                  }`}
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/75 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Metrics Strip */}
          <div className="grid grid-cols-3 gap-4 py-4 border-y border-[var(--border-hairline)]">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-mono-tech text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                  {m.value}
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Narrative Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
            <div className="md:col-span-5 space-y-4">
              <div>
                <h3 className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  The Problem
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div>
                <h3 className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Stack
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[var(--bg-inset)] border border-[var(--border-hairline)] font-mono-tech text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              <div>
                <h3 className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Overview
                </h3>
                <p className="text-sm sm:text-[15px] text-[var(--text-primary)]/90 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div>
                <h3 className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Engineering Highlights
                </h3>
                <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                  {project.architecture.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="text-[var(--accent)] font-mono-tech shrink-0">—</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions Bar */}
        <div className="px-5 sm:px-7 py-4 border-t border-[var(--border-hairline)] bg-[#0c0c0f] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold hover:bg-white transition-colors"
            >
              <GitHubLogo className="w-3.5 h-3.5 invert" />
              Source Code
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[var(--accent)] text-[#09090b] text-xs font-semibold hover:brightness-110 transition-all"
              >
                Open Live App <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] hover:bg-white/[0.06] transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> YouTube
              </a>
            )}
          </div>

          <span className="hidden sm:inline font-mono-tech text-[11px] text-[var(--text-muted)]">
            ← / → switch project · esc close
          </span>
        </div>
      </div>
    </div>
  );
};
