import React from 'react';
import { ArrowUpRight, Camera, Feather, GraduationCap } from 'lucide-react';
import { EXTRACURRICULAR, PROFILE } from '../data/portfolioData';

interface AboutSectionProps {
  onInspectMedia: (image: string, title: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onInspectMedia }) => {
  return (
    <section
      id="about"
      className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-24 sm:pt-32 scroll-mt-16"
    >
      <div className="mb-10">
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
          Background &amp; Stage
        </h2>
        <p className="font-serif-editorial italic text-xl sm:text-2xl text-[var(--text-secondary)] mt-2">
          Engineer by day, spoken-word poet when the mic turns on.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Academic Foundation + SGPA Ledger */}
        <div className="lg:col-span-5 plate p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent)]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              {PROFILE.education.period}
            </span>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold leading-snug">
              {PROFILE.education.institution}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{PROFILE.education.degree}</p>
          </div>

          {/* Crisp Semester SGPA Visualization */}
          <div className="pt-4 border-t border-[var(--border-hairline)] space-y-3.5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Academic Standing
              </span>
              <span className="font-mono-tech text-sm font-semibold text-[var(--text-primary)]">
                {PROFILE.education.average} / 10 avg
              </span>
            </div>

            {PROFILE.education.semesters.map((sem) => (
              <div key={sem.label} className="space-y-1.5">
                <div className="flex items-center justify-between font-mono-tech text-xs">
                  <span className="text-[var(--text-secondary)]">{sem.label}</span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {sem.sgpa.toFixed(2)}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[var(--bg-inset)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--text-primary)]"
                    style={{ width: `${(sem.sgpa / 10) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)] text-sm text-[var(--text-secondary)] leading-relaxed">
            Currently sharpening my depth in distributed networking, Dockerized inference services,
            Linux systems, and CI/CD pipelines — while shipping mobile and AI products end to end.
          </div>
        </div>

        {/* Right: Extracurricular Stage Photography & Organizing */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {EXTRACURRICULAR.map((ext) => (
            <article key={ext.id} className="plate overflow-hidden flex flex-col justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => onInspectMedia(ext.image, ext.caption)}
                  className="group relative w-full aspect-[4/3] bg-black overflow-hidden border-b border-[var(--border-hairline)] cursor-pointer block"
                  aria-label={`Inspect photo: ${ext.caption}`}
                >
                  <img
                    src={ext.image}
                    alt={ext.caption}
                    loading="lazy"
                    className={`w-full h-full object-cover ${ext.imagePosition} transition-transform duration-500 group-hover:scale-[1.04]`}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 font-mono-tech text-[10px] px-2 py-1 rounded-md bg-black/75 border border-white/15 text-white">
                    <Camera className="w-3 h-3" /> Photo
                  </span>
                </button>

                <div className="p-5">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--accent)] mb-1.5">
                    <Feather className="w-3 h-3" />
                    <span>{ext.role}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug">{ext.title}</h3>
                  <div className="font-mono-tech text-[11px] text-[var(--text-muted)] mt-1">
                    {ext.org}
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mt-3 leading-relaxed">
                    {ext.detail}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-4 text-xs font-mono-tech">
                {ext.link && (
                  <a
                    href={ext.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    reverse9.tech <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {ext.certImage && (
                  <button
                    type="button"
                    onClick={() => onInspectMedia(ext.certImage!, `${ext.title} Certificate`)}
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
                  >
                    View Certificate
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
