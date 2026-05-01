import type { Config } from 'tailwindcss';

/**
 * Shared Tailwind/NativeWind preset.
 *
 * Web (Tailwind v4) relies on `./theme.css` via `@theme inline` — this preset is mostly
 * redundant there. NativeWind (React Native) consumes `./native-theme.css` (a `@theme`
 * block) and therefore also auto-resolves these tokens without needing this preset.
 * We still export it so downstream consumers that run classic Tailwind v3 configs
 * get the same token surface — kept in sync with the semantic role registry.
 *
 * Convention: state-axis roles (hover/active/disabled) are nested sub-keys so the
 * generated class names match the CSS variable names one-to-one:
 *
 *   `bg-primary-hover` → `var(--color-primary-hover)`
 */
export const tailwindPreset = {
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        card: {
          DEFAULT: 'var(--color-card)',
          foreground: 'var(--color-card-foreground)',
        },
        popover: {
          DEFAULT: 'var(--color-popover)',
          foreground: 'var(--color-popover-foreground)',
        },
        primary: {
          DEFAULT: 'var(--color-primary)',
          foreground: 'var(--color-primary-foreground)',
          accent: 'var(--color-primary-accent)',
          hover: 'var(--color-primary-hover)',
          active: 'var(--color-primary-active)',
          disabled: 'var(--color-primary-disabled)',
        },
        'brand-chrome-foreground': 'var(--color-brand-chrome-foreground)',
        secondary: {
          DEFAULT: 'var(--color-secondary)',
          foreground: 'var(--color-secondary-foreground)',
          hover: 'var(--color-secondary-hover)',
          active: 'var(--color-secondary-active)',
          disabled: 'var(--color-secondary-disabled)',
        },
        muted: {
          DEFAULT: 'var(--color-muted)',
          foreground: 'var(--color-muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          foreground: 'var(--color-accent-foreground)',
          hover: 'var(--color-accent-hover)',
          active: 'var(--color-accent-active)',
          disabled: 'var(--color-accent-disabled)',
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)',
          foreground: 'var(--color-destructive-foreground)',
          hover: 'var(--color-destructive-hover)',
          active: 'var(--color-destructive-active)',
          disabled: 'var(--color-destructive-disabled)',
        },

        success: {
          DEFAULT: 'var(--color-success)',
          foreground: 'var(--color-success-foreground)',
          subtle: 'var(--color-success-subtle)',
          'subtle-foreground': 'var(--color-success-subtle-foreground)',
        },
        warning: {
          DEFAULT: 'var(--color-warning)',
          foreground: 'var(--color-warning-foreground)',
          subtle: 'var(--color-warning-subtle)',
          'subtle-foreground': 'var(--color-warning-subtle-foreground)',
        },
        concern: {
          DEFAULT: 'var(--color-concern)',
          foreground: 'var(--color-concern-foreground)',
          subtle: 'var(--color-concern-subtle)',
          'subtle-foreground': 'var(--color-concern-subtle-foreground)',
        },
        info: {
          DEFAULT: 'var(--color-info)',
          foreground: 'var(--color-info-foreground)',
          subtle: 'var(--color-info-subtle)',
          'subtle-foreground': 'var(--color-info-subtle-foreground)',
        },
        chart: {
          good: 'var(--color-chart-good)',
          caution: 'var(--color-chart-caution)',
          risk: 'var(--color-chart-risk)',
          neutral: 'var(--color-chart-neutral)',
        },
        border: 'var(--color-border)',
        input: 'var(--color-input)',
        ring: 'var(--color-ring)',
      },
      borderRadius: {
        none: 'var(--radius-none)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        full: 'var(--radius-full)',
      },
      fontFamily: {
        heading: 'var(--font-heading)',
        body: 'var(--font-body)',
        mono: 'var(--font-mono)',
      },
      transitionDuration: {
        instant: 'var(--duration-instant)',
        fast: 'var(--duration-fast)',
        base: 'var(--duration-base)',
        slow: 'var(--duration-slow)',
        slower: 'var(--duration-slower)',
      },
      transitionTimingFunction: {
        standard: 'var(--ease-standard)',
        emphasized: 'var(--ease-emphasized)',
        decelerate: 'var(--ease-decelerate)',
        accelerate: 'var(--ease-accelerate)',
      },
      zIndex: {
        hidden: 'var(--z-hidden)',
        base: 'var(--z-base)',
        dropdown: 'var(--z-dropdown)',
        sticky: 'var(--z-sticky)',
        overlay: 'var(--z-overlay)',
        modal: 'var(--z-modal)',
        popover: 'var(--z-popover)',
        toast: 'var(--z-toast)',
        tooltip: 'var(--z-tooltip)',
      },
    },
  },
} satisfies Partial<Config>;

export default tailwindPreset;
