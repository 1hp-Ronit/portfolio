import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { RkMonogram } from './BrandIcons';

export const BentoHero: React.FC = () => {
  const [istClock, setIstClock] = useState<{ day: string; time: string }>({
    day: 'Saturday',
    time: '11:00',
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const day = new Intl.DateTimeFormat('en-IN', {
        weekday: 'long',
        timeZone: 'Asia/Kolkata',
      }).format(now);
      const time = new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Kolkata',
      }).format(now);
      setIstClock({ day, time });
    };
    updateClock();
    const id = setInterval(updateClock, 30_000);
    return () => clearInterval(id);
  }, []);

  const quickBuilds = [
    {
      name: 'PulseNet',
      sub: 'Demo',
      logo: '/logos/kotlin.svg',
      url: 'https://www.youtube.com/watch?v=SWFylELmyP4',
    },
    {
      name: 'Saksham',
      sub: 'Repo',
      logo: '/logos/python.svg',
      url: 'https://github.com/1hp-Ronit/SakshamEngine',
    },
    {
      name: 'Pothole',
      sub: 'Live',
      logo: '/logos/docker.svg',
      url: 'https://pothole-severity-detector.onrender.com/ui/',
    },
    {
      name: 'Veritas',
      sub: 'Demo',
      logo: '/logos/neo4j.svg',
      url: 'https://youtu.be/9rd503tHr6Q?si=D6avMMJRrL1PUc3U',
    },
  ];

  const dailyStack = [
    { name: 'Python', src: '/logos/python.svg' },
    { name: 'Flutter', src: '/logos/flutter.svg' },
    { name: 'FastAPI', src: '/logos/fastapi.svg' },
    { name: 'React', src: '/logos/react.svg' },
    { name: 'PyTorch', src: '/logos/pytorch.svg' },
    { name: 'Kotlin', src: '/logos/kotlin.svg' },
    { name: 'Docker', src: '/logos/docker.svg' },
    { name: 'Linux', src: '/logos/linux.svg' },
    { name: 'Git', src: '/logos/git.svg' },
    { name: 'GitHub Actions', src: '/logos/githubactions.svg' },
  ];

  return (
    <section aria-label="Overview" className="w-full max-w-[1160px] mx-auto px-3 sm:px-6 pt-6 sm:pt-10">
      <div className="bento-shell">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-[6px]">
          {/* TOP-LEFT LARGE INTRO CARD */}
          <div className="md:col-span-6 md:row-span-2 bento-card p-6 sm:p-8 flex flex-col justify-between min-h-[340px] sm:min-h-[410px]">
            <div className="flex items-start justify-between">
              <a
                href="#top"
                className="text-[var(--text-primary)] hover:opacity-75 transition-opacity"
                aria-label="Ronit Kumar"
              >
                <RkMonogram className="w-11 h-7" />
              </a>
              <div className="text-right font-mono-tech leading-tight">
                <div className="text-xs text-[var(--text-secondary)]">{istClock.day} · Pune</div>
                <div className="text-xl sm:text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                  {istClock.time}
                </div>
              </div>
            </div>

            <div className="my-6 sm:my-8">
              <h1 className="font-mono-tech text-xl sm:text-[26px] leading-[1.35] tracking-[-0.02em] font-medium uppercase text-[var(--text-primary)]">
                HELLO: I&apos;M {PROFILE.shortName}.
                <br />
                {PROFILE.roleLine1}
                <br />
                {PROFILE.roleLine2}
              </h1>
              <p className="mt-4 text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
                {PROFILE.introText}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 pt-3 border-t border-[var(--border-subtle)] font-mono-tech text-xs tracking-[0.06em] uppercase">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--text-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap"
              >
                GITHUB <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--text-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap"
              >
                LINKEDIN <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[var(--text-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap"
              >
                EMAIL <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
              <a
                href={PROFILE.twitter}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--text-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap"
              >
                X (TWITTER) <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>

          {/* TOP-CENTER PORTRAIT TILE */}
          <div className="md:col-span-3 bento-card bg-[#151515] min-h-[240px] sm:min-h-[255px] flex items-end justify-center overflow-hidden">
            <img
              src="/images/hero-portrait.jpg"
              alt="Ronit Kumar"
              className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-500 hover:scale-[1.06]"
            />
          </div>

          {/* TOP-RIGHT STACK: LOCATION + WORKS */}
          <div className="md:col-span-3 flex flex-col gap-[6px]">
            <div className="bento-card p-5 flex flex-col justify-between min-h-[115px]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[var(--text-secondary)]">Based in</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  title="Send email"
                  aria-label="Send email"
                  className="bento-arrow-btn !w-7 !h-7"
                >
                  <Plus className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="font-mono-tech text-xs font-medium tracking-wide uppercase text-[var(--text-primary)]">
                AIT PUNE · INDIA
              </div>
            </div>

            <a
              href="#projects"
              className="bento-card bento-interactive flex-1 min-h-[130px] p-5 flex flex-col justify-between"
            >
              <span className="text-xs text-[var(--text-secondary)]">Works</span>
              <div className="flex items-end justify-between gap-2">
                <span className="font-mono-tech text-sm uppercase font-medium text-[var(--text-primary)] leading-snug">
                  VIEW PROJECTS
                  <br />
                  &amp; DEMOS
                </span>
                <span className="bento-arrow-btn shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          </div>

          {/* MIDDLE-CENTER: SAY HELLO */}
          <a
            href={`mailto:${PROFILE.email}`}
            className="md:col-span-3 bento-card bento-interactive p-5 flex flex-col justify-between min-h-[148px]"
          >
            <span className="text-xs text-[var(--text-secondary)]">Say Hello</span>
            <div className="flex items-end justify-between gap-2 mt-3">
              <div className="font-mono-tech text-sm font-medium uppercase leading-snug text-[var(--text-primary)]">
                LET&apos;S WORK
                <br />
                TOGETHER
              </div>
              <span className="bento-arrow-btn shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </a>

          {/* MIDDLE-RIGHT: ABOUT + ACHIEVEMENTS */}
          <div className="md:col-span-3 flex flex-col gap-[6px]">
            <a
              href="#profile"
              className="bento-card bento-interactive p-4 sm:p-5 flex items-center justify-between flex-1"
            >
              <div>
                <span className="text-xs text-[var(--text-secondary)] block">About</span>
                <span className="font-mono-tech text-xs uppercase font-medium text-[var(--text-primary)]">
                  EDUCATION &amp; STACK
                </span>
              </div>
              <span className="bento-arrow-btn !w-8 !h-8">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>

            <a
              href="#achievements"
              className="bento-card bento-interactive p-4 sm:p-5 flex items-center justify-between flex-1"
            >
              <div>
                <span className="text-xs text-[var(--text-secondary)] block">Honors</span>
                <span className="font-mono-tech text-xs uppercase font-medium text-[var(--text-primary)]">
                  HACKATHON WINS
                </span>
              </div>
              <span className="bento-arrow-btn !w-8 !h-8">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>

          {/* BOTTOM-LEFT: FEATURED BUILDS WITH REAL LOGOS & DIRECT REDIRECTS */}
          <div className="md:col-span-4 bento-card p-5 flex flex-col justify-between min-h-[195px]">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs text-[var(--text-secondary)] block">Direct Links</span>
                <h2 className="font-mono-tech text-sm sm:text-base uppercase font-medium mt-1 leading-snug text-[var(--text-primary)]">
                  PROJECTS &amp; REDIRECTS
                </h2>
              </div>
              <a href="#projects" className="bento-arrow-btn" aria-label="Jump to projects">
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-4 gap-2 mt-4">
              {quickBuilds.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  title={`${item.name} — ${item.sub}`}
                  className="rounded-lg py-2.5 px-1.5 bg-[var(--bg-inset)] hover:bg-[#242422] transition-colors flex flex-col items-center text-center"
                >
                  <img src={item.logo} alt={item.name} className="w-6 h-6 object-contain" />
                  <span className="font-mono-tech text-[11px] text-[var(--text-primary)] mt-2 truncate w-full">
                    {item.name}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)] truncate w-full">
                    {item.sub}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* BOTTOM-CENTER: ACHIEVEMENTS SUMMARY */}
          <a
            href="#achievements"
            className="md:col-span-4 bento-card bento-interactive p-5 flex flex-col justify-between min-h-[195px]"
          >
            <div>
              <span className="text-xs text-[var(--text-secondary)] block">Competitions</span>
              <h2 className="font-mono-tech text-sm sm:text-base uppercase font-medium mt-1 leading-snug text-[var(--text-primary)]">
                RECOGNITION &amp; CERTIFICATES
              </h2>
              <div className="mt-4 space-y-2 font-mono-tech text-xs text-[var(--text-secondary)]">
                <div className="flex justify-between gap-2">
                  <span>TVS Credit E.P.I.C 8.0</span>
                  <span className="text-[var(--text-primary)] shrink-0">1ST PLACE</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>MUJ HackX 4.0</span>
                  <span className="text-[var(--text-primary)] shrink-0">TOP 13</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>CATALYST · AIT Pune</span>
                  <span className="text-[var(--text-primary)] shrink-0">3RD PLACE</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center mt-3">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                VIEW CERTIFICATES
              </span>
              <span className="bento-arrow-btn">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </a>

          {/* BOTTOM-RIGHT: MY DAILY STACK (REAL FETCHED LOGOS + DEVOPS) */}
          <div className="md:col-span-4 bento-card p-5 flex flex-col justify-between min-h-[195px]">
            <div>
              <span className="text-xs text-[var(--text-secondary)] block">Tools I Use</span>
              <h2 className="font-mono-tech text-sm sm:text-base uppercase font-medium mt-1 text-[var(--text-primary)]">
                MY DAILY STACK
              </h2>
            </div>

            <div className="grid grid-cols-5 gap-2 mt-4">
              {dailyStack.map((tool) => (
                <div
                  key={tool.name}
                  title={tool.name}
                  className="aspect-square rounded-lg bg-[var(--bg-inset)] flex items-center justify-center p-2 hover:bg-[#242422] transition-colors"
                >
                  <img src={tool.src} alt={tool.name} className="w-6 h-6 object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
