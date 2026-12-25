import React from 'react';
import { Modal } from './Modal';

export type MediaState =
  | { kind: 'none' }
  | { kind: 'image'; src: string; title: string }
  | { kind: 'video'; url: string; title: string };

/** Turn any YouTube URL shape into an embeddable player URL. */
export const toEmbedUrl = (url: string): string => {
  const patterns = [
    /youtu\.be\/([\w-]{6,})/,
    /youtube\.com\/live\/([\w-]{6,})/,
    /youtube\.com\/watch\?v=([\w-]{6,})/,
    /youtube\.com\/embed\/([\w-]{6,})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0`;
  }
  return url;
};

interface MediaViewerProps {
  media: MediaState;
  onClose: () => void;
}

export const MediaViewer: React.FC<MediaViewerProps> = ({ media, onClose }) => {
  if (media.kind === 'none') return null;

  return (
    <Modal label={media.title} onClose={onClose} width="wide">
      {media.kind === 'image' ? (
        <div className="bg-[var(--paper-2)] p-3 sm:p-5">
          <img
            src={media.src}
            alt={media.title}
            className="mx-auto block max-h-[76vh] w-auto max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="aspect-video w-full bg-black">
          <iframe
            src={toEmbedUrl(media.url)}
            title={media.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      )}
      <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <p className="text-[13px] text-[var(--muted)]">{media.title}</p>
        <a
          href={media.kind === 'image' ? media.src : media.url}
          target="_blank"
          rel="noreferrer"
          className="mono link shrink-0 text-[11px] uppercase tracking-[0.08em]"
        >
          Open original
        </a>
      </div>
    </Modal>
  );
};
