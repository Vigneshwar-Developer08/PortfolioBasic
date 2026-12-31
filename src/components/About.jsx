import React from 'react';
import {
  MapPin,
  Layout,
  Server,
  Layers,
  Terminal,
  Briefcase,
  GraduationCap,
} from 'lucide-react';
import { portfolioData } from '../portfolioData.js';

const ICON_MAP = {
  layout: Layout,
  server: Server,
  layers: Layers,
  terminal: Terminal,
};

export default function About() {
  const { developer, meta, areasOfInterest, experiences, education } = portfolioData;

  return (
    <section id="about" className="scroll-mt-20 border-b border-border bg-background py-14 sm:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Section title & core facts */}
        <div className="flex flex-col gap-6 lg:col-span-4 lg:sticky lg:top-24">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-foreground sm:text-[36px]">
              A little about me.
            </h2>
            <p className="font-mono text-[13px] font-medium text-primary">
              {developer.role}
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-5 text-sm text-text-secondary">
            <div className="inline-flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{developer.contactLocation}</span>
            </div>
            <div className="inline-flex items-center gap-2.5">
              <GraduationCap className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                {developer.education.degree}, {developer.education.school}
              </span>
            </div>
          </div>

          <div className="rounded-[12px] border border-border bg-surface p-4">
            <p className="font-mono text-[11px] font-medium text-text-muted">Focus</p>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              {developer.availabilityNote}
            </p>
          </div>
        </div>

        {/* Right column: Editorial bio, interests, experience & education */}
        <div className="flex flex-col gap-10 lg:col-span-8">
          <div className="flex flex-col gap-4 max-w-[66ch]">
            <p className="text-[17px] leading-[1.65] text-foreground text-pretty">
              {meta.aboutLead}
            </p>
            <p className="text-[15px] leading-[1.7] text-text-secondary text-pretty">
              {meta.aboutText}
            </p>
          </div>

          {/* Areas of Interest */}
          <div className="border-t border-border pt-8">
            <h3 className="font-display text-[18px] font-semibold tracking-[-0.01em] text-foreground">
              Areas of interest
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {areasOfInterest.map((area) => {
                const Icon = ICON_MAP[area.icon] || Layout;
                return (
                  <li
                    key={area.id}
                    className="flex items-start gap-3.5 rounded-[12px] border border-border bg-surface p-4"
                  >
                    <span
                      className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-primary-soft text-primary"
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm font-medium text-foreground">{area.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        {area.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Experience Timeline */}
          <div className="border-t border-border pt-8">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary" aria-hidden="true" />
              <h3 className="font-display text-[18px] font-semibold tracking-[-0.01em] text-foreground">
                Experience
              </h3>
            </div>

            <ol className="mt-5 space-y-6 border-l border-border pl-5 sm:pl-6">
              {experiences.map((exp) => (
                <li key={exp.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-primary bg-surface"
                  />
                  <div className="rounded-[12px] border border-border bg-surface p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-[17px] font-semibold text-foreground">
                        {exp.role}
                      </h4>
                      <span className="font-mono text-xs text-text-muted tabular-nums">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-primary">{exp.company}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                      {exp.description}
                    </p>
                    {exp.techUsed?.length > 0 && (
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {exp.techUsed.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[6px] border border-border bg-surface-secondary px-2 py-0.5 font-mono text-[11px] text-on-surface-subtle"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Education */}
          <div className="border-t border-border pt-8">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
              <h3 className="font-display text-[18px] font-semibold tracking-[-0.01em] text-foreground">
                Education
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-[12px] border border-border bg-surface p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-[17px] font-semibold text-foreground">
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-xs text-text-muted tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-medium text-primary">{edu.institution}</span>
                    {edu.gpa && (
                      <span className="font-mono text-xs text-text-secondary">
                        GPA {edu.gpa}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {edu.description}
                  </p>
                  {edu.coursework?.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-[6px] border border-border bg-surface-secondary px-2 py-0.5 font-mono text-[11px] text-on-surface-subtle"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
