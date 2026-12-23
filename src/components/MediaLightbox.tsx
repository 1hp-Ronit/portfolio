import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export type MediaModalState =
  | { kind: 'none' }
  | { kind: 'image'; src: string; title: string }
  | { kind: 'video'; embedUrl: string; title: string };

interface MediaLightboxProps {
  modal: MediaModalState;
  onClose: () => void;
}

export const MediaLightbox: React.FC<MediaLightboxProps> = ({ modal, onClose }) => {
  useEffect(() => {
    if (modal.kind === 'none') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [modal.kind, onClose]);

  if (modal.kind === 'none') return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={modal.title}
    >
      <div
        className={`w-full rounded-2xl bg-[#111113] border border-[var(--border-strong)] overflow-hidden shadow-2xl animate-modal ${
          modal.kind === 'video' ? 'max-w-4xl' : 'max-w-3xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-[var(--border-hairline)] flex items-center justify-between gap-3">
          <div className="font-mono-tech text-xs font-medium text-[var(--text-primary)] truncate">
            {modal.title}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.08] cursor-pointer"
            aria-label="Close viewer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {modal.kind === 'image' ? (
          <div className="p-4 sm:p-6 bg-[#09090b] flex justify-center">
            <img
              src={modal.src}
              alt={modal.title}
              className="max-h-[78vh] w-auto rounded-lg object-contain"
            />
          </div>
        ) : (
          <div className="aspect-video w-full bg-black">
            <iframe
              className="w-full h-full"
              src={`${modal.embedUrl}${modal.embedUrl.includes('?') ? '&' : '?'}autoplay=1`}
              title={modal.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </div>
    </div>
  );
};
