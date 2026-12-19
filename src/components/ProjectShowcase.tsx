import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { MORE_REPOS, PROJECTS } from '../data/portfolioData';
import { GitHubLogo } from './BrandIcons';

interface ProjectShowcaseProps {
  onInspectImage: (src: string, title: string) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ onInspectImage }) => {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const active = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  return (
    <section id="projects" className="w-full max-w-[1160px] mx-auto px-3 sm:px-6 pt-16 sm:pt-20">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          Projects &amp; Demonstrations
        </h2>
        <a
          href="https://github.com/1hp-Ronit?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
        >
          github.com/1hp-Ronit <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Master-Detail Showcase Panel */}
      <div className="matte-panel overflow-hidden mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Rail: Clean Project Index */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] p-4 sm:p-5 flex flex-col justify-between">
            <div className="divide-y divide-[var(--border-subtle)]">
              {PROJECTS.map((project) => {
                const isSelected = project.id === active.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    className={`w-full py-3.5 px-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer rounded-lg ${
                      isSelected
                        ? 'bg-[var(--bg-inset)] text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={project.logo} alt="" className="w-5 h-5 object-contain shrink-0" />
                      <span className="font-display text-sm sm:text-base font-semibold truncate">
                        {project.title}
                      </span>
                    </div>
                    <span className="font-mono-tech text-xs text-[var(--text-muted)] shrink-0">
                      {project.year}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] font-mono-tech text-xs text-[var(--text-muted)]">
              Select a build to inspect its architecture and links.
            </div>
          </div>

          {/* Right Detail Pane: Real Media / Architecture / Direct Links */}
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src={active.logo} alt={active.title} className="w-7 h-7 object-contain shrink-0" />
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {active.title}
                  </h3>
                  <div className="font-mono-tech text-xs text-[var(--text-muted)] mt-0.5">
                    {active.year} · {active.stack.join(' · ')}
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[64ch]">
                {active.summary}
              </p>

              {active.youtubeEmbed && (
                <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-black aspect-video max-w-xl">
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
                      ? 'flex flex-wrap gap-3'
                      : 'grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl'
                  }
                >
                  {active.screenshots.map((shot) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => onInspectImage(shot.src, `${active.title} — ${shot.alt}`)}
                      className={`group overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black cursor-pointer block ${
                        shot.orientation === 'portrait' ? 'w-36 sm:w-40 aspect-[9/19.5]' : 'aspect-video w-full'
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

              <ul className="space-y-2 pt-3 border-t border-[var(--border-subtle)] text-sm text-[var(--text-secondary)] max-w-2xl">
                {active.architecture.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="font-mono-tech text-[var(--text-primary)] shrink-0">—</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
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
        </div>
      </div>

      {/* Other Repositories — Flat Architectural Row (No Nested Cards) */}
      <div className="matte-panel p-5 sm:p-6">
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
