import React from 'react';
import { STACK } from '../data/portfolioData';
import { Section } from './Section';

export const Stack: React.FC = () => (
  <Section
    id="stack"
    title="Stack"
    note="What I actually reach for, listed plainly. Nothing here is on the list because a course mentioned it."
  >
    <div className="border-t border-[var(--rule)]">
      {STACK.map((group) => (
        <div
          key={group.label}
          className="grid grid-cols-1 gap-x-8 gap-y-2 border-b border-[var(--rule)] py-4 sm:grid-cols-12"
        >
          <div className="sm:col-span-3">
            <h3 className="label pt-0.5">{group.label}</h3>
          </div>
          <div className="sm:col-span-9">
            <p className="text-[15px] leading-[1.7] text-[var(--ink-soft)]">
              {group.items.map((item, i) => (
                <span key={item}>
                  {i > 0 && <span className="text-[var(--rule-strong)]"> · </span>}
                  {item}
                </span>
              ))}
            </p>
          </div>
        </div>
      ))}
    </div>
  </Section>
);
