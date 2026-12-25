import React from 'react';
import { Play } from 'lucide-react';
import { AWARDS } from '../data/portfolioData';
import { Section } from './Section';

interface RecognitionProps {
  onOpenMedia: (
    media: { kind: 'image'; src: string; title: string } | { kind: 'video'; url: string; title: string }
  ) => void;
}

export const Recognition: React.FC<RecognitionProps> = ({ onOpenMedia }) => {
  const lead = AWARDS.find((award) => award.lead) ?? AWARDS[0];
  const rest = AWARDS.filter((award) => award.id !== lead.id);

  return (
    <Section
      id="recognition"
      title="Recognition"
      note="Certificates are shown as issued. Each one opens at full size."
    >
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:gap-10">
        <div className="sm:col-span-5">
          <button
            type="button"
            onClick={() => onOpenMedia({ kind: 'image', src: lead.certificate, title: lead.title })}
            className="group block w-full border border-[var(--rule)] bg-[var(--paper-2)] p-2 text-left"
          >
            <img
              src={lead.certificate}
              alt={`${lead.title} certificate`}
              loading="lazy"
              className="block aspect-[4/3] w-full object-contain transition-opacity group-hover:opacity-90"
            />
            <span className="label mt-2 block">Open certificate</span>
          </button>
        </div>

        <div className="sm:col-span-7">
          <p className="mono text-[12px] text-[var(--accent)]">{lead.result}</p>
          <h3 className="display mt-2 text-[clamp(1.4rem,2.6vw,1.9rem)]">{lead.title}</h3>
          <p className="label mt-2">
            {lead.org} · {lead.date}
          </p>
          <p className="body-text mt-4 max-w-[56ch]">{lead.note}</p>

          <div className="mt-5 flex flex-wrap gap-3">
            {lead.video && (
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({ kind: 'video', url: lead.video!.url, title: `${lead.title} — ${lead.video!.label}` })
                }
                className="mono inline-flex items-center gap-1.5 bg-[var(--ink)] px-3.5 py-2 text-[11px] uppercase tracking-[0.08em] text-[var(--paper)] transition-colors hover:bg-[var(--accent)]"
              >
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                {lead.video.label}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10">
        {rest.map((award) => (
          <article
            key={award.id}
            className="grid grid-cols-1 gap-x-6 gap-y-2 border-t border-[var(--rule)] py-5 sm:grid-cols-12"
          >
            <div className="sm:col-span-2">
              <p className="mono text-[12px] text-[var(--accent)]">{award.result}</p>
            </div>
            <div className="sm:col-span-7">
              <h3 className="text-[16px] font-medium leading-snug text-[var(--ink)]">{award.title}</h3>
              <p className="label mt-1.5">
                {award.org} · {award.date}
              </p>
              <p className="mt-2 max-w-[58ch] text-[14px] leading-[1.55] text-[var(--muted)]">
                {award.note}
              </p>
            </div>
            <div className="flex flex-wrap items-start gap-4 sm:col-span-3 sm:justify-end">
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({ kind: 'image', src: award.certificate, title: award.title })
                }
                className="mono border-b border-[var(--rule-strong)] pb-px text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Certificate
              </button>
              {award.video && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      kind: 'video',
                      url: award.video!.url,
                      title: `${award.title} — ${award.video!.label}`,
                    })
                  }
                  className="mono inline-flex items-center gap-1 border-b border-[var(--rule-strong)] pb-px text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                  {award.video.label}
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};
