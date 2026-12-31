import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowDown,
  FileText,
  Terminal,
  Code2,
  GitCommitHorizontal,
  Network,
  Layers,
  Cpu,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../portfolioData.js';

const WORKSPACE_SLIDES = [
  {
    id: 'terminal',
    windowTitle: 'terminal · bash',
    kind: 'terminal',
    heading: 'Development Workflow',
    subtitle: '~/workspace/portfolio',
    badge: 'ready',
    icon: Terminal,
    render: () => (
      <div className="rounded-[10px] border border-border bg-background p-4 font-mono text-xs leading-6 text-foreground">
        <div>
          <span className="text-primary">$</span> ls -la src/
        </div>
        <div className="text-text-secondary">components/  assets/  lib/  portfolioData.js</div>
        <div>
          <span className="text-primary">$</span> npm run build
        </div>
        <div className="text-on-primary-soft">vite build · production bundle ready</div>
        <div className="mt-1 flex items-center gap-1.5">
          <span className="text-primary">$</span>
          <span className="inline-block h-3.5 w-2 bg-primary/70" aria-hidden="true" />
        </div>
      </div>
    ),
  },
  {
    id: 'code',
    windowTitle: 'src / paymentRouter.js',
    kind: 'code',
    heading: 'API Route Structure',
    subtitle: 'Express · Stripe Checkout Proxy',
    badge: 'Node.js',
    icon: Code2,
    render: () => (
      <div className="rounded-[10px] border border-border bg-background p-4 font-mono text-xs leading-6 overflow-x-auto">
        <div className="flex gap-3">
          <span className="select-none text-text-muted">01</span>
          <span className="text-foreground">
            <span className="text-primary">router.post</span>(&apos;/charge&apos;, async (req, res) =&gt; {'{'}
          </span>
        </div>
        <div className="flex gap-3">
          <span className="select-none text-text-muted">02</span>
          <span className="pl-3 text-on-surface-subtle">
            const {'{'} amount, currency {'}'} = req.body;
          </span>
        </div>
        <div className="flex gap-3">
          <span className="select-none text-text-muted">03</span>
          <span className="pl-3 text-on-surface-subtle">
            const intent = await stripe.paymentIntents.create({'{'} amount, currency {'}'});
          </span>
        </div>
        <div className="flex gap-3">
          <span className="select-none text-text-muted">04</span>
          <span className="pl-3 text-foreground">
            res.json({'{'} clientSecret: intent.client_secret {'}'});
          </span>
        </div>
        <div className="flex gap-3">
          <span className="select-none text-text-muted">05</span>
          <span className="text-foreground">{'}'});</span>
        </div>
      </div>
    ),
  },
  {
    id: 'architecture',
    windowTitle: 'architecture · data flow',
    kind: 'diagram',
    heading: 'System Flow',
    subtitle: 'Client, API & Real-Time Channels',
    badge: 'Full Stack',
    icon: Network,
    render: () => (
      <div className="flex flex-col gap-2.5 rounded-[10px] border border-border bg-background p-4">
        <div className="grid grid-cols-1 gap-2 text-center sm:grid-cols-3">
          <div className="rounded-[8px] border border-border bg-surface px-2 py-2.5">
            <div className="font-mono text-xs font-medium text-primary">Client UI</div>
            <div className="mt-0.5 font-mono text-[11px] text-text-secondary">React / Next.js</div>
          </div>
          <div className="rounded-[8px] border border-primary/20 bg-primary-soft px-2 py-2.5">
            <div className="font-mono text-xs font-medium text-on-primary-soft">API Layer</div>
            <div className="mt-0.5 font-mono text-[11px] text-on-primary-soft/90">Express / Auth</div>
          </div>
          <div className="rounded-[8px] border border-border bg-surface px-2 py-2.5">
            <div className="font-mono text-xs font-medium text-foreground">Services</div>
            <div className="mt-0.5 font-mono text-[11px] text-text-secondary">REST / Sockets</div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 text-center sm:grid-cols-2">
          <div className="rounded-[8px] border border-border bg-surface-secondary px-2 py-2.5 font-mono text-[11px] text-on-surface-subtle">
            MongoDB / PostgreSQL
          </div>
          <div className="rounded-[8px] border border-border bg-surface px-2 py-2.5 font-mono text-[11px] text-foreground">
            Ollama / Google API
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'agents',
    windowTitle: 'ollama · agent stream',
    kind: 'ai',
    heading: 'Multi-Agent Workflow',
    subtitle: 'Node.js · WebSockets · Ollama',
    badge: 'local',
    icon: Cpu,
    render: () => (
      <div className="rounded-[10px] border border-border bg-background p-4 font-mono text-xs leading-6 text-foreground">
        <div>
          <span className="text-primary">[channel]</span> socket connected · proposal queued
        </div>
        <div className="text-text-secondary">[review] broadcasting diff to agent workers</div>
        <div className="text-text-secondary">[model] Ollama + Google API integration ready</div>
        <div className="text-on-primary-soft">[status] pending_eval -&gt; awaiting review</div>
      </div>
    ),
  },
  {
    id: 'git',
    windowTitle: 'git · workflow',
    kind: 'git',
    heading: 'Version Control Hygiene',
    subtitle: 'Clean commits · focused changes',
    badge: 'branch',
    icon: GitCommitHorizontal,
    render: () => (
      <div className="flex flex-col gap-2">
        {[
          { label: 'feat: apply Refined Indigo design tokens', tag: 'ui' },
          { label: 'fix: keyboard focus & print-only resume sheet', tag: 'a11y' },
          { label: 'refactor: align per-project stack metadata', tag: 'data' },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-3 rounded-[8px] border border-border bg-background px-3 py-2.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span className="truncate font-mono text-xs text-foreground">{item.label}</span>
            </div>
            <span className="shrink-0 rounded-[6px] border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-text-secondary">
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'tokens',
    windowTitle: 'design · tokens.css',
    kind: 'system',
    heading: 'Editorial Design System',
    subtitle: 'Manrope · Inter · IBM Plex Mono',
    badge: 'light',
    icon: Layers,
    render: () => (
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {[
          { name: 'background', value: '#F7F7F5', swatch: 'bg-background border border-border' },
          { name: 'surface', value: '#FFFFFF', swatch: 'bg-surface border border-border' },
          { name: 'foreground', value: '#1C1F2A', swatch: 'bg-foreground' },
          { name: 'primary', value: '#4E5CC8', swatch: 'bg-primary' },
        ].map((token) => (
          <div
            key={token.name}
            className="flex items-center gap-2.5 rounded-[8px] border border-border bg-background p-2.5"
          >
            <span className={`h-5 w-5 shrink-0 rounded-[5px] ${token.swatch}`} aria-hidden="true" />
            <div className="min-w-0">
              <div className="truncate font-mono text-xs font-medium text-foreground">{token.name}</div>
              <div className="font-mono text-[11px] text-text-secondary">{token.value}</div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'accessibility',
    windowTitle: 'audit · checklist',
    kind: 'quality',
    heading: 'Accessibility & Quality',
    subtitle: 'Semantic HTML · Contrast · Motion',
    badge: 'WCAG',
    icon: CheckCircle2,
    render: () => (
      <div className="flex flex-col gap-2 rounded-[10px] border border-border bg-background p-4 font-mono text-xs leading-6 text-foreground">
        <div>Semantic buttons, labels, and landmarks</div>
        <div className="text-text-secondary">Keyboard focus rings and modal escape handling</div>
        <div className="text-text-secondary">Reduced-motion preference respected</div>
        <div className="text-on-primary-soft">Responsive from 360px to 1440px</div>
      </div>
    ),
  },
];

export default function Hero({ onNavigate, onOpenResume }) {
  const { developer, meta } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback((nextIndex) => {
    setActiveSlide((nextIndex + WORKSPACE_SLIDES.length) % WORKSPACE_SLIDES.length);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % WORKSPACE_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const current = WORKSPACE_SLIDES[activeSlide];

  return (
    <section
      id="home"
      className="scroll-mt-20 border-b border-border bg-surface py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Positioning */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col gap-6 lg:col-span-6"
        >
          <div className="flex flex-col gap-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface-secondary px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span className="text-xs font-medium text-on-surface-subtle">
                Hello, I&apos;m {developer.fullName}
              </span>
            </div>

            <h1 className="font-display text-[32px] font-bold leading-[1.16] tracking-[-0.025em] text-foreground sm:text-[42px] lg:text-[52px] text-balance">
              {meta.heroHeadline}
            </h1>

            <p className="max-w-[54ch] text-[15px] leading-[1.68] text-text-secondary sm:text-[17px] text-pretty">
              {meta.siteDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('projects');
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover"
            >
              <span>View Projects</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface-secondary"
            >
              <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Preview Resume</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 font-mono text-xs text-text-muted">
            <span>{developer.role}</span>
            <span aria-hidden="true" className="text-border-strong">·</span>
            <span>{developer.contactLocation}</span>
          </div>
        </motion.div>

        {/* Right Column: Interactive Engineering Workspace Frame */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-6"
        >
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Engineering workspace highlights"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') goToSlide(activeSlide - 1);
              if (event.key === 'ArrowRight') goToSlide(activeSlide + 1);
            }}
            className="relative overflow-hidden rounded-[20px] border border-border bg-background p-4 sm:p-6"
          >
            {/* Subtle architectural grid pattern */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full text-border"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="editorial-studio-grid"
                  width="32"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.75"
                    strokeOpacity="0.6"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#editorial-studio-grid)" />
            </svg>

            <div className="relative overflow-hidden rounded-[14px] border border-border bg-surface">
              {/* Minimal window chrome */}
              <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-secondary px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  </div>
                  <span className="truncate font-mono text-xs text-on-surface-subtle">
                    {current.windowTitle}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-text-muted">
                  {current.kind}
                </span>
              </div>

              {/* Crossfade stage */}
              <div className="hero-slides-stage min-h-[228px]">
                {WORKSPACE_SLIDES.map((slide, index) => {
                  const Icon = slide.icon;
                  const isActive = index === activeSlide;
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`hero-slide flex flex-col justify-between gap-4 p-4 sm:p-6 ${
                        isActive ? 'is-active' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-primary-soft text-primary"
                            aria-hidden="true"
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-medium text-foreground">
                              {slide.heading}
                            </div>
                            <div className="truncate font-mono text-[11px] text-text-secondary">
                              {slide.subtitle}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-primary-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-on-primary-soft">
                          {slide.badge}
                        </span>
                      </div>

                      {slide.render()}
                    </div>
                  );
                })}
              </div>

              {/* Subtle slide controls */}
              <div className="flex items-center justify-between gap-3 border-t border-border bg-surface px-4 py-2.5">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose workspace slide">
                  {WORKSPACE_SLIDES.map((slide, index) => {
                    const isActive = index === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show ${slide.heading}`}
                        onClick={() => goToSlide(index)}
                        className={`h-1.5 cursor-pointer rounded-full transition-all duration-150 ${
                          isActive ? 'w-5 bg-primary' : 'w-1.5 bg-border-strong hover:bg-muted-text'
                        }`}
                      />
                    );
                  })}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Previous highlight"
                    onClick={() => goToSlide(activeSlide - 1)}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] text-text-secondary transition-colors hover:bg-surface-secondary hover:text-foreground"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next highlight"
                    onClick={() => goToSlide(activeSlide + 1)}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] text-text-secondary transition-colors hover:bg-surface-secondary hover:text-foreground"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
