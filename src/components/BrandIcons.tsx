import React from 'react';

interface IconProps {
  className?: string;
}

/** Crisp geometric RK monogram with signature signal-vermilion dot */
export const RkMonogram: React.FC<IconProps> = ({ className = 'w-10 h-6' }) => (
  <svg viewBox="0 0 60 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 27V5H15.5C19.3 5 21.8 7.2 21.8 10.6C21.8 13.7 19.7 15.8 16.4 16.2L22.4 27M4 16.2H15.4"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <path
      d="M31 5V27M45.5 5L32.5 16.5L46 27"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <circle cx="53.5" cy="7.5" r="2.8" fill="var(--accent)" />
  </svg>
);

export const GitHubLogo: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <img src="/logos/github.svg" alt="" aria-hidden="true" className={className} />
);
