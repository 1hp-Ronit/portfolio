import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, REPOS, ProjectItem } from '../data/portfolioData';
import { Section } from './Section';

interface WorkProps {
  onOpenProject: (project: ProjectItem) => void;
}

export const Work: React.FC<WorkProps> = ({ onOpenProject }) => (
  <Section
    id="work"
    title="Work"
    note="Six builds from 2026, each one starting from a failure case. Open an entry for the problem, the approach and the numbers."
  >
    <div className="border-t border-[var(--rule)]">
      {PROJECTS.map((project) => (
        <article
          key={project.id}
          className="group grid grid-cols-12 gap-y-3 border-b border-[var(--rule)] py-7 md:gap-x-8"
        >
          <div className="col-span-12 md:col-span-1">
            <span className="mono text-[11px] tracking-[0.08em] text-[var(--muted)]">
              {project.index}
            </span>
          </div>

          <div className="col-span-12 md:col-span-8">
            <h3 className="display text-[clamp(1.35rem,2.2vw,1.7rem)] leading-tight">
              <button
                type="button"
                onClick={() => onOpenProject(project)}
                className="text-left text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                {project.title}
              </button>
            </h3>

            <p className="label mt-2">{project.discipline}</p>

            <p className="body-text mt-3 max-w-[62ch]">{project.lede}</p>

            {project.award && (
              <p className="mono mt-3 text-[11.5px] leading-relaxed text-[var(--accent)]">
                {project.award}
              </p>
            )}

            <p className="mono mt-3 text-[11px] leading-relaxed text-[var(--muted)]">
              {project.stack.slice(0, 4).join(' · ')}
            </p>
          </div>

          <div className="col-span-12 flex items-start justify-end gap-3 md:col-span-3">
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="mono inline-flex items-center gap-1.5 border-b border-[var(--rule-strong)] pb-px text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Read the build
              <ArrowRight
                className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </article>
      ))}
    </div>

    <div className="mt-10">
      <p className="label">Also on GitHub</p>
      <ul className="mt-3 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
        {REPOS.map((repo) => (
          <li key={repo.name}>
            <a
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <span className="mono w-full shrink-0 text-[12px] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:w-[190px]">
                {repo.name}
              </span>
              <span className="flex-1 text-[13.5px] leading-[1.5] text-[var(--muted)]">
                {repo.desc}
              </span>
              <span className="label shrink-0">{repo.lang}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <a
          href="https://github.com/1hp-Ronit?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="mono link text-[11.5px]"
        >
          All repositories on GitHub
        </a>
      </p>
    </div>
  </Section>
);
