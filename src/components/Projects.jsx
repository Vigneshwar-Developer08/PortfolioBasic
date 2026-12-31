import React, { useState } from 'react';
import { ArrowRight, Code2, ExternalLink, Github, ShoppingBag } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import ProjectShowcaseModal from './ProjectShowcaseModal.jsx';
import { portfolioData } from '../portfolioData.js';

function EcommercePlaceholder() {
  return (
    <div
      className="flex h-full min-h-[240px] flex-col justify-between rounded-[12px] border border-border bg-surface p-5"
      aria-label="Placeholder preview for MERN E-Commerce (actual screenshot pending)"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-primary-soft text-primary"
            aria-hidden="true"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
          </span>
          <span className="truncate font-mono text-xs text-foreground">
            MERN E-Commerce · Flow Schematic
          </span>
        </div>
        <span className="shrink-0 rounded-full border border-border bg-surface-secondary px-2 py-0.5 font-mono text-[10px] text-text-secondary">
          Placeholder
        </span>
      </div>

      {/* Clean architectural wireframe — clearly labeled placeholder, not a fake screenshot */}
      <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="flex flex-col gap-2.5 rounded-[10px] border border-border bg-background p-3.5 sm:col-span-7">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-text-secondary">Catalog & Cart</span>
            <span className="font-mono text-[10px] text-primary">Redux state</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-[6px] border border-border bg-surface p-2.5">
              <div className="h-2 w-10 rounded bg-border-strong" />
              <div className="mt-2 h-1.5 w-14 rounded bg-border" />
            </div>
            <div className="rounded-[6px] border border-border bg-surface p-2.5">
              <div className="h-2 w-12 rounded bg-border-strong" />
              <div className="mt-2 h-1.5 w-10 rounded bg-border" />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-[6px] border border-border bg-surface px-2.5 py-2">
            <div className="h-1.5 w-16 rounded bg-border-strong" />
            <div className="h-1.5 w-8 rounded bg-primary/40" />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 rounded-[10px] border border-primary/20 bg-primary-soft/50 p-3.5 sm:col-span-5">
          <span className="font-mono text-[11px] font-medium text-on-primary-soft">
            Checkout Flow
          </span>
          <div className="space-y-1.5 font-mono text-[10px] text-on-primary-soft/85">
            <div className="rounded-[5px] bg-surface/90 px-2 py-1 border border-border">1. Cart items</div>
            <div className="rounded-[5px] bg-surface/90 px-2 py-1 border border-border">2. Payment intent</div>
            <div className="rounded-[5px] bg-surface/90 px-2 py-1 border border-border">3. Order status</div>
          </div>
        </div>
      </div>

      <p className="font-mono text-[11px] text-text-muted">
        Architectural placeholder — real project screenshot not yet provided.
      </p>
    </div>
  );
}

export default function Projects() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalViewMode, setModalViewMode] = useState('demo');
  const prefersReducedMotion = useReducedMotion();

  const filters = ['All', ...new Set(projects.map((project) => project.filterGroup))];
  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.filterGroup === activeFilter);

  const featuredProject = filteredProjects[0];
  const secondaryProjects = filteredProjects.slice(1);

  const openModal = (project, mode) => {
    setSelectedProject(project);
    setModalViewMode(mode);
  };

  return (
    <section id="projects" className="scroll-mt-20 border-b border-border bg-surface py-14 sm:py-20">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-5 sm:px-6">
        {/* Header + Filter Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-[56ch] flex-col gap-2">
            <h2 className="font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-foreground sm:text-[36px]">
              Selected projects.
            </h2>
            <p className="text-[15px] leading-[1.65] text-text-secondary">
              Three projects covering full-stack commerce, multi-agent AI tooling, and 2D/3D spatial visualization. Open any project to inspect its blueprint or interactive preview.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] cursor-pointer rounded-[10px] px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-primary-soft text-on-primary-soft border border-primary/20'
                      : 'bg-surface-secondary text-on-surface-subtle border border-border hover:text-foreground hover:border-border-strong'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Project Layout */}
        {featuredProject && (
          <motion.article
            key={featuredProject.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
            className="grid grid-cols-1 items-center gap-8 rounded-[16px] border border-border bg-background p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 transition-colors duration-150 hover:border-border-strong"
          >
            <div className="flex flex-col gap-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-text-secondary">
                  {featuredProject.category}
                </span>
                <span className="rounded-full bg-primary-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-on-primary-soft">
                  {featuredProject.status}
                </span>
              </div>

              <h3 className="font-display text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-foreground">
                {featuredProject.title}
              </h3>

              <p className="text-[15px] leading-[1.68] text-text-secondary text-pretty">
                {featuredProject.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[6px] border border-border bg-surface px-2.5 py-1 font-mono text-xs text-on-surface-subtle"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => openModal(featuredProject, 'demo')}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openModal(featuredProject, 'code')}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[10px] border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface-secondary"
                >
                  <Code2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Source Blueprint</span>
                </button>
                {featuredProject.githubUrl && (
                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-border bg-surface px-3.5 py-2 text-sm font-medium text-foreground hover:border-border-strong"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Repo</span>
                  </a>
                )}
                {featuredProject.liveUrl && (
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-border bg-surface px-3.5 py-2 text-sm font-medium text-foreground hover:border-border-strong"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              {featuredProject.image ? (
                <div className="overflow-hidden rounded-[12px] border border-border bg-surface">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.imageAlt}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
              ) : (
                <EcommercePlaceholder />
              )}
            </div>
          </motion.article>
        )}

        {/* Secondary Project Pair */}
        {secondaryProjects.length > 0 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {secondaryProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.06, ease: [0.2, 0, 0, 1] }}
                className="flex h-full flex-col justify-between gap-6 rounded-[16px] border border-border bg-background p-5 sm:p-6 transition-colors duration-150 hover:border-border-strong"
              >
                <div className="flex flex-col gap-4">
                  <div className="overflow-hidden rounded-[12px] border border-border bg-surface">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.015]"
                      />
                    ) : (
                      <EcommercePlaceholder />
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <span className="font-mono text-xs text-text-secondary">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display text-[22px] font-semibold leading-[1.3] tracking-[-0.015em] text-foreground">
                    {project.title}
                  </h3>

                  <p className="text-[15px] leading-[1.65] text-text-secondary text-pretty">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[6px] border border-border bg-surface px-2.5 py-1 font-mono text-xs text-on-surface-subtle"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => openModal(project, 'demo')}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-border bg-surface px-4 py-2 text-sm font-medium text-primary transition-colors duration-150 hover:border-primary hover:bg-primary-soft"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal(project, 'code')}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-border bg-surface px-3.5 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface-secondary"
                  >
                    <Code2 className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                    <span>Blueprint</span>
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-border bg-surface px-3.5 py-2 text-sm font-medium text-foreground hover:border-border-strong"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Repo</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-border bg-surface px-3.5 py-2 text-sm font-medium text-foreground hover:border-border-strong"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <ProjectShowcaseModal
          project={selectedProject}
          viewMode={modalViewMode}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
