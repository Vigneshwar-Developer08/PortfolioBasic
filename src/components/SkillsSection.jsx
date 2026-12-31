import React from 'react';
import { Code2, Server, Cloud } from 'lucide-react';
import { portfolioData } from '../portfolioData.js';

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  deployment: Cloud,
};

export default function SkillsSection() {
  const { categories } = portfolioData.skills;
  const allSkills = categories.flatMap((category) =>
    category.skills.map((skill) => ({ name: skill.name, categoryId: category.id })),
  );

  return (
    <section id="skills" className="scroll-mt-20 border-b border-border bg-background py-14 sm:py-20">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-5 sm:px-6">
        <div className="flex max-w-[56ch] flex-col gap-2">
          <h2 className="font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-foreground sm:text-[36px]">
            Technologies and tools.
          </h2>
          <p className="text-[15px] leading-[1.65] text-text-secondary">
            Core technologies used across frontend interfaces, backend services, and deployment workflows.
          </p>
        </div>

        {/* Continuous marquee strip inspired by Stitch design */}
        <div
          className="marquee-wrapper relative overflow-hidden py-1"
          aria-label="Core technology overview"
        >
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent"
            aria-hidden="true"
          />
          <div className="marquee-track flex items-center gap-3">
            {[0, 1].map((loopIndex) => (
              <div
                key={loopIndex}
                aria-hidden={loopIndex === 1}
                className="flex shrink-0 items-center gap-3 pr-3"
              >
                {allSkills.map((item) => {
                  const Icon = CATEGORY_ICONS[item.categoryId] || Code2;
                  return (
                    <span
                      key={`${loopIndex}-${item.name}`}
                      className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-surface px-4 py-2"
                    >
                      <span
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary-soft text-primary"
                        aria-hidden="true"
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="whitespace-nowrap text-sm font-medium text-foreground">
                        {item.name}
                      </span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Grouped editorial list (no proficiency percentage bars) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <div
                key={category.id}
                className="flex flex-col gap-5 rounded-[14px] border border-border bg-surface p-6"
              >
                <div className="flex items-start gap-3 border-b border-border pb-4">
                  <span
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-primary-soft text-primary"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-semibold text-foreground">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                      {category.summary}
                    </p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="font-mono text-[13px] font-medium text-foreground">
                        {skill.name}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        {skill.desc}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
