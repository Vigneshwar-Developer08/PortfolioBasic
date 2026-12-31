// Centralized Refined Indigo design system tokens.
// Light mode only — single primary accent (#4E5CC8).

export const DESIGN_TOKENS = {
  colors: {
    background: '#F7F7F5',
    surface: '#FFFFFF',
    foreground: '#1C1F2A',
    bodyText: '#626B78',
    mutedText: '#667085',
    primary: '#4E5CC8',
    primaryHover: '#3F4BAA',
    primarySoft: '#EEF0FF',
    onPrimarySoft: '#2D3682',
    border: '#E6E8EE',
    borderStrong: '#D3D7E2',
    surfaceSecondary: '#F0F2F6',
  },
  fonts: {
    display: '"Manrope", ui-sans-serif, system-ui, sans-serif',
    body: '"Inter", ui-sans-serif, system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace',
  },
  radius: {
    sm: '6px',
    default: '10px',
    md: '12px',
    lg: '16px',
    xl: '20px',
    full: '9999px',
  },
};

export const REFINED_INDIGO_THEME = {
  name: 'Refined Indigo',
  text: 'text-primary',
  border: 'border-border',
  button:
    'bg-primary text-white hover:bg-primary-hover transition-colors duration-150',
  buttonSecondary:
    'bg-surface text-foreground border border-border hover:bg-surface-secondary hover:border-border-strong transition-colors duration-150',
  pill: 'bg-primary-soft text-on-primary-soft border border-primary/15',
  tag: 'bg-surface-secondary text-on-surface-subtle border border-border',
};
