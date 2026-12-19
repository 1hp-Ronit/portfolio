import React from 'react';
import { Award, Play, Eye } from 'lucide-react';
import { ACHIEVEMENTS, AchievementItem } from '../data/portfolioData';

interface CredentialsSectionProps {
  onInspectCertificate: (image: string, title: string) => void;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({
  onInspectCertificate,
}) => {
  return (
    <section id="achievements" className="w-full max-w-[1160px] mx-auto px-3 sm:px-6 pt-16 sm:pt-20">
      <div className="mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          Achievements &amp; Certificates
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {ACHIEVEMENTS.map((item: AchievementItem) => (
          <article key={item.id} className="matte-panel p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3 font-mono-tech text-[11px]">
                <span className="text-[var(--text-primary)] font-medium">{item.rank}</span>
                <span className="text-[var(--text-muted)]">{item.date}</span>
              </div>

              <button
                type="button"
                onClick={() => onInspectCertificate(item.certificateImage, item.title)}
                className="group relative w-full h-44 rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-black mb-4 cursor-pointer block"
              >
                <img
                  src={item.certificateImage}
                  alt={`${item.title} certificate`}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 font-mono-tech text-[10px] px-2.5 py-1 rounded-lg bg-black/85 text-white border border-white/15">
                  <Eye className="w-3 h-3" /> View
                </span>
              </button>

              <h3 className="font-display text-lg font-semibold leading-snug">{item.title}</h3>
              <div className="font-mono-tech text-xs text-[var(--text-muted)] mt-1 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> {item.org}
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-3 leading-relaxed">
                {item.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-4 mt-4 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => onInspectCertificate(item.certificateImage, item.title)}
                className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--border-strong)] cursor-pointer"
              >
                <Eye className="w-3 h-3" /> Certificate
              </button>
              {item.videoUrl && (
                <a
                  href={item.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] px-3 py-1.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-canvas)] font-medium hover:opacity-90"
                >
                  <Play className="w-3 h-3 fill-current" /> {item.videoLabel}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
