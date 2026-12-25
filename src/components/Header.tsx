import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC = () => (
  <header className="no-print sticky top-0 z-30 border-b border-[var(--rule)] bg-[color-mix(in_srgb,var(--paper)_92%,transparent)] backdrop-blur-[6px]">
    <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
      <a
        href="#top"
        className="mono text-[12px] tracking-[0.06em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
      >
        RONIT KUMAR
      </a>

      <nav aria-label="Sections" className="hidden items-center gap-6 sm:flex">
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className="mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <a
          href={`mailto:${PROFILE.email}`}
          className="mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--ink)] sm:hidden"
        >
          Email
        </a>
        <a
          href={PROFILE.resume}
          target="_blank"
          rel="noreferrer"
          className="mono inline-flex items-center gap-1 border-b border-[var(--rule-strong)] pb-px text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          Résumé
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  </header>
);
