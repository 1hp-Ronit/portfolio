import React from 'react';
import { Award, Eye, Play } from 'lucide-react';
import { ACHIEVEMENTS, AchievementItem } from '../data/portfolioData';

interface RecognitionSectionProps {
  onInspectCertificate: (image: string, title: string) => void;
  onOpenVideo: (embedUrl: string, title: string) => void;
}

export const RecognitionSection: React.FC<RecognitionSectionProps> = ({
  onInspectCertificate,
  onOpenVideo,
}) => {
  const lead = ACHIEVEMENTS[0];
  const rest = ACHIEVEMENTS.slice(1);

  return (
    <section
      id="recognition"
      className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-24 sm:pt-32 scroll-mt-16"
    >
      <div className="mb-10">
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
          Recognition
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2.5 max-w-[54ch]">
          National and international hackathon honors — every certificate uncropped and verifiable.
        </p>
      </div>

      {/* Lead Recognition Spotlight — TVS Credit E.P.I.C 8.0 */}
      <article className="plate overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-6">
        <button
          type="button"
          onClick={() => onInspectCertificate(lead.certificateImage, lead.title)}
          className="group lg:col-span-6 relative bg-[#161619] p-5 sm:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] cursor-pointer"
          aria-label={`View full certificate for ${lead.title}`}
        >
          <div className="w-full aspect-[4/2.9] rounded-md overflow-hidden bg-[#f4f2ec] p-1 shadow-xl ring-1 ring-black/10 transition-transform duration-500 group-hover:scale-[1.02]">
            <img
              src={lead.certificateImage}
              alt={`${lead.title} certificate`}
              loading="lazy"
              className="w-full h-full object-contain rounded-[3px]"
            />
          </div>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 font-mono-tech text-[11px] px-2.5 py-1 rounded-lg bg-[#09090b]/85 border border-white/15 text-[var(--text-primary)] opacity-90 group-hover:opacity-100">
            <Eye className="w-3 h-3" /> Inspect
          </span>
        </button>

        <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="font-mono-tech text-xs font-medium text-[var(--accent)]">
                {lead.rank}
              </span>
              <span className="font-mono-tech text-xs text-[var(--text-muted)]">{lead.date}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {lead.title}
            </h3>

            <div className="font-mono-tech text-xs text-[var(--text-muted)] mt-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              <span>{lead.org}</span>
            </div>

            {lead.badgeDetail && (
              <div className="mt-4 inline-flex items-center px-3 py-1 rounded-md bg-[var(--bg-inset)] border border-[var(--border-hairline)] font-mono-tech text-xs text-[var(--text-primary)]">
                {lead.badgeDetail}
              </div>
            )}

            <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] mt-4 leading-relaxed max-w-[54ch]">
              {lead.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-hairline)]">
            {lead.youtubeEmbed && (
              <button
                type="button"
                onClick={() => onOpenVideo(lead.youtubeEmbed!, `${lead.title} — Felicitation`)}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[var(--accent)] text-[#09090b] text-xs font-semibold hover:brightness-110 transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {lead.videoLabel}
              </button>
            )}
            <button
              type="button"
              onClick={() => onInspectCertificate(lead.certificateImage, lead.title)}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" /> Full Certificate
            </button>
          </div>
        </div>
      </article>

      {/* Secondary Achievements — Clean 2-Column Matted Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rest.map((item: AchievementItem) => (
          <article key={item.id} className="plate overflow-hidden flex flex-col justify-between">
            <div>
              <button
                type="button"
                onClick={() => onInspectCertificate(item.certificateImage, item.title)}
                className="group relative w-full bg-[#161619] p-4 sm:p-5 flex items-center justify-center border-b border-[var(--border-hairline)] cursor-pointer"
                aria-label={`View full certificate for ${item.title}`}
              >
                <div className="w-full aspect-[4/2.8] rounded-md overflow-hidden bg-[#0e0e10] transition-transform duration-500 group-hover:scale-[1.02]">
                  <img
                    src={item.certificateImage}
                    alt={`${item.title} certificate`}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 font-mono-tech text-[11px] px-2 py-1 rounded-md bg-[#09090b]/85 border border-white/15 text-[var(--text-primary)]">
                  <Eye className="w-3 h-3" /> View
                </span>
              </button>

              <div className="p-6">
                <div className="flex items-center justify-between gap-2 mb-2.5 font-mono-tech text-xs">
                  <span className="text-[var(--text-primary)] font-medium">{item.rank}</span>
                  <span className="text-[var(--text-muted)]">{item.date}</span>
                </div>
                <h3 className="font-display text-xl font-bold leading-snug">{item.title}</h3>
                <div className="font-mono-tech text-xs text-[var(--text-muted)] mt-1.5 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.org}</span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] mt-3 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onInspectCertificate(item.certificateImage, item.title)}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[var(--border-hairline)] hover:border-[var(--border-strong)] font-mono-tech text-xs text-[var(--text-primary)] cursor-pointer transition-colors"
              >
                <Eye className="w-3.5 h-3.5" /> Certificate
              </button>
              {item.youtubeEmbed && (
                <button
                  type="button"
                  onClick={() => onOpenVideo(item.youtubeEmbed!, `${item.title} — Demo Video`)}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[var(--text-primary)] text-[var(--bg-canvas)] font-mono-tech text-xs font-medium hover:bg-white cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3 fill-current" /> {item.videoLabel}
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
