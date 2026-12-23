import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import { GitHubLogo } from './BrandIcons';

interface HeroSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCopyEmail, emailCopied }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const onScroll = () => {
      if (window.scrollY < 900) setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const portraitShift = Math.min(scrollY * 0.08, 36);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16"
    >
      {/* Main Asymmetric Editorial Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        {/* Left: Monumental Typography & Actions */}
        <div className="lg:col-span-7 xl:col-span-8 animate-rise">
          <h1 className="font-display text-[clamp(3.15rem,8vw,6rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-[var(--text-primary)]">
            Ronit Kumar
          </h1>

          <p className="font-serif-editorial italic text-[clamp(1.65rem,3.4vw,2.75rem)] leading-[1.12] text-[var(--text-primary)]/90 mt-4 sm:mt-5 max-w-[22ch]">
            Systems that hold up when the network doesn&apos;t — and words that hold a room.
          </p>

          <p className="mt-5 sm:mt-6 text-sm sm:text-base text-[var(--text-secondary)] max-w-[58ch] leading-relaxed">
            {PROFILE.roleSummary}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[var(--accent)] text-[#09090b] font-semibold text-sm hover:brightness-110 transition-all"
            >
              <span>Explore Selected Work</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-[var(--border-strong)] text-[var(--text-primary)] text-sm font-medium hover:bg-white/[0.06] transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>View Resume</span>
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] font-mono-tech text-xs transition-colors cursor-pointer"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--text-primary)]">Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Profile Links — Single Crisp Row */}
          <div className="mt-8 pt-6 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-mono-tech text-[var(--text-secondary)]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              <GitHubLogo className="w-3.5 h-3.5 opacity-80" />
              <span>github.com/{PROFILE.githubHandle}</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
            <a
              href={PROFILE.twitter}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              <span>X ({PROFILE.twitterHandle})</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </div>

        {/* Right: Moody Studio Portrait Plate */}
        <div
          className="lg:col-span-5 xl:col-span-4 animate-rise"
          style={{ animationDelay: '100ms' }}
        >
          <div className="reg-frame group relative rounded-2xl overflow-hidden bg-[#141416] border border-[var(--border-hairline)]">
            {/* Registration Corner Marks */}
            <span className="reg-corner top-3 left-3 border-t border-l" />
            <span className="reg-corner top-3 right-3 border-t border-r" />
            <span className="reg-corner bottom-3 left-3 border-b border-l" />
            <span className="reg-corner bottom-3 right-3 border-b border-r" />

            <div className="aspect-[4/4.8] w-full overflow-hidden">
              <img
                src="/images/hero-portrait.jpg"
                alt="Portrait of Ronit Kumar"
                className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                style={{ transform: `translateY(${portraitShift}px) scale(1.04)` }}
              />
              {/* Bottom editorial fade for caption legibility */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/45 to-transparent pointer-events-none" />
            </div>

            <div className="absolute bottom-0 inset-x-0 px-6 pb-5 pt-4 flex items-end justify-between gap-3">
              <div>
                <div className="font-mono-tech text-[11px] text-[var(--text-primary)] font-medium">
                  AIT Pune · Class of 2029
                </div>
                <div className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                  {PROFILE.coordinates}
                </div>
              </div>
              <div className="font-mono-tech text-[11px] text-[var(--accent)] font-medium shrink-0">
                {PROFILE.location}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Recognition Ledger Ribbon (Flat Hairline Grid) */}
      <div
        className="mt-12 sm:mt-16 pt-6 border-t border-[var(--border-hairline)] grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6 animate-rise"
        style={{ animationDelay: '180ms' }}
      >
        {HERO_HIGHLIGHTS.map((item) => (
          <div key={item.value} className="min-w-0">
            <div className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {item.value}
            </div>
            <div className="text-xs sm:text-[13px] text-[var(--text-secondary)] mt-1 leading-snug">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
