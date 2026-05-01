/**
 * OKLCH → WCAG relative luminance → contrast ratio.
 *
 * OKLCH → Oklab → linear sRGB → sRGB pipeline is Björn Ottosson's published
 * matrix (https://bottosson.github.io/posts/oklab/). No external deps so
 * codegen can run in any Node environment.
 *
 * Input format: `oklch(L C H)` with L ∈ [0,1], C ≥ 0, H in degrees.
 * Whitespace and parentheses are tolerated. Alpha channel not supported.
 */

export interface Rgb {
  r: number;
  g: number;
  b: number;
}

const OKLCH_RE = /^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([-\d.]+)\s*\)$/i;

function parseOklch(css: string): { l: number; c: number; h: number } {
  const m = OKLCH_RE.exec(css.trim());
  if (!m) throw new Error(`Invalid OKLCH: ${css}`);
  return { l: Number(m[1]), c: Number(m[2]), h: Number(m[3]) };
}

/** Oklab LMS → linear sRGB via Ottosson's matrix. */
function oklabToLinearRgb(L: number, a: number, b: number): Rgb {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;

  return {
    r: +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  };
}

/** Linear → gamma-corrected sRGB. Clamps to [0,1]. */
function linearToSrgb(x: number): number {
  const v = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
  return Math.max(0, Math.min(1, v));
}

export function oklchToRgb(css: string): Rgb {
  const { l, c, h } = parseOklch(css);
  const hr = (h * Math.PI) / 180;
  const a = c * Math.cos(hr);
  const b = c * Math.sin(hr);
  const lin = oklabToLinearRgb(l, a, b);
  return {
    r: linearToSrgb(lin.r),
    g: linearToSrgb(lin.g),
    b: linearToSrgb(lin.b),
  };
}

/** WCAG relative luminance for a sRGB color (components in [0,1]). */
export function relativeLuminance({ r, g, b }: Rgb): number {
  const ch = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

/** WCAG 2.1 contrast ratio. Returns a number ≥ 1. */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(oklchToRgb(a));
  const lb = relativeLuminance(oklchToRgb(b));
  const [lo, hi] = la < lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * WCAG AA thresholds:
 *   - normal text : 4.5
 *   - large text  : 3.0
 *   - UI component/focus ring : 3.0
 *
 * We gate on the strictest (4.5) for fg/bg role pairs since we can't know
 * at token-definition time whether the caller will use large text.
 */
export const WCAG_AA_NORMAL = 4.5;
export const WCAG_AA_LARGE = 3.0;
