import React, { useEffect, useState } from 'react';
import { Command, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { RkMonogram } from './BrandIcons';

interface NavbarProps {
  activeSection: string;
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'recognition', label: 'Recognition', href: '#recognition' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'about', label: 'About', href: '#about' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenCommand }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Kolkata',
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };
    updateClock();
    const id = setInterval(updateClock, 30_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#09090b]/85 backdrop-blur-md border-b border-[var(--border-hairline)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Pure CSS scroll progress hairline */}
      <div className="scroll-progress-bar h-[2px] w-full bg-[var(--accent)] opacity-90" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Monogram + Live Pune Clock */}
        <div className="flex items-center gap-4 min-w-0">
          <a
            href="#top"
            className="text-[var(--text-primary)] hover:opacity-80 transition-opacity inline-flex items-center shrink-0"
            aria-label="Ronit Kumar — Back to top"
          >
            <RkMonogram className="w-10 h-6" />
          </a>
          <span className="hidden lg:inline-flex items-center font-mono-tech text-[11px] text-[var(--text-muted)] border-l border-[var(--border-hairline)] pl-4">
            <span>Pune, IN · {istTime}</span>
          </span>
        </div>

        {/* Center: Desktop Section Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative px-3.5 py-2 text-xs font-medium tracking-wide transition-colors rounded-lg ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute left-3.5 right-3.5 -bottom-[1px] h-[1.5px] bg-[var(--accent)] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Command Launcher + Resume + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick navigation palette"
            className="hidden sm:inline-flex items-center gap-2 h-8 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 hover:border-[var(--border-strong)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <Command className="w-3.5 h-3.5" />
            <span className="font-mono-tech text-[11px]">K</span>
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold hover:bg-white transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border-hairline)] text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-[var(--border-hairline)] bg-[#09090b]/95 backdrop-blur-lg animate-backdrop">
          <nav aria-label="Mobile" className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-primary)] hover:bg-white/[0.05]"
              >
                <span>{link.label}</span>
                {activeSection === link.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                )}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommand();
              }}
              className="mt-2 flex items-center justify-between px-3 py-2.5 rounded-lg border border-[var(--border-hairline)] text-xs font-mono-tech text-[var(--text-secondary)]"
            >
              <span>Quick Search / Jump</span>
              <span>⌘K</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
