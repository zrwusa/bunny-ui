/**
 * Dev-only governance scanner for the bunny-ui-native primitive gateway.
 *
 * Mirrors the ui-web scanner exactly for the three Tailwind-syntax checks
 * (arbitrary values, hex colors, raw palette names) — NativeWind treats
 * className identically to Tailwind, so the same regexes apply.
 *
 * The fourth check (governed inline `style` keys) diverges from web because
 * React Native uses a different style vocabulary:
 *   • RN has `paddingHorizontal` / `paddingVertical`; web has
 *     `paddingInline` / `paddingBlock`.
 *   • RN expresses depth via `shadowColor`/`shadowOffset`/`shadowOpacity`/
 *     `shadowRadius` (iOS) and `elevation` (Android); web uses `boxShadow`.
 *   • RN logical-direction sides are `start`/`end`; web's are
 *     `inlineStart`/`inlineEnd`.
 *
 * Mounting: call from inside a `process.env.NODE_ENV !== 'production'` guard
 * so the call site (and this whole module) tree-shakes out of release
 * bundles. Metro replaces `process.env.NODE_ENV` at build time, same as
 * web bundlers.
 */
type GovernedProps = {
  className?: string;
  style?: unknown;
};

/**
 * RN style keys backed by design-token scales. Inline overrides on these
 * defeat governance (the verifier never sees them, the theme never colors
 * them). Non-governed keys (`position`, `transform`, `aspectRatio`, etc.)
 * are allowed — sometimes you genuinely need raw RN.
 */
const FORBIDDEN_STYLE_KEYS: ReadonlySet<string> = new Set([
  // padding (physical + logical-RN)
  'padding',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'paddingHorizontal',
  'paddingVertical',
  'paddingStart',
  'paddingEnd',
  // margin (physical + logical-RN)
  'margin',
  'marginTop',
  'marginRight',
  'marginBottom',
  'marginLeft',
  'marginHorizontal',
  'marginVertical',
  'marginStart',
  'marginEnd',
  // gap (RN 0.71+)
  'gap',
  'rowGap',
  'columnGap',
  // color
  'color',
  'backgroundColor',
  'borderColor',
  'borderTopColor',
  'borderRightColor',
  'borderBottomColor',
  'borderLeftColor',
  'borderStartColor',
  'borderEndColor',
  // border width
  'borderWidth',
  'borderTopWidth',
  'borderRightWidth',
  'borderBottomWidth',
  'borderLeftWidth',
  'borderStartWidth',
  'borderEndWidth',
  // radius
  'borderRadius',
  'borderTopLeftRadius',
  'borderTopRightRadius',
  'borderBottomLeftRadius',
  'borderBottomRightRadius',
  'borderTopStartRadius',
  'borderTopEndRadius',
  'borderBottomStartRadius',
  'borderBottomEndRadius',
  // typography
  'fontSize',
  'fontFamily',
  'fontWeight',
  'lineHeight',
  'letterSpacing',
  // depth (iOS shadow + Android elevation)
  'shadowColor',
  'shadowOffset',
  'shadowOpacity',
  'shadowRadius',
  'elevation',
  // surface
  'opacity',
  'zIndex',
]);

/**
 * Strip every Tailwind variant prefix from a class token, returning the
 * utility tail. Variants can themselves contain bracket pairs
 * (`data-[state=open]:`, `[&_svg]:`), so we walk the string and only count
 * `:` as a variant separator when bracket depth is zero.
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

function isCssVariableAssignment(utility: string): boolean {
  return /^\[--[\w-]+:/.test(utility);
}

function hasArbitraryValue(utility: string): boolean {
  if (isCssVariableAssignment(utility)) return false;
  if (/^\[[^\]]+\]/.test(utility)) return true;
  return /[-/]\[[^\]]+\]/.test(utility);
}

function hasHexColor(utility: string): boolean {
  if (isCssVariableAssignment(utility)) return false;
  return /#[0-9a-fA-F]{3,8}\b/.test(utility);
}

const RAW_PALETTE_RE =
  /^(?:text|bg|border|fill|stroke|ring|outline|decoration|caret|accent|placeholder|divide|from|via|to|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white)(?:-\d+)?(?:\/\d+)?$/;

function hasRawPalette(utility: string): boolean {
  return RAW_PALETTE_RE.test(utility);
}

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
 * Tagged with the RN component name (`View`, `Text`, etc.) so warnings
 * point at the offending site.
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

  const styleEntries = Array.isArray(style) ? style.filter(Boolean) : [style];
  for (const styleEntry of styleEntries) {
    if (styleEntry != null && typeof styleEntry === 'object' && !Array.isArray(styleEntry)) {
      for (const key of Object.keys(styleEntry as Record<string, unknown>)) {
        if (FORBIDDEN_STYLE_KEYS.has(key)) {
          warnOnce(
            `<${tag}> received an inline \`style.${key}\` override. Use a NativeWind class so the verifier and theme can govern it.`
          );
        }
      }
    }
  }
}
