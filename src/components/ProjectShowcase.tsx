import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { MORE_REPOS, PROJECTS } from '../data/portfolioData';
import { GitHubLogo } from './BrandIcons';

export const ProjectShowcase: React.FC = () => {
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

      {/* Featured Project Spotlight with Real Video / Live Links / Architecture */}
      <div className="bento-shell mb-8">
        <div className="bento-card p-5 sm:p-7 space-y-6">
          {/* Clean Project Tabs */}
          <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[var(--border-subtle)]">
            {PROJECTS.map((project) => {
              const isSelected = project.id === active.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className={`px-3.5 py-2 rounded-xl font-mono-tech text-xs transition-colors cursor-pointer inline-flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] font-semibold'
                      : 'bg-white/[0.04] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.07]'
                  }`}
                >
                  <img src={project.logo} alt="" className="w-4 h-4 object-contain" />
                  <span>{project.title}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Project Demonstration Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className={active.youtubeEmbed ? 'lg:col-span-6 space-y-4' : 'lg:col-span-7 space-y-4'}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-[var(--border-subtle)] flex items-center justify-center p-2">
                  <img src={active.logo} alt={active.title} className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {active.title}
                  </h3>
                  <div className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {active.year} · {active.stack.join(' · ')}
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {active.summary}
              </p>

              <ul className="space-y-2 pt-2 border-t border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)]">
                {active.architecture.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono-tech text-[var(--text-primary)]">—</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={active.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono-tech text-xs px-4 py-2 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] font-medium hover:opacity-90"
                >
                  <GitHubLogo className="w-3.5 h-3.5 invert" /> Source Repository
                </a>
                {active.liveUrl && (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs px-4 py-2 rounded-xl border border-[var(--border-strong)] hover:bg-white/[0.06]"
                  >
                    Open Live App <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {active.videoUrl && (
                  <a
                    href={active.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs px-4 py-2 rounded-xl border border-[var(--border-strong)] hover:bg-white/[0.06]"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Watch on YouTube
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Real YouTube Demo Embed or Clean Technical Preview */}
            <div className={active.youtubeEmbed ? 'lg:col-span-6' : 'lg:col-span-5'}>
              {active.youtubeEmbed ? (
                <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-black aspect-video">
                  <iframe
                    className="w-full h-full"
                    src={active.youtubeEmbed}
                    title={`${active.title} Demo Video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#0d0d0d] p-5 space-y-4">
                  <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--text-muted)] pb-3 border-b border-[var(--border-subtle)]">
                    <span>REPOSITORY &amp; RUNTIME</span>
                    <span>{active.repoUrl.replace('https://github.com/', '')}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {active.stack.slice(0, 6).map((tech) => (
                      <div
                        key={tech}
                        className="px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] font-mono-tech text-xs text-[var(--text-primary)] truncate text-center"
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                  {active.liveUrl ? (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block p-4 rounded-xl bg-white/[0.04] border border-white/[0.1] hover:border-white/25 transition-colors"
                    >
                      <div className="font-mono-tech text-xs text-[var(--text-muted)]">LIVE DEPLOYMENT</div>
                      <div className="font-mono-tech text-xs text-[var(--text-primary)] mt-1 flex items-center justify-between gap-2">
                        <span className="truncate">{active.liveUrl}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </div>
                    </a>
                  ) : (
                    <a
                      href={active.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block p-4 rounded-xl bg-white/[0.04] border border-white/[0.1] hover:border-white/25 transition-colors"
                    >
                      <div className="font-mono-tech text-xs text-[var(--text-muted)]">INSPECT CODEBASE</div>
                      <div className="font-mono-tech text-xs text-[var(--text-primary)] mt-1 flex items-center justify-between gap-2">
                        <span className="truncate">{active.repoUrl}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </div>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* All 6 Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="matte-panel p-5 flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <img src={project.logo} alt={project.title} className="w-5 h-5 object-contain" />
                  <h3 className="font-display text-lg font-semibold">{project.title}</h3>
                </div>
                <span className="font-mono-tech text-xs text-[var(--text-muted)]">{project.year}</span>
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                {project.summary}
              </p>

              <div className="font-mono-tech text-[11px] text-[var(--text-muted)] mt-3">
                {project.stack.slice(0, 4).join(' · ')}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 mt-4 border-t border-[var(--border-subtle)] font-mono-tech text-xs">
              <button
                type="button"
                onClick={() => {
                  setSelectedId(project.id);
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-[var(--text-primary)] hover:underline underline-offset-4 cursor-pointer"
              >
                {project.id === active.id ? 'Selected' : 'Inspect'}
              </button>

              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                  >
                    Live <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {project.videoUrl && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                  >
                    Demo <Play className="w-3 h-3" />
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                >
                  GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Other Repositories */}
      <div className="mt-6 matte-panel p-5">
        <div className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
          Other Repositories
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {MORE_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors block"
            >
              <div className="flex items-center justify-between font-mono-tech text-xs font-semibold">
                <span>{repo.name}</span>
                <span className="text-[10px] text-[var(--text-muted)]">{repo.lang}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">{repo.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
