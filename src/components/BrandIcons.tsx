import React from 'react';

interface IconProps {
  className?: string;
}

/** Crisp, legible geometric RK monogram with distinct R and K letterforms */
export const RkMonogram: React.FC<IconProps> = ({ className = 'w-11 h-7' }) => (
  <svg viewBox="0 0 56 32" fill="none" className={className} aria-label="RK Logo">
    {/* Letter R */}
    <path
      d="M5 27V5H16.5C20.2 5 22.5 7.2 22.5 10.6C22.5 13.7 20.5 15.8 17.2 16.2L23 27M5 16.2H16.2"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    {/* Letter K */}
    <path
      d="M32 5V27M46 5L33 16.5L46.5 27"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

export const GitHubLogo: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <img src="/logos/github.svg" alt="GitHub" className={className} />
);

export const YouTubeLogo: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <img src="/logos/youtube.svg" alt="YouTube" className={className} />
);
