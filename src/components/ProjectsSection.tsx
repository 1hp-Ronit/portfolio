import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import {
  MORE_REPOS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import {
  PotholeDetectorVisual,
  PulseNetMeshCanvas,
  SakshamSchematic,
  VeritasGraphSchematic,
} from './ProjectVisuals';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Builds' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'systems-mobile', label: 'Systems & Mobile' },
  { id: 'full-stack', label: 'Computer Vision & Infra' },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const featured = visibleProjects.filter((p) => p.featured);
  const secondary = visibleProjects.filter((p) => !p.featured);

  const renderProjectPreview = (project: ProjectItem) => {
    switch (project.id) {
      case 'veritas':
        return <VeritasGraphSchematic />;
      case 'pothole':
        return <PotholeDetectorVisual />;
      case 'hunger-games':
        return (
          <div className="relative w-full aspect-[16/10] bg-[#0d1016] p-2 overflow-hidden">
            <img
              src="/images/hungergames-1.jpg"
              alt="AI Hunger Games live elimination arena"
              loading="lazy"
              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        );
      case 'lafz':
        return (
          <div className="relative w-full aspect-[16/10] schematic-grid bg-[#0d0d10] overflow-hidden flex items-end justify-center gap-3 pt-4 px-6">
            <div className="w-[34%] max-w-[125px] aspect-[9/19.5] rounded-t-xl overflow-hidden border border-white/15 border-b-0 bg-black shadow-xl translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
              <img
                src="/images/lafz-1.jpg"
                alt="Lafz sign in screen"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="w-[36%] max-w-[135px] aspect-[9/19.5] rounded-t-xl overflow-hidden border border-white/20 border-b-0 bg-black shadow-2xl translate-y-0.5 transition-transform duration-500 group-hover:-translate-y-1.5">
              <img
                src="/images/lafz-2.jpg"
                alt="Lafz poetry blog feed"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="work"
      className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-20 sm:pt-28 scroll-mt-16"
    >
      {/* Section Header + Category Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
            Selected Work
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2.5 max-w-[56ch]">
            Production systems, hackathon winners, and open-source experiments. Click any project
            to inspect its architecture, demo video, or screenshots.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                    : 'border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Flagship Case Studies — Asymmetric Wide Editorial Plates */}
      {featured.length > 0 && (
        <div className="space-y-6 mb-6">
          {featured.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${project.title} case study`}
              className="group plate plate-interactive overflow-hidden grid grid-cols-1 lg:grid-cols-12 cursor-pointer"
            >
              {/* Visual / Interactive Schematic Side */}
              <div
                className={`lg:col-span-6 border-b lg:border-b-0 border-[var(--border-hairline)] ${
                  idx % 2 === 1 ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                }`}
              >
                {project.id === 'saksham' ? <SakshamSchematic /> : <PulseNetMeshCanvas />}
              </div>

              {/* Editorial Summary Side */}
              <div
                className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-mono-tech text-[11px] font-medium text-[var(--accent)]">
                      {project.awardBadge}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] mt-3 leading-relaxed max-w-[54ch]">
                    {project.oneLiner}
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-4 pt-5 mt-6 border-t border-[var(--border-hairline)]">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-mono-tech text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2 min-w-0">
                  <div className="font-mono-tech text-[11px] text-[var(--text-muted)] truncate flex-1 min-w-0">
                    {project.stack.slice(0, 3).join(' · ')}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors shrink-0 whitespace-nowrap">
                    {project.youtubeEmbed && <Play className="w-3 h-3 fill-current" />}
                    Inspect Case Study
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Secondary Project Plates — Clean 2-Column Editorial Grid */}
      {secondary.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondary.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${project.title} case study`}
              className="group plate plate-interactive overflow-hidden flex flex-col cursor-pointer"
            >
              <div className="border-b border-[var(--border-hairline)]">
                {renderProjectPreview(project)}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {project.categoryLabel}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                    {project.oneLiner}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)] truncate">
                    {project.stack.slice(0, 3).join(' · ')}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--accent)] hover:underline"
                      >
                        Live <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      Details
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Flat Architectural Ledger for Additional Open-Source Repositories */}
      <div className="mt-14 pt-8 border-t border-[var(--border-hairline)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Additional Experiments &amp; Repositories
          </h3>
          <a
            href="https://github.com/1hp-Ronit?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            All on GitHub <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {MORE_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/[0.025] px-2 -mx-2 rounded-lg transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-5 min-w-0">
                <span className="font-mono-tech text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors shrink-0 sm:w-52">
                  {repo.name}
                </span>
                <span className="text-sm text-[var(--text-secondary)] truncate">{repo.desc}</span>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-muted)]">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: repo.langColor }}
                  />
                  {repo.lang}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
