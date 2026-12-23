import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

export const StackSection: React.FC = () => {
  return (
    <section
      id="stack"
      className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-24 sm:pt-32 scroll-mt-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
            Toolkit &amp; Craft
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2.5 max-w-[56ch]">
            Grouped by the systems I ship — hover any tool to light it up in its native palette.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-b border-[var(--border-hairline)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
        {SKILL_GROUPS.map((group) => (
          <div key={group.id} className="py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                {group.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                {group.description}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {group.items.map((tool) => (
                <div
                  key={tool.name}
                  className="stack-item group rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] p-3 flex flex-col items-center justify-center gap-2 transition-colors"
                >
                  <img
                    src={tool.src}
                    alt={tool.name}
                    className="stack-icon w-6 h-6 object-contain"
                  />
                  <span className="font-mono-tech text-[11px] text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
