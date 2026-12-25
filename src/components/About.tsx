import React from 'react';
import { EDUCATION, STAGE } from '../data/portfolioData';
import { Section } from './Section';

interface AboutProps {
  onOpenImage: (media: { kind: 'image'; src: string; title: string }) => void;
}

export const About: React.FC<AboutProps> = ({ onOpenImage }) => (
  <Section
    id="about"
    title="About"
    note="Where the engineering comes from, and what I do when I am not at a terminal."
  >
    <div className="grid grid-cols-1 gap-10 sm:grid-cols-12 sm:gap-10">
      <div className="sm:col-span-7">
        <p className="body-text max-w-[60ch] text-[1.0625rem]">
          I am in my second year of Computer Engineering at Army Institute of Technology, Pune. Most
          of what I know came from building the projects above rather than from a syllabus: why a radio
          that scans constantly will flatten the phone that needs it most, why a model that scores
          well can still be useless if nobody can explain the score, and how much of a system you
          have to test before a demo stops being a gamble.
        </p>
        <p className="body-text mt-4 max-w-[60ch]">
          Outside the terminal I write and perform spoken word. I co-organised ReVerse, AIT’s annual
          poetry slam, and it taught me the same thing engineering did: an audience can tell within
          seconds whether you actually have something to say.
        </p>

        <div className="mt-9">
          <h3 className="label border-b border-[var(--rule)] pb-2">Education</h3>
          <dl className="mt-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-[var(--rule)] py-3">
              <dt className="text-[15px] text-[var(--ink)]">{EDUCATION.institution}</dt>
              <dd className="mono text-[11.5px] text-[var(--muted)]">{EDUCATION.period}</dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-[var(--rule)] py-3">
              <dt className="text-[15px] text-[var(--ink)]">{EDUCATION.degree}</dt>
              <dd className="mono text-[11.5px] text-[var(--muted)]">
                {EDUCATION.average} SGPA average
              </dd>
            </div>
          </dl>

          <div className="mt-4 grid grid-cols-3 gap-4">
            {EDUCATION.semesters.map((semester) => (
              <div key={semester.label} className="border-t border-[var(--rule-strong)] pt-2">
                <p className="mono text-[1.35rem] leading-none text-[var(--ink)]">
                  {semester.value.toFixed(2)}
                </p>
                <p className="label mt-1.5">{semester.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sm:col-span-5">
        <div className="space-y-8">
          {STAGE.map((item) => (
            <figure key={item.id}>
              <button
                type="button"
                onClick={() => onOpenImage({ kind: 'image', src: item.image, title: item.title })}
                className="group block w-full border border-[var(--rule)] bg-[var(--paper-2)] p-1.5"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`block aspect-[4/3] w-full object-cover ${item.imagePosition} transition-opacity group-hover:opacity-90`}
                />
              </button>
              <figcaption className="mt-3">
                <p className="label">{item.role}</p>
                <h3 className="mt-1.5 text-[15px] font-medium text-[var(--ink)]">{item.title}</h3>
                <p className="mono mt-1 text-[11px] text-[var(--muted)]">{item.org}</p>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[var(--muted)]">{item.detail}</p>
                <div className="mt-2 flex flex-wrap gap-4">
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mono link text-[11px]"
                    >
                      {item.link.label}
                    </a>
                  )}
                  {item.certificate && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenImage({
                          kind: 'image',
                          src: item.certificate!,
                          title: `${item.title} certificate`,
                        })
                      }
                      className="mono link text-[11px]"
                    >
                      Certificate
                    </button>
                  )}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  </Section>
);
