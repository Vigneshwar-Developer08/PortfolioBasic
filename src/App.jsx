import React, { useState, useEffect, useCallback } from 'react';
import {
  Home,
  User,
  Briefcase,
  Layers,
  Mail,
  Github,
  Linkedin,
  ArrowUp,
} from 'lucide-react';
import { MotionConfig } from 'motion/react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import Contact from './components/Contact.jsx';
import ResumeModal from './components/ResumeModal.jsx';
import { NavBar } from './components/ui/tubelight-navbar.jsx';
import { portfolioData } from './portfolioData.js';

const NAV_ITEMS = [
  { id: 'home', name: 'Home', url: '#home', icon: Home },
  { id: 'about', name: 'About', url: '#about', icon: User },
  { id: 'projects', name: 'Projects', url: '#projects', icon: Briefcase },
  { id: 'skills', name: 'Skills', url: '#skills', icon: Layers },
  { id: 'contact', name: 'Contact', url: '#contact', icon: Mail },
];

export default function App() {
  const { developer } = portfolioData;
  const [activeSection, setActiveSection] = useState('home');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleNavigate = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    setActiveSection(id);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const handleBackToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const validSocialLinks = [
    {
      label: 'Email',
      href: `mailto:${developer.email}`,
      icon: Mail,
      external: false,
    },
    developer.socials.github && {
      label: 'GitHub',
      href: developer.socials.github,
      icon: Github,
      external: true,
    },
    developer.socials.linkedin && {
      label: 'LinkedIn',
      href: developer.socials.linkedin,
      icon: Linkedin,
      external: true,
    },
  ].filter(Boolean);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-primary-soft selection:text-on-primary-soft">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[10px] focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Header
          onNavigate={handleNavigate}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <main id="main-content">
          <Hero
            onNavigate={handleNavigate}
            onOpenResume={() => setIsResumeOpen(true)}
          />
          <About />
          <Projects />
          <SkillsSection />
          <Contact />
        </main>

        <footer className="border-t border-border bg-surface pt-10 pb-24 sm:pb-28">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-6">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-[17px] font-semibold text-foreground">
                  {developer.fullName}
                </span>
                <span className="text-border-strong" aria-hidden="true">·</span>
                <span className="text-sm text-text-secondary">{developer.role}</span>
              </div>
              <p className="text-xs text-text-muted">
                © {new Date().getFullYear()} {developer.fullName}. All rights reserved.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {validSocialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    aria-label={link.label}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-transparent px-3 py-2 text-sm text-text-secondary transition-colors hover:border-border hover:bg-surface-secondary hover:text-foreground"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                );
              })}

              <button
                type="button"
                onClick={handleBackToTop}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-border bg-surface-secondary px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </footer>

        <NavBar
          items={NAV_ITEMS}
          activeTab={activeSection}
          onNavigate={handleNavigate}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
