import React, { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { PROFILE, ProjectItem } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { RecognitionSection } from './components/RecognitionSection';
import { StackSection } from './components/StackSection';
import { AboutSection } from './components/AboutSection';
import { FooterSection } from './components/FooterSection';
import { ProjectModal } from './components/ProjectModal';
import { MediaLightbox, MediaModalState } from './components/MediaLightbox';
import { CommandPalette } from './components/CommandPalette';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [mediaModal, setMediaModal] = useState<MediaModalState>({ kind: 'none' });
  const [commandOpen, setCommandOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = useCallback(() => {
    const finish = () => {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).then(finish).catch(finish);
    } else {
      finish();
    }
  }, []);

  // Global keyboard shortcuts for Command Palette (Cmd+K / Ctrl+K / "/")
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === '/' && !inInput && !selectedProject && mediaModal.kind === 'none') {
        e.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, mediaModal.kind]);

  // Active navigation section tracking
  useEffect(() => {
    const sectionIds = ['work', 'recognition', 'stack', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScrollTop = () => {
      if (window.scrollY < 260) setActiveSection('');
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });
    onScrollTop();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] relative">
      <a href="#work" className="skip-link">
        Skip to selected work
      </a>

      {/* Subtle architectural print grain */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Quiet ambient top glow (monochrome warm light, never neon) */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-[1200px] h-[420px] opacity-35"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(244, 242, 236, 0.12), transparent 72%)',
        }}
      />

      <Navbar
        activeSection={activeSection}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main className="flex-1 relative z-10">
        <HeroSection onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />

        <ProjectsSection onSelectProject={setSelectedProject} />

        <RecognitionSection
          onInspectCertificate={(src, title) => setMediaModal({ kind: 'image', src, title })}
          onOpenVideo={(embedUrl, title) => setMediaModal({ kind: 'video', embedUrl, title })}
        />

        <StackSection />

        <AboutSection
          onInspectMedia={(src, title) => setMediaModal({ kind: 'image', src, title })}
        />
      </main>

      <FooterSection onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />

      {/* Interactive Overlays */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onChangeProject={setSelectedProject}
        onInspectImage={(src, title) => setMediaModal({ kind: 'image', src, title })}
      />

      <MediaLightbox
        modal={mediaModal}
        onClose={() => setMediaModal({ kind: 'none' })}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
        onOpenVideo={(embedUrl, title) => setMediaModal({ kind: 'video', embedUrl, title })}
      />

      {/* Ephemeral Copy Confirmation Toast */}
      {emailCopied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#17171a] border border-[var(--accent-border)] shadow-2xl flex items-center gap-2 font-mono-tech text-xs text-[var(--text-primary)] animate-modal"
        >
          <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>Copied {PROFILE.email}</span>
        </div>
      )}
    </div>
  );
};

export default App;
