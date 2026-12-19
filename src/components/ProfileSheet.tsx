import React from 'react';
import { ArrowUpRight, Camera, Feather } from 'lucide-react';
import { EXTRACURRICULAR, PROFILE } from '../data/portfolioData';

interface ProfileSheetProps {
  onInspectMedia: (image: string, title: string) => void;
}

export const ProfileSheet: React.FC<ProfileSheetProps> = ({ onInspectMedia }) => {
  const languagesAndAi = [
    { name: 'Python', src: '/logos/python.svg' },
    { name: 'Dart', src: '/logos/dart.svg' },
    { name: 'Kotlin', src: '/logos/kotlin.svg' },
    { name: 'C++', src: '/logos/cpp.svg' },
    { name: 'PyTorch', src: '/logos/pytorch.svg' },
    { name: 'Gemini', src: '/logos/gemini.svg' },
    { name: 'Flutter', src: '/logos/flutter.svg' },
    { name: 'FastAPI', src: '/logos/fastapi.svg' },
  ];

  const devopsAndInfra = [
    { name: 'Docker', src: '/logos/docker.svg' },
    { name: 'Linux', src: '/logos/linux.svg' },
    { name: 'Git', src: '/logos/git.svg' },
    { name: 'Actions', src: '/logos/githubactions.svg' },
    { name: 'Nginx', src: '/logos/nginx.svg' },
    { name: 'Supabase', src: '/logos/supabase.svg' },
    { name: 'Neo4j', src: '/logos/neo4j.svg' },
    { name: 'React', src: '/logos/react.svg' },
  ];

  return (
    <section id="profile" className="w-full max-w-[1160px] mx-auto px-3 sm:px-6 pt-16 sm:pt-20 pb-16">
      <div className="matte-panel p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT COLUMN: Portrait + Hello! + Contact */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
            <div>
              <div className="w-40 h-40 rounded-2xl overflow-hidden bg-[#151515] border border-[var(--border-subtle)] mb-6">
                <img
                  src="/images/hero-portrait.jpg"
                  alt="Ronit Kumar"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="flex items-baseline gap-3 flex-wrap">
                <h2 className="font-display text-4xl font-bold tracking-tight">Hello!</h2>
                <div>
                  <div className="font-semibold text-base">I&apos;m {PROFILE.name}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    AI/ML, Flutter &amp; Backend Developer
                  </div>
                </div>
              </div>

              <p className="text-sm text-[var(--text-secondary)] mt-4 leading-relaxed">
                Computer Engineering undergraduate at <strong className="text-[var(--text-primary)]">AIT Pune</strong>.
                Building mobile apps in Flutter, AI/ML services in Python &amp; FastAPI, and expanding into DevOps,
                Docker containerization, Linux, and CI/CD pipelines.
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold mb-3">Contact</h3>
              <dl className="space-y-2 text-xs">
                <div className="flex gap-4">
                  <dt className="w-16 text-[var(--text-muted)] shrink-0">Email</dt>
                  <dd className="truncate">
                    <a href={`mailto:${PROFILE.email}`} className="hover:underline">
                      {PROFILE.email}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-16 text-[var(--text-muted)] shrink-0">GitHub</dt>
                  <dd>
                    <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:underline">
                      github.com/{PROFILE.githubHandle}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-16 text-[var(--text-muted)] shrink-0">LinkedIn</dt>
                  <dd>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                      linkedin.com/{PROFILE.linkedinHandle}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-16 text-[var(--text-muted)] shrink-0">X</dt>
                  <dd>
                    <a href={PROFILE.twitter} target="_blank" rel="noreferrer" className="hover:underline">
                      {PROFILE.twitterHandle}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* RIGHT 8 COLUMNS: Education, Milestones, Technical Stack & DevOps */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-6 space-y-7">
                <div>
                  <h3 className="font-display text-base font-semibold mb-3">Education</h3>
                  <div className="flex gap-4 text-sm">
                    <div className="w-24 font-mono-tech text-xs text-[var(--text-muted)] shrink-0 pt-0.5">
                      {PROFILE.education.period}
                    </div>
                    <div>
                      <div className="font-semibold">{PROFILE.education.institution}</div>
                      <div className="text-[var(--text-secondary)] mt-0.5 text-xs">
                        {PROFILE.education.degree}
                      </div>
                      <div className="font-mono-tech text-xs text-[var(--text-primary)] mt-1.5">
                        {PROFILE.education.sgpa}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold mb-3">Experience &amp; Competitions</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex gap-4">
                      <div className="w-24 font-mono-tech text-xs text-[var(--text-muted)] shrink-0 pt-0.5">
                        OCT 2026
                      </div>
                      <div>
                        <div className="font-semibold">TVS Credit E.P.I.C 8.0 · 1st Place</div>
                        <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                          National IT Challenge winner (60,000+ participants) · ₹1,00,000 + PPI
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-24 font-mono-tech text-xs text-[var(--text-muted)] shrink-0 pt-0.5">
                        SEP 2026
                      </div>
                      <div>
                        <div className="font-semibold">MUJ HackX 4.0 · Top 13 Finalist</div>
                        <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                          Team Kairox · Built PulseNet survival mesh network
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-24 font-mono-tech text-xs text-[var(--text-muted)] shrink-0 pt-0.5">
                        JAN 2026
                      </div>
                      <div>
                        <div className="font-semibold">CATALYST · 3rd Position</div>
                        <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                          Nature Club &amp; IIC · Army Institute of Technology, Pune
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Technical Stack + DevOps */}
              <div className="md:col-span-6 space-y-5">
                <div>
                  <h3 className="font-display text-base font-semibold mb-3">Languages, AI &amp; Mobile</h3>
                  <div className="grid grid-cols-4 gap-2.5">
                    {languagesAndAi.map((item) => (
                      <div key={item.name} className="flex flex-col items-center gap-1.5">
                        <div className="w-11 h-11 rounded-lg bg-[var(--bg-inset)] flex items-center justify-center p-2">
                          <img src={item.src} alt={item.name} className="w-6 h-6 object-contain" />
                        </div>
                        <span className="font-mono-tech text-[11px] text-[var(--text-muted)] text-center">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold mb-3">DevOps, Infra &amp; Data</h3>
                  <div className="grid grid-cols-4 gap-2.5">
                    {devopsAndInfra.map((item) => (
                      <div key={item.name} className="flex flex-col items-center gap-1.5">
                        <div className="w-11 h-11 rounded-lg bg-[var(--bg-inset)] flex items-center justify-center p-2">
                          <img src={item.src} alt={item.name} className="w-6 h-6 object-contain" />
                        </div>
                        <span className="font-mono-tech text-[11px] text-[var(--text-muted)] text-center">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Extracurricular Row — Flat Hairline Grid (No Nested Cards) */}
            <div className="pt-6 border-t border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)] mb-4">
                <Feather className="w-3.5 h-3.5" /> Extracurricular · Spoken Word &amp; Organizing
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
                {EXTRACURRICULAR.map((ext, idx) => (
                  <div
                    key={ext.id}
                    className={`flex flex-col justify-between gap-2 pt-4 sm:pt-0 ${
                      idx > 0 ? 'sm:pl-6' : ''
                    }`}
                  >
                    <div>
                      <div className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">
                        {ext.role} · {ext.org}
                      </div>
                      <div className="font-semibold text-sm mt-0.5">{ext.title}</div>
                      <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                        {ext.detail}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      {ext.link && (
                        <a
                          href={ext.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--text-primary)] hover:underline"
                        >
                          reverse9.tech <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onInspectMedia(ext.image, ext.caption)}
                        className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Camera className="w-3.5 h-3.5" /> Stage Photo
                      </button>
                      {ext.certImage && (
                        <button
                          type="button"
                          onClick={() => onInspectMedia(ext.certImage!, `${ext.title} Certificate`)}
                          className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          Certificate
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
