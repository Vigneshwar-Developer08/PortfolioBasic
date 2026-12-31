import React from 'react';
import { FileText } from 'lucide-react';
import { portfolioData } from '../portfolioData.js';

export default function Header({ onNavigate, onOpenResume }) {
  const { developer } = portfolioData;

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[10px] pr-2 text-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          id="nav-logo"
        >
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-primary text-white"
            aria-hidden="true"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="5" height="5" rx="1.2" fill="currentColor" />
              <rect x="9" y="2" width="5" height="5" rx="1.2" fill="currentColor" fillOpacity="0.45" />
              <rect x="2" y="9" width="12" height="5" rx="1.2" fill="currentColor" fillOpacity="0.85" />
            </svg>
          </span>
          <span className="font-display text-[17px] font-semibold tracking-[-0.02em] whitespace-nowrap">
            {developer.fullName}
          </span>
        </a>

        <div className="flex items-center gap-3 sm:gap-5">
          <span className="hidden sm:inline font-mono text-xs text-text-secondary">
            {developer.role}
          </span>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-border bg-surface px-3.5 py-2 text-xs sm:text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface-secondary"
          >
            <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Resume</span>
          </button>
        </div>
      </div>
    </header>
  );
}
