import React, { useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  X,
} from 'lucide-react';
import { MORE_REPOS, PROJECTS, ProjectItem } from '../data/portfolioData';
import { GitHubLogo } from './BrandIcons';

interface ProjectShowcaseProps {
  onInspectImage: (src: string, title: string) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ onInspectImage }) => {
  const [openId, setOpenId] = useState<ProjectItem['id'] | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const active = PROJECTS.find((p) => p.id === openId) ?? null;

  const scrollRail = (direction: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  const toggleProject = (id: ProjectItem['id']) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="w-full max-w-[1160px] mx-auto px-3 sm:px-6 pt-16 sm:pt-20">
      {/* Header + Horizontal Scroll Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Projects &amp; Demonstrations
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Scroll horizontally and click any card to expand its architecture, video, or screenshots.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            aria-label="Scroll projects left"
            className="w-9 h-9 rounded-full border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail(1)}
            aria-label="Scroll projects right"
            className="w-9 h-9 rounded-full border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <a
            href="https://github.com/1hp-Ronit?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="ml-2 font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
          >
            All Repos <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Horizontal Scrolling Project Cards */}
      <div
        ref={railRef}
        className="horizontal-rail flex gap-3.5 overflow-x-auto px-3 py-1 pb-3 scroll-px-3 snap-x snap-mandatory"
      >
        {PROJECTS.map((project) => {
          const isOpen = project.id === openId;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => toggleProject(project.id)}
              aria-expanded={isOpen}
              className={`group w-[280px] sm:w-[310px] shrink-0 snap-start text-left matte-panel p-5 flex flex-col justify-between cursor-pointer transition-colors ${
                isOpen
                  ? '!border-[var(--text-primary)] bg-[#1c1c1a]'
                  : 'hover:border-[var(--border-strong)] hover:bg-[#181817]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img src={project.logo} alt="" className="w-6 h-6 object-contain shrink-0" />
                    <h3 className="font-display text-lg font-semibold truncate text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                  </div>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)] shrink-0">
                    {project.year}
                  </span>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.oneLiner}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <span className="font-mono-tech text-xs text-[var(--text-muted)] truncate">
                  {project.stack.slice(0, 3).join(' · ')}
                </span>
                <span className="font-mono-tech text-xs text-[var(--text-primary)] shrink-0">
                  {isOpen ? 'Close' : 'Details'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Animated Expandable Detail Panel */}
      <div className="detail-drawer" data-open={active ? 'true' : 'false'}>
        <div className="detail-drawer-inner">
          {active && (
            <div
              key={active.id}
              className="detail-drawer-content matte-panel p-6 sm:p-8"
            >
              {/* Panel Top Bar */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <img src={active.logo} alt={active.title} className="w-7 h-7 object-contain shrink-0" />
                  <div className="min-w-0">
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                      {active.title}
                    </h3>
                    <div className="font-mono-tech text-xs text-[var(--text-muted)] mt-0.5 truncate">
                      {active.year} · {active.stack.join(' · ')}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenId(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.06] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Panel Body: Organized 2-column Details + Media */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
                <div className="lg:col-span-6 space-y-5">
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[60ch]">
                    {active.summary}
                  </p>

                  <ul className="space-y-2.5 text-sm text-[var(--text-secondary)] max-w-[60ch]">
                    {active.architecture.map((line, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono-tech text-[var(--text-primary)] shrink-0">—</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={active.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 font-mono-tech text-xs px-4 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] font-medium hover:opacity-90"
                    >
                      <GitHubLogo className="w-3.5 h-3.5 invert" /> Source Repository
                    </a>
                    {active.liveUrl && (
                      <a
                        href={active.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-tech text-xs px-4 py-2.5 rounded-xl border border-[var(--border-strong)] hover:bg-white/[0.06]"
                      >
                        Open Live App <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {active.videoUrl && (
                      <a
                        href={active.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-tech text-xs px-4 py-2.5 rounded-xl border border-[var(--border-strong)] hover:bg-white/[0.06]"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" /> Watch on YouTube
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Media Column */}
                <div className="lg:col-span-6">
                  {active.youtubeEmbed && (
                    <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-black aspect-video w-full">
                      <iframe
                        className="w-full h-full"
                        src={active.youtubeEmbed}
                        title={`${active.title} Demo Video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}

                  {active.screenshots && active.screenshots.length > 0 && (
                    <div
                      className={
                        active.screenshots[0].orientation === 'portrait'
                          ? 'flex flex-wrap gap-4'
                          : 'grid grid-cols-1 sm:grid-cols-2 gap-3'
                      }
                    >
                      {active.screenshots.map((shot) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => onInspectImage(shot.src, `${active.title} — ${shot.alt}`)}
                          className={`group overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black cursor-pointer block ${
                            shot.orientation === 'portrait'
                              ? 'w-40 sm:w-44 aspect-[9/19.5]'
                              : 'aspect-video w-full'
                          }`}
                        >
                          <img
                            src={shot.src}
                            alt={shot.alt}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  {!active.youtubeEmbed && !active.screenshots && (
                    <div className="pt-4 lg:pt-0 lg:pl-6 lg:border-l border-[var(--border-subtle)] space-y-3">
                      <div className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                        Stack &amp; Endpoint
                      </div>
                      <p className="font-mono-tech text-xs text-[var(--text-secondary)] leading-relaxed">
                        {active.stack.join(' · ')}
                      </p>
                      <div className="font-mono-tech text-xs text-[var(--text-primary)] pt-2">
                        {active.liveUrl ?? active.repoUrl}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Other Repositories — Flat Architectural Row */}
      <div className="mt-6 matte-panel p-5 sm:p-6">
        <div className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)] mb-4">
          Other Repositories
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-5 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
          {MORE_REPOS.map((repo, idx) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className={`group block pt-4 sm:pt-0 ${idx > 0 ? 'sm:pl-5' : ''}`}
            >
              <div className="flex items-center justify-between font-mono-tech text-xs font-semibold text-[var(--text-primary)] group-hover:underline underline-offset-4">
                <span>{repo.name}</span>
                <span className="text-[11px] text-[var(--text-muted)]">{repo.lang}</span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-1.5 leading-snug">{repo.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
