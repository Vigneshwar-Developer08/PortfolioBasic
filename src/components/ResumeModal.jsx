import React, { useEffect, useRef } from 'react';
import { FileText, Printer, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { portfolioData } from '../portfolioData.js';

export default function ResumeModal({ isOpen, onClose }) {
  const { developer, experiences, education, skills, projects } = portfolioData;
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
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
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  const allSkills = skills.categories.flatMap((category) =>
    category.skills.map((skill) => skill.name),
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-[2px]"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[16px] border border-border bg-surface shadow-[0_24px_48px_-12px_rgba(28,31,42,0.2)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border bg-surface px-5 py-4 sm:px-6 print:hidden">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-primary-soft text-primary">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 id="resume-modal-title" className="font-display text-[15px] font-semibold text-foreground truncate">
                    Resume Preview
                  </h2>
                  <p className="font-mono text-xs text-text-muted truncate">{developer.cvFilename}</p>
                </div>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-border bg-surface text-text-secondary transition-colors hover:bg-surface-secondary hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-background p-4 sm:p-6">
              <article
                id="resume-print-sheet"
                className="mx-auto max-w-2xl rounded-[12px] border border-border bg-surface p-6 sm:p-10 text-foreground"
              >
                <header className="border-b border-border pb-5">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-foreground">
                    {developer.fullName}
                  </h3>
                  <p className="mt-1 font-mono text-sm font-medium text-primary">
                    {developer.role}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-secondary">
                    <span>{developer.email}</span>
                    <span>{developer.contactLocation}</span>
                    {developer.socials.github && (
                      <span>{developer.socials.github.replace('https://', '')}</span>
                    )}
                  </div>
                </header>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12">
                  <div className="space-y-6 sm:col-span-4">
                    <section aria-label="Technical skills">
                      <h4 className="border-b border-border pb-1.5 font-mono text-xs font-medium text-foreground">
                        Skills
                      </h4>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {allSkills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-[6px] border border-border bg-surface-secondary px-2 py-0.5 font-mono text-[11px] text-on-surface-subtle"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </section>

                    {education.map((edu) => (
                      <section key={edu.id} aria-label="Education">
                        <h4 className="border-b border-border pb-1.5 font-mono text-xs font-medium text-foreground">
                          Education
                        </h4>
                        <p className="mt-2.5 text-sm font-semibold text-foreground">{edu.degree}</p>
                        <p className="text-xs text-text-secondary">{edu.institution}</p>
                        <p className="mt-1 font-mono text-[11px] text-text-muted">
                          {edu.period} · GPA {edu.gpa}
                        </p>
                      </section>
                    ))}
                  </div>

                  <div className="space-y-6 sm:col-span-8">
                    <section aria-label="Experience">
                      <h4 className="border-b border-border pb-1.5 font-mono text-xs font-medium text-foreground">
                        Experience
                      </h4>
                      <div className="mt-3 space-y-4">
                        {experiences.map((exp) => (
                          <div key={exp.id}>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="text-sm font-semibold text-foreground">{exp.role}</span>
                              <span className="font-mono text-[11px] text-text-muted">{exp.period}</span>
                            </div>
                            <p className="text-xs font-medium text-primary">{exp.company}</p>
                            <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                              {exp.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section aria-label="Selected projects">
                      <h4 className="border-b border-border pb-1.5 font-mono text-xs font-medium text-foreground">
                        Selected Projects
                      </h4>
                      <div className="mt-3 space-y-3">
                        {projects.map((project) => (
                          <div key={project.id}>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="text-sm font-semibold text-foreground">{project.title}</span>
                              <span className="font-mono text-[11px] text-text-muted">
                                {project.tags.join(' · ')}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                              {project.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              </article>
            </div>

            <div className="flex flex-col gap-3 border-t border-border bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 print:hidden">
              <p className="text-xs text-text-secondary">
                Prints only the formatted resume sheet above.
              </p>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
