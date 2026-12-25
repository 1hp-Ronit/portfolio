import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  label: string;
  onClose: () => void;
  children: React.ReactNode;
  width?: 'narrow' | 'wide';
}

/**
 * One overlay primitive for both the case-study sheet and the media viewer.
 * Esc closes, background scroll is locked, focus moves in and returns on exit.
 */
export const Modal: React.FC<ModalProps> = ({ label, onClose, children, width = 'wide' }) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="veil veil-in fixed inset-0 z-50 overflow-y-auto overscroll-contain px-3 py-6 sm:px-6 sm:py-10"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        tabIndex={-1}
        aria-modal="true"
        aria-label={label}
        className={`sheet-in relative mx-auto w-full bg-[var(--paper)] outline-none ${
          width === 'wide' ? 'max-w-[900px]' : 'max-w-[720px]'
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--rule)] bg-[var(--paper)] px-5 py-3 sm:px-8">
          <span className="label truncate">{label}</span>
          <button
            type="button"
            onClick={onClose}
            className="mono inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            Close <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
