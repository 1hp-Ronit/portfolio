import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).then(done).catch(done);
    } else {
      done();
    }
  };

  const links = [
    { label: 'GitHub', value: PROFILE.githubHandle, href: PROFILE.github },
    { label: 'LinkedIn', value: PROFILE.linkedinHandle, href: PROFILE.linkedin },
    { label: 'X', value: PROFILE.twitterHandle, href: PROFILE.twitter },
    { label: 'Résumé', value: 'PDF', href: PROFILE.resume },
  ];

  return (
    <footer id="contact" className="scroll-mt-16">
      <div className="mx-auto max-w-[1120px] px-5 pb-10 pt-20 sm:px-8 sm:pt-24">
        <div className="border-t border-[var(--rule-strong)] pt-10">
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="label">Contact</p>
              <h2 className="display mt-4 text-[clamp(2rem,4.6vw,3.2rem)]">
                Looking for an internship where the work has to survive contact with reality.
              </h2>
              <p className="body-text mt-5 max-w-[52ch]">
                Open to software engineering, mobile and AI/ML internships, and to hackathon teams
                that need someone who finishes things.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mono inline-flex items-center gap-1.5 bg-[var(--ink)] px-4 py-2.5 text-[11px] uppercase tracking-[0.08em] text-[var(--paper)] transition-colors hover:bg-[var(--accent)]"
                >
                  {PROFILE.email}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="mono inline-flex items-center gap-2 border border-[var(--rule-strong)] px-4 py-2.5 text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>Copy address</>
                  )}
                </button>
              </div>
            </div>

            <div className="md:col-span-5">
              <dl className="border-t border-[var(--rule)]">
                {links.map((link) => (
                  <div key={link.label} className="border-b border-[var(--rule)] py-2.5">
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="group flex items-baseline justify-between gap-4"
                    >
                      <dt className="label">{link.label}</dt>
                      <dd className="mono flex items-center gap-1 text-[11.5px] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                        {link.value}
                        <ArrowUpRight className="h-3 w-3 opacity-50" aria-hidden="true" />
                      </dd>
                    </a>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-16 border-t border-[var(--rule)] pt-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="label">
                Ronit Kumar · {PROFILE.location} · Last updated December 2026
              </p>
              <a
                href="#top"
                className="mono inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                Back to top
                <ArrowUp className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
