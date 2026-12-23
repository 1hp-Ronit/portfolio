import React from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { RkMonogram } from './BrandIcons';

interface FooterSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onCopyEmail, emailCopied }) => {
  return (
    <footer
      id="contact"
      className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-12 scroll-mt-16"
    >
      <div className="border-t border-[var(--border-hairline)] pt-14 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.25rem,6vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--text-primary)]">
              Let&apos;s build something{' '}
              <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                resilient.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-4 max-w-[54ch] leading-relaxed">
              Open to software engineering, mobile, and AI/ML internships, hackathon collaborations,
              and interesting systems problems.
            </p>

            {/* Primary Email Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2.5 h-12 px-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:border-[var(--accent)] text-[var(--text-primary)] font-mono-tech text-xs sm:text-sm transition-colors cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--accent)]" />
                    <span>Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[var(--text-muted)]" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 h-12 px-5 rounded-xl bg-[var(--accent)] text-[#09090b] text-sm font-semibold hover:brightness-110 transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Direct Links Column */}
          <div className="lg:col-span-4 flex flex-col lg:items-end gap-4">
            <div className="flex flex-wrap lg:flex-col lg:items-end gap-x-5 gap-y-2 text-sm">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.twitter}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                X / Twitter <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <FileText className="w-3.5 h-3.5" /> Resume PDF
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="mt-14 pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-mono-tech text-[var(--text-muted)]">
            <RkMonogram className="w-7 h-4 text-[var(--text-primary)]" />
            <span>© 2026 Ronit Kumar · Pune, India</span>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors self-start sm:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
