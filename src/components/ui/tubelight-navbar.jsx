import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export function NavBar({ items, activeTab, onNavigate, className }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <nav
      aria-label="Primary navigation"
      className={cn(
        'fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-24px)] rounded-full border border-border bg-surface/90 backdrop-blur-md p-1 flex items-center gap-0.5 sm:gap-1 shadow-[0_8px_24px_-8px_rgba(28,31,42,0.12)]',
        className,
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <a
            key={item.id}
            href={item.url}
            aria-label={item.name}
            aria-current={isActive ? 'location' : undefined}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(item.id);
            }}
            className={cn(
              'relative isolate inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-3 sm:px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              isActive
                ? 'text-on-primary-soft'
                : 'text-on-surface-subtle hover:text-foreground hover:bg-surface-secondary/70',
            )}
          >
            <span className="relative z-10 hidden sm:inline whitespace-nowrap">
              {item.name}
            </span>
            <span className="relative z-10 sm:hidden inline-flex items-center justify-center">
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>

            {isActive && (
              <motion.span
                layoutId={prefersReducedMotion ? undefined : 'navbar-active-pill'}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 rounded-full bg-primary-soft"
                initial={false}
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              >
                <span className="absolute -top-1 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-primary" />
              </motion.span>
            )}
          </a>
        );
      })}
    </nav>
  );
}
