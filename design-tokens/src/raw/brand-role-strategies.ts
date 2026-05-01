import type { BrandName, BrandPalette } from './palettes';

/**
 * Brand role strategies map raw palette material to semantic usage.
 *
 * A raw brand swatch is not automatically a semantic surface. The strategy says
 * which brand-scale steps can safely carry text for primary actions, and which
 * brighter steps should remain expression/highlight material.
 */
export interface BrandPrimaryRoleStrategy {
  /** Canonical raw brand swatch used for brand marks, charts, and previews. */
  readonly rawBrandStep: keyof BrandPalette['brand'];
  /** CTA/action surface. Must pair cleanly with `foregroundStep`. */
  readonly surfaceStep: keyof BrandPalette['brand'];
  readonly hoverStep: keyof BrandPalette['brand'];
  readonly activeStep: keyof BrandPalette['brand'];
  readonly disabledStep: keyof BrandPalette['brand'];
  /** Foreground comes from the neutral scale to preserve text legibility. */
  readonly foregroundStep: keyof BrandPalette['neutral'];
  /** Brand-hued text/icon accent for broad background/card surfaces. */
  readonly accentStep: keyof BrandPalette['brand'];
  /** Expressive foreground for branded chrome surfaces such as app headers. */
  readonly chromeForegroundStep: keyof BrandPalette['neutral'];
  /** Human-readable governance note for designers and reviewers. */
  readonly intent: string;
}

export interface BrandRoleStrategy {
  readonly light: {
    readonly primary: BrandPrimaryRoleStrategy;
  };
  readonly dark: {
    readonly primary: BrandPrimaryRoleStrategy;
  };
}

export const brandRoleStrategies = {
  default: {
    light: {
      primary: {
        rawBrandStep: 600,
        surfaceStep: 600,
        hoverStep: 700,
        activeStep: 800,
        disabledStep: 300,
        foregroundStep: 0,
        accentStep: 600,
        chromeForegroundStep: 0,
        intent: 'Default purple is dark enough to carry white primary action labels.',
      },
    },
    dark: {
      primary: {
        rawBrandStep: 400,
        surfaceStep: 600,
        hoverStep: 500,
        activeStep: 700,
        disabledStep: 800,
        foregroundStep: 50,
        accentStep: 400,
        chromeForegroundStep: 50,
        intent:
          'Dark mode keeps purple expression bright in accents, but primary action surfaces use a deeper step so soft-white labels stay consistent across brands.',
      },
    },
  },
  calm: {
    light: {
      primary: {
        rawBrandStep: 600,
        surfaceStep: 700,
        hoverStep: 800,
        activeStep: 900,
        disabledStep: 300,
        foregroundStep: 50,
        accentStep: 700,
        chromeForegroundStep: 50,
        intent:
          'Calm teal raw brand is slightly too light for soft white labels, so CTA surface uses a deeper step.',
      },
    },
    dark: {
      primary: {
        rawBrandStep: 400,
        surfaceStep: 700,
        hoverStep: 600,
        activeStep: 800,
        disabledStep: 900,
        foregroundStep: 50,
        accentStep: 400,
        chromeForegroundStep: 50,
        intent:
          'Dark mode keeps teal expression bright in accents, but primary action surfaces use a deeper step so soft-white labels stay consistent across brands.',
      },
    },
  },
  vibrant: {
    light: {
      primary: {
        rawBrandStep: 600,
        surfaceStep: 800,
        hoverStep: 900,
        activeStep: 950,
        disabledStep: 300,
        foregroundStep: 50,
        accentStep: 700,
        chromeForegroundStep: 50,
        intent:
          'Vibrant orange raw brand is highlight material; primary action surfaces use a deeper orange that carries warm-white labels.',
      },
    },
    dark: {
      primary: {
        rawBrandStep: 400,
        surfaceStep: 800,
        hoverStep: 700,
        activeStep: 900,
        disabledStep: 950,
        foregroundStep: 50,
        accentStep: 400,
        chromeForegroundStep: 50,
        intent:
          'Dark mode keeps vibrant orange expression bright in accents, but primary action surfaces use a deeper step so soft-white labels stay consistent across brands.',
      },
    },
  },
  'health-creator': {
    light: {
      primary: {
        rawBrandStep: 400,
        surfaceStep: 400,
        hoverStep: 500,
        activeStep: 600,
        disabledStep: 200,
        foregroundStep: 50,
        accentStep: 700,
        chromeForegroundStep: 50,
        intent:
          'Health Creator light mode uses the lighter fresh green as the primary surface, paired with dark wellness ink for controls and expressive light chrome foreground for headers.',
      },
    },
    dark: {
      primary: {
        rawBrandStep: 700,
        surfaceStep: 700,
        hoverStep: 600,
        activeStep: 500,
        disabledStep: 900,
        foregroundStep: 50,
        accentStep: 400,
        chromeForegroundStep: 50,
        intent:
          'Health Creator dark mode uses a deeper wellness green primary surface, paired with soft-white labels and icons.',
      },
    },
  },
} as const satisfies Record<BrandName, BrandRoleStrategy>;
