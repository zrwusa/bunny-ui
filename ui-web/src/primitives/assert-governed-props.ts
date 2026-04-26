/**
 * Dev-only governance scanner for the bunny-ui-web primitive gateway.
 *
 * Why this exists
 * ---------------
 * Switching `<div>` → `<Div>` (and friends) is the moment we want to *close*
 * the four common Tailwind escape hatches:
 *
 *   W1  arbitrary VALUE classes              `w-[33px]`, `bg-[#abc]`, `[transform:…]`
 *   W2  hex colors anywhere in a value       `bg-[#abc]`, `text-[#fff]/50`
 *   W3  inline `style` on governed CSS keys  `style={{ color: '#abc' }}`
 *   W4  raw Tailwind palette names           `text-red-500`, `bg-blue-300`
 *
 * What we *do not* flag
 * ---------------------
 *   • Variant selectors with brackets:  `data-[state=open]:bg-primary`,
 *     `[&_svg]:size-4`, `hover:focus:bg-accent` — these are first-class
 *     Tailwind variants, not arbitrary values. We strip every variant prefix
 *     before testing the utility tail.
 *   • CSS-variable assignments:         `[--ring:var(--brand)]` — legitimate
 *     scoped theming. Allowed even if it carries a hex.
 *   • Non-governed inline style:        `style={{ position: 'absolute' }}`,
 *     `style={{ transform: '…' }}` — only governed keys (color/spacing/
 *     typography/radius/border-width/shadow/z-index) are flagged.
 *
 * Production behaviour
 * --------------------
 * Bundlers (Vite, webpack, Metro, esbuild) statically replace
 * `process.env.NODE_ENV`. Calls to {@link assertGovernedProps} from inside a
 * `process.env.NODE_ENV !== 'production'` guard tree-shake to nothing in
 * production builds, so this entire module disappears from shipped code.
 */
type GovernedProps = {
  className?: string;
  style?: unknown;
};

/**
 * CSS keys that map to design-token scales. Inline `style` overrides on these
 * keys defeat governance (the scanner can't see them, the verifier can't
 * verify them). Non-governed keys (`position`, `transform`, `display`, etc.)
 * are allowed — sometimes you genuinely need raw CSS.
 */
const FORBIDDEN_STYLE_KEYS: ReadonlySet<string> = new Set([
  // spacing — padding (logical + physical)
  'padding',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'paddingInline',
  'paddingInlineStart',
  'paddingInlineEnd',
  'paddingBlock',
  'paddingBlockStart',
  'paddingBlockEnd',
  // spacing — margin (logical + physical)
  'margin',
  'marginTop',
  'marginRight',
  'marginBottom',
  'marginLeft',
  'marginInline',
  'marginInlineStart',
  'marginInlineEnd',
  'marginBlock',
  'marginBlockStart',
  'marginBlockEnd',
  // spacing — gap
  'gap',
  'rowGap',
  'columnGap',
  // color
  'color',
  'background',
  'backgroundColor',
  'borderColor',
  'borderTopColor',
  'borderRightColor',
  'borderBottomColor',
  'borderLeftColor',
  'borderInlineColor',
  'borderInlineStartColor',
  'borderInlineEndColor',
  'borderBlockColor',
  'borderBlockStartColor',
  'borderBlockEndColor',
  // border width
  'borderWidth',
  'borderTopWidth',
  'borderRightWidth',
  'borderBottomWidth',
  'borderLeftWidth',
  'borderInlineWidth',
  'borderBlockWidth',
  // radius
  'borderRadius',
  'borderTopLeftRadius',
  'borderTopRightRadius',
  'borderBottomLeftRadius',
  'borderBottomRightRadius',
  'borderStartStartRadius',
  'borderStartEndRadius',
  'borderEndStartRadius',
  'borderEndEndRadius',
  // typography
  'fontSize',
  'fontFamily',
  'fontWeight',
  'lineHeight',
  'letterSpacing',
  // surface / depth
  'boxShadow',
  'zIndex',
  'opacity',
]);

/**
 * Strip every Tailwind variant prefix from a class token, returning the
 * utility tail. Variants can themselves contain bracket pairs
 * (`data-[state=open]:`, `[&_svg]:`), so we walk the string and only count
 * `:` as a variant separator when bracket depth is zero.
 *
 * `data-[state=open]:hover:bg-primary` → `bg-primary`
 * `[&_svg]:size-4`                     → `size-4`
 * `bg-primary`                         → `bg-primary`
 */
function stripVariants(token: string): string {
  let depth = 0;
  let lastVariantColon = -1;
  for (let i = 0; i < token.length; i++) {
    const ch = token[i];
    if (ch === '[') depth++;
    else if (ch === ']') depth--;
    else if (ch === ':' && depth === 0) lastVariantColon = i;
  }
  return lastVariantColon === -1 ? token : token.slice(lastVariantColon + 1);
}

/**
 * `[--var:…]` is a CSS-variable assignment. Tailwind treats this as a
 * theming primitive (you scope a token override to a subtree), so we must
 * not confuse it with an arbitrary-value utility.
 */
function isCssVariableAssignment(utility: string): boolean {
  return /^\[--[\w-]+:/.test(utility);
}

/**
 * Detects arbitrary VALUE shapes after variant stripping:
 *   `w-[33px]`            ← prefix-`-[…]`
 *   `bg-primary/[0.5]`    ← prefix-`/[…]`  (arbitrary opacity modifier)
 *   `[mask-image:url(…)]` ← bare `[…]` with no utility prefix
 *
 * Excludes `[--var:value]` (CSS-variable assignment).
 */
function hasArbitraryValue(utility: string): boolean {
  if (isCssVariableAssignment(utility)) return false;
  // bare arbitrary: `[<key>:<val>]` with no utility prefix
  if (/^\[[^\]]+\]/.test(utility)) return true;
  // utility-prefix with `-[...]` or `/[...]`
  return /[-/]\[[^\]]+\]/.test(utility);
}

/**
 * Hex literals anywhere in the utility tail (e.g. `bg-[#fff]`, `text-[#abc]/50`).
 * CSS-variable assignments are allowed to carry hex (it's an opt-in override).
 */
function hasHexColor(utility: string): boolean {
  if (isCssVariableAssignment(utility)) return false;
  return /#[0-9a-fA-F]{3,8}\b/.test(utility);
}

/**
 * Raw Tailwind palette names — `text-red-500`, `bg-zinc-200`, `border-black`.
 * The semantic system uses role tokens (`text-foreground`, `bg-primary`,
 * `border-border`); reaching for raw palette colors is the most common way
 * to bypass it. `inherit`/`current`/`transparent` are kept allowed because
 * they're CSS keywords, not palette colors.
 */
const RAW_PALETTE_RE =
  /^(?:text|bg|border|fill|stroke|ring|outline|decoration|caret|accent|placeholder|divide|from|via|to|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white)(?:-\d+)?(?:\/\d+)?$/;

function hasRawPalette(utility: string): boolean {
  return RAW_PALETTE_RE.test(utility);
}

/**
 * One-line console.warn deduper. Keyed on the message itself, so the same
 * pattern only logs once per session — primitives render hundreds of times
 * and we don't want to flood DevTools.
 */
const seen = new Set<string>();
function warnOnce(message: string): void {
  if (seen.has(message)) return;
  seen.add(message);
  // eslint-disable-next-line no-console
  console.warn(`[bunny-ui] ${message}`);
}

/** Test-only escape hatch — clears the dedup memory. */
export function __resetGovernedPropsMemory(): void {
  seen.clear();
}

/**
 * Run the four governance checks against a primitive's incoming props.
 * Tagged with the HTML tag so warnings point at the offending site.
 *
 * Call from inside a `process.env.NODE_ENV !== 'production'` guard so the
 * call site (and this whole module) tree-shakes out of production bundles.
 */
export function assertGovernedProps(tag: string, props: GovernedProps): void {
  const { className, style } = props;

  if (typeof className === 'string' && className.length > 0) {
    const tokens = className.split(/\s+/).filter(Boolean);
    for (const token of tokens) {
      const utility = stripVariants(token);
      if (utility.length === 0) continue;

      if (hasArbitraryValue(utility)) {
        warnOnce(
          `<${tag}> received the arbitrary-value class \`${token}\`. Add the value to the theme (design-tokens) and use the resulting utility instead.`
        );
      }
      if (hasHexColor(utility)) {
        warnOnce(
          `<${tag}> received a hex color in \`${token}\`. Use a semantic color token (e.g. \`bg-primary\`, \`text-foreground\`) — register a new role if none fits.`
        );
      }
      if (hasRawPalette(utility)) {
        warnOnce(
          `<${tag}> received the raw-palette class \`${token}\`. Use a semantic role token (\`text-foreground\`, \`bg-primary\`, \`border-border\`) so brand × mode swapping keeps working.`
        );
      }
    }
  }

  if (style != null && typeof style === 'object' && !Array.isArray(style)) {
    for (const key of Object.keys(style)) {
      if (FORBIDDEN_STYLE_KEYS.has(key)) {
        warnOnce(
          `<${tag}> received an inline \`style.${key}\` override. Use a Tailwind class so the verifier and theme can govern it.`
        );
      }
    }
  }
}
