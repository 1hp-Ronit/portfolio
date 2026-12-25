import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import { FACTS, INTRO, PROFILE } from '../data/portfolioData';

export const Hero: React.FC = () => {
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

  return (
    <section id="top" aria-labelledby="intro-title" className="scroll-mt-16">
      <div className="mx-auto max-w-[1120px] px-5 pt-12 sm:px-8 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="settle lg:col-span-8">
            <h1
              id="intro-title"
              className="display max-w-[20ch] text-[clamp(2.3rem,5.4vw,4rem)] text-[var(--ink)]"
            >
              {INTRO.headline}
            </h1>

            <p className="body-text mt-6 max-w-[62ch] text-[1.0625rem]">{INTRO.body}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href="#work"
                className="mono inline-flex items-center gap-2 bg-[var(--ink)] px-4 py-2.5 text-[11px] uppercase tracking-[0.08em] text-[var(--paper)] transition-colors hover:bg-[var(--accent)]"
              >
                See the work
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="mono inline-flex items-center gap-2 border border-[var(--rule-strong)] px-4 py-2.5 text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>Copy email</>
                )}
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="mono inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                GitHub
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mono inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="settle lg:col-span-4 lg:pt-1" style={{ animationDelay: '120ms' }}>
            <figure className="mx-auto max-w-[300px] border border-[var(--rule)] bg-[var(--paper-2)] p-2 lg:max-w-none">
              <img
                src="/images/hero-portrait.jpg"
                alt="Ronit Kumar"
                width={520}
                height={650}
                className="block aspect-[4/5] w-full object-cover object-top"
              />
              <figcaption className="label mt-2 px-0.5 pb-0.5">Pune, 2026</figcaption>
            </figure>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-x-10 border-t border-[var(--rule)] sm:grid-cols-2">
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className={`flex flex-col gap-1 border-b border-[var(--rule)] py-3.5 sm:flex-row sm:items-baseline sm:gap-5 ${
                fact === FACTS[FACTS.length - 1] && FACTS.length % 2 === 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <dt className="label sm:w-[88px] sm:shrink-0">{fact.label}</dt>
              <dd className="mono text-[12.5px] leading-[1.5] text-[var(--ink)]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
