import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Code2,
  Copy,
  FileText,
  Mail,
  Play,
  Search,
  User,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS, PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';

interface CommandAction {
  id: string;
  group: 'Projects' | 'Actions' | 'Sections' | 'Profiles';
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  onOpenVideo: (embedUrl: string, title: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
  onOpenVideo,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const projectActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      subtitle: p.awardBadge ?? p.categoryLabel,
      icon: <Code2 className="w-4 h-4" />,
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const quickActions: CommandAction[] = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume PDF',
        subtitle: 'View / download Ronit Kumar CV',
        icon: <FileText className="w-4 h-4" />,
        run: () => {
          onClose();
          window.open(PROFILE.resumeUrl, '_blank', 'noreferrer');
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        subtitle: PROFILE.email,
        icon: <Copy className="w-4 h-4" />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-tvs-video',
        group: 'Actions',
        label: 'Watch TVS Credit Felicitation',
        subtitle: 'National Winner · 1:14:38 timestamp',
        icon: <Play className="w-4 h-4" />,
        run: () => {
          onClose();
          onOpenVideo(PROFILE.felicitationEmbed, 'TVS Credit E.P.I.C 8.0 — Felicitation');
        },
      },
      {
        id: 'act-pulsenet-video',
        group: 'Actions',
        label: 'Watch PulseNet Demo',
        subtitle: 'Offline disaster-survival mesh network',
        icon: <Play className="w-4 h-4" />,
        run: () => {
          onClose();
          onOpenVideo('https://www.youtube.com/embed/SWFylELmyP4', 'PulseNet Demo Video');
        },
      },
    ];

    const sectionActions: CommandAction[] = [
      {
        id: 'sec-work',
        group: 'Sections',
        label: 'Jump to Selected Work',
        subtitle: 'Case studies & open-source repos',
        icon: <ArrowRight className="w-4 h-4" />,
        run: () => {
          onClose();
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'sec-recognition',
        group: 'Sections',
        label: 'Jump to Recognition',
        subtitle: `${ACHIEVEMENTS.length} awards & certificates`,
        icon: <Award className="w-4 h-4" />,
        run: () => {
          onClose();
          document.getElementById('recognition')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'sec-about',
        group: 'Sections',
        label: 'Jump to About & Stage',
        subtitle: 'AIT Pune academics & spoken word',
        icon: <User className="w-4 h-4" />,
        run: () => {
          onClose();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        label: 'Jump to Contact',
        subtitle: PROFILE.email,
        icon: <Mail className="w-4 h-4" />,
        run: () => {
          onClose();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
    ];

    const profileActions: CommandAction[] = [
      {
        id: 'prof-github',
        group: 'Profiles',
        label: 'Open GitHub',
        subtitle: `github.com/${PROFILE.githubHandle}`,
        icon: <ArrowRight className="w-4 h-4" />,
        run: () => {
          onClose();
          window.open(PROFILE.github, '_blank', 'noreferrer');
        },
      },
      {
        id: 'prof-linkedin',
        group: 'Profiles',
        label: 'Open LinkedIn',
        subtitle: PROFILE.linkedinHandle,
        icon: <ArrowRight className="w-4 h-4" />,
        run: () => {
          onClose();
          window.open(PROFILE.linkedin, '_blank', 'noreferrer');
        },
      },
    ];

    return [...projectActions, ...quickActions, ...sectionActions, ...profileActions];
  }, [onClose, onCopyEmail, onOpenVideo, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4 animate-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation palette"
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#111113] border border-[var(--border-strong)] shadow-2xl overflow-hidden animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-hairline)]">
          <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, demos, resume, or actions…"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[52vh] overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">
              No matches for “{query}”. Try “PulseNet”, “Resume”, or “Email”.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-white/[0.08] text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`shrink-0 ${
                        isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                        {item.label}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] truncate">{item.subtitle}</div>
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)] shrink-0">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] font-mono-tech text-[var(--text-muted)]">
          <span>↑↓ navigate · ↵ open</span>
          <span>esc to close</span>
        </div>
      </div>
    </div>
  );
};
