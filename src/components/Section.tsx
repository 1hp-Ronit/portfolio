import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}

/**
 * Every section shares one grid: a narrow margin column carrying the number and
 * title, and a wide column carrying the content. On phones the margin column
 * stacks on top as a running head.
 */
export const Section: React.FC<SectionProps> = ({ id, title, note, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16">
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
      <div className="grid grid-cols-1 gap-x-10 gap-y-6 border-t border-[var(--rule-strong)] pt-7 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="md:sticky md:top-20">
            <h2
              id={`${id}-title`}
              className="mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)]"
            >
              {title}
            </h2>
            {note && (
              <p className="mt-3 max-w-[26ch] text-[13px] leading-[1.55] text-[var(--muted)]">{note}</p>
            )}
          </div>
        </div>
        <div className="md:col-span-9">{children}</div>
      </div>
    </div>
  </section>
);
