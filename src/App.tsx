import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BentoHero } from './components/BentoHero';
import { ProjectShowcase } from './components/ProjectShowcase';
import { CredentialsSection } from './components/CredentialsSection';
import { ProfileSheet } from './components/ProfileSheet';

type ModalState = { kind: 'none' } | { kind: 'image'; src: string; title: string };

export const App: React.FC = () => {
  const [modal, setModal] = useState<ModalState>({ kind: 'none' });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal({ kind: 'none' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <main className="flex-1">
        <BentoHero />

        <ProjectShowcase
          onInspectImage={(src, title) => setModal({ kind: 'image', src, title })}
        />

        <CredentialsSection
          onInspectCertificate={(src, title) => setModal({ kind: 'image', src, title })}
        />

        <ProfileSheet
          onInspectMedia={(src, title) => setModal({ kind: 'image', src, title })}
        />
      </main>

      {modal.kind === 'image' && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModal({ kind: 'none' })}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-[#141414] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="font-mono-tech text-xs font-medium uppercase tracking-wider truncate">
                {modal.title}
              </div>
              <button
                type="button"
                onClick={() => setModal({ kind: 'none' })}
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-black flex justify-center">
              <img
                src={modal.src}
                alt={modal.title}
                className="max-h-[75vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
