import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { Modal } from './Modal';

interface ProjectSheetProps {
  project: ProjectItem;
  onClose: () => void;
  onOpenMedia: (media: { kind: 'image'; src: string; title: string } | { kind: 'video'; url: string; title: string }) => void;
}

export const ProjectSheet: React.FC<ProjectSheetProps> = ({ project, onClose, onOpenMedia }) => (
  <Modal label={`${project.index} — ${project.title}`} onClose={onClose}>
    <div className="px-5 pb-10 pt-7 sm:px-8 sm:pb-12">
      <p className="label">
        {project.discipline} · {project.year}
      </p>
      <h2 className="display mt-3 text-[clamp(1.9rem,4vw,2.6rem)]">{project.title}</h2>

      {project.award && (
        <p className="mono mt-3 text-[12px] text-[var(--accent)]">{project.award}</p>
      )}

      <p className="body-text mt-5 max-w-[64ch] text-[1.0625rem]">{project.lede}</p>

      <div className="mt-9 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
        <div>
          <h3 className="label border-b border-[var(--rule)] pb-2">The problem</h3>
          <p className="body-text mt-3">{project.problem}</p>
        </div>
        <div>
          <h3 className="label border-b border-[var(--rule)] pb-2">What I built</h3>
          <ol className="mt-3 space-y-2.5">
            {project.approach.map((line, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-[1.6] text-[var(--ink-soft)]">
                <span className="mono mt-[3px] shrink-0 text-[11px] text-[var(--accent)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-9">
        <h3 className="label border-b border-[var(--rule)] pb-2">Specification</h3>
        <dl className="mt-1 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
          {project.spec.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-4 border-b border-[var(--rule)] py-2.5"
            >
              <dt className="text-[13.5px] text-[var(--muted)]">{item.label}</dt>
              <dd className="mono text-[12px] text-right text-[var(--ink)]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {project.images && project.images.length > 0 && (
        <div className="mt-9 grid grid-cols-2 gap-3">
          {project.images.map((image) => (
            <button
              key={image.src}
              type="button"
              onClick={() =>
                onOpenMedia({ kind: 'image', src: image.src, title: `${project.title} — screenshot` })
              }
              className={`group relative border border-[var(--rule)] bg-[var(--paper-2)] ${
                image.shape === 'tall' ? 'col-span-1' : 'col-span-2'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className={`block w-full object-cover transition-opacity group-hover:opacity-90 ${
                  image.shape === 'tall' ? 'aspect-[9/16] object-top' : 'aspect-[16/9]'
                }`}
              />
            </button>
          ))}
        </div>
      )}

      <div className="mt-9 flex flex-wrap items-baseline gap-x-6 gap-y-3 border-t border-[var(--rule)] pt-5">
        <p className="mono text-[11px] text-[var(--muted)]">{project.stack.join(' · ')}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="mono inline-flex items-center gap-1.5 border border-[var(--rule-strong)] px-3.5 py-2 text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
        >
          Repository
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="mono inline-flex items-center gap-1.5 border border-[var(--rule-strong)] px-3.5 py-2 text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
          >
            Live demo
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        )}

        {project.video && (
          <button
            type="button"
            onClick={() =>
              onOpenMedia({
                kind: 'video',
                url: project.video!.url,
                title: `${project.title} — ${project.video!.label}`,
              })
            }
            className="mono inline-flex items-center gap-1.5 bg-[var(--ink)] px-3.5 py-2 text-[11px] uppercase tracking-[0.08em] text-[var(--paper)] transition-colors hover:bg-[var(--accent)]"
          >
            <Play className="h-3 w-3 fill-current" aria-hidden="true" />
            {project.video.label}
          </button>
        )}
      </div>
    </div>
  </Modal>
);
