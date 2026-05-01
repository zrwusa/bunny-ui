/**
 * `no-raw-tailwind-color` — authoring-time gate for app and product-ui code.
 *
 * The dev-mode `assertGovernedProps` scanner (see
 * `contracts/runtime-governance.md`) catches violations at render time, but only on
 * code paths a developer actually executes. This script is the static
 * complement: it walks every `.ts`/`.tsx` file under a target tree and
 * flags raw Tailwind palette classes and hex / rgb / hsl color literals
 * inside string literals.
 *
 * The two layers are deliberately redundant:
 *   - the runtime scanner gives near-instant feedback during development
 *   - this static gate guarantees CI rejects a violation that snuck past
 *     the runtime check (e.g. behind an unrendered branch, or in a string
 *     concatenation hidden from the scanner)
 *
 * The monorepo uses Biome rather than ESLint, and Biome does not ship a
 * stable custom-rule plugin system yet — so the gate is implemented here
 * as a tsx script. Same goal as a hypothetical ESLint
 * `no-raw-tailwind-color` rule, delivered in the project's chosen tooling.
 *
 * Usage:
 *   pnpm --filter @bunny-ui/design-tokens lint:no-raw-color <paths...>
 *
 * Exits non-zero on any violation. Safe to wire into CI / Husky.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { argv, exit } from 'node:process';
import { fileURLToPath } from 'node:url';

// Resolve the repo root from the script's own location, not from cwd —
// pnpm runs the script from the package dir, so cwd() points at
// `packages/bunny-ui/design-tokens` and breaks the default-target resolution.
const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '../../../..');

/**
 * Tailwind v4 default palette names. A class like `bg-red-500` is "raw" —
 * the design system speaks in semantic roles (`bg-primary`, `bg-destructive`)
 * not palette steps. The only acceptable use of a raw palette is *defining*
 * the design token itself, which lives in `@bunny-ui/design-tokens` (excluded
 * from the scan by default).
 */
const PALETTE_NAMES = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
];

/**
 * Tailwind utility prefixes that carry a color. We restrict the regex to
 * these prefixes (rather than matching `<anything>-red-500`) so an unrelated
 * identifier like `var-red-500` in code can't false-positive.
 */
const COLOR_PREFIXES = [
  'bg',
  'text',
  'border',
  'ring',
  'fill',
  'stroke',
  'from',
  'via',
  'to',
  'outline',
  'decoration',
  'placeholder',
  'caret',
  'accent',
  'divide',
  'shadow',
];

const PALETTE_PATTERN = new RegExp(
  `\\b(${COLOR_PREFIXES.join('|')})-(${PALETTE_NAMES.join(
    '|'
  )})-(?:50|100|200|300|400|500|600|700|800|900|950)\\b`,
  'g'
);

/**
 * Arbitrary-value color literals: `bg-[#abc]`, `text-[rgb(...)]`,
 * `border-[hsl(...)]`. Same prefix list keeps false positives down.
 */
const ARBITRARY_HEX_PATTERN = new RegExp(
  `\\b(${COLOR_PREFIXES.join('|')})-\\[#[0-9a-fA-F]{3,8}\\]`,
  'g'
);
const ARBITRARY_FN_PATTERN = new RegExp(
  `\\b(${COLOR_PREFIXES.join('|')})-\\[(?:rgb|rgba|hsl|hsla|oklch|oklab)\\([^\\]]*\\)\\]`,
  'g'
);

/** Skip everything below these directories — they are not authored UI code. */
const SKIP_DIRS = new Set([
  'node_modules',
  '.next',
  '.turbo',
  '.expo',
  'dist',
  'build',
  'coverage',
  '.git',
]);

/** Files whose business is *defining* the palette — the rule does not apply. */
const ALLOW_PATHS = [
  'packages/bunny-ui/design-tokens/',
  'packages/bunny-ui/web/scripts/verify-primitives.ts',
  'packages/bunny-ui/web/scripts/verify-primitive-render.ts',
  'packages/bunny-ui/native/scripts/verify-primitives.ts',
];

interface Violation {
  file: string;
  line: number;
  col: number;
  match: string;
  kind: 'palette' | 'hex' | 'fn';
}

function isAllowed(absPath: string): boolean {
  const rel = relative(REPO_ROOT, absPath).replace(/\\/g, '/');
  return ALLOW_PATHS.some((prefix) => rel.startsWith(prefix));
}

function* walk(dir: string): Generator<string> {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      yield* walk(join(dir, entry.name));
    } else if (entry.isFile()) {
      if (/\.(?:tsx?|jsx?|mts|mjs|cts|cjs)$/.test(entry.name)) {
        yield join(dir, entry.name);
      }
    }
  }
}

/**
 * Replace block comments and line comments with whitespace of equal length.
 * Preserves line/column offsets so violation positions still point at the
 * original source. Mirrors ESLint convention: lint rules inspect code, not
 * comments — JSDoc that *describes* a violation pattern shouldn't be flagged
 * for it.
 *
 * Naive single-pass implementation — won't perfectly handle every edge case
 * (e.g. `//` inside a regex literal), but those are vanishingly rare in
 * authored UI code and the false-positive cost of over-stripping is lower
 * than under-stripping.
 */
function stripComments(source: string): string {
  const out: string[] = [];
  let i = 0;
  let inLine = false;
  let inBlock = false;
  let inString: string | null = null;
  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];
    if (inLine) {
      if (ch === '\n') {
        out.push('\n');
        inLine = false;
      } else {
        out.push(' ');
      }
      i++;
      continue;
    }
    if (inBlock) {
      if (ch === '*' && next === '/') {
        out.push('  ');
        i += 2;
        inBlock = false;
        continue;
      }
      out.push(ch === '\n' ? '\n' : ' ');
      i++;
      continue;
    }
    if (inString) {
      out.push(ch);
      if (ch === '\\' && next !== undefined) {
        out.push(next);
        i += 2;
        continue;
      }
      if (ch === inString) inString = null;
      i++;
      continue;
    }
    if (ch === '/' && next === '/') {
      inLine = true;
      out.push('  ');
      i += 2;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlock = true;
      out.push('  ');
      i += 2;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inString = ch;
      out.push(ch);
      i++;
      continue;
    }
    out.push(ch);
    i++;
  }
  return out.join('');
}

function scanFile(absPath: string): Violation[] {
  const violations: Violation[] = [];
  const raw = readFileSync(absPath, 'utf8');
  const source = stripComments(raw);
  const lines = source.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;
    const checks: { pattern: RegExp; kind: Violation['kind'] }[] = [
      { pattern: PALETTE_PATTERN, kind: 'palette' },
      { pattern: ARBITRARY_HEX_PATTERN, kind: 'hex' },
      { pattern: ARBITRARY_FN_PATTERN, kind: 'fn' },
    ];
    for (const { pattern, kind } of checks) {
      pattern.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = pattern.exec(line)) !== null) {
        violations.push({
          file: absPath,
          line: i + 1,
          col: m.index + 1,
          match: m[0],
          kind,
        });
      }
    }
  }
  return violations;
}

function resolveTargets(args: string[]): string[] {
  if (args.length === 0) {
    // Default targets — apps + product-ui surfaces. design-tokens is
    // self-defining and excluded via ALLOW_PATHS.
    return [
      'packages/bunny-ui/web-demo',
      'packages/bunny-ui/native-demo',
      'packages/bunny-ui/web-patterns',
      'packages/bunny-ui/native-patterns',
    ].map((p) => resolve(REPO_ROOT, p));
  }
  return args.map((p) => resolve(REPO_ROOT, p));
}

function describe(kind: Violation['kind']): string {
  switch (kind) {
    case 'palette':
      return 'raw Tailwind palette class — use a semantic role (e.g. bg-primary)';
    case 'hex':
      return 'arbitrary hex color — define a token or use a semantic role';
    case 'fn':
      return 'arbitrary color function — define a token or use a semantic role';
  }
}

const args = argv.slice(2);
const targets = resolveTargets(args);
const violations: Violation[] = [];

for (const target of targets) {
  let stat;
  try {
    stat = statSync(target);
  } catch {
    console.error(`[lint-no-raw-color] target not found: ${target}`);
    exit(1);
  }
  const files = stat.isDirectory() ? Array.from(walk(target)) : [target];
  for (const file of files) {
    if (isAllowed(file)) continue;
    violations.push(...scanFile(file));
  }
}

if (violations.length === 0) {
  const cellNote = targets.map((t) => relative(REPO_ROOT, t)).join(', ');
  console.log(`[lint-no-raw-color] OK — scanned ${cellNote}, no violations.`);
  exit(0);
}

console.error(`[lint-no-raw-color] ${violations.length} violation(s):`);
for (const v of violations) {
  const rel = relative(REPO_ROOT, v.file);
  console.error(`  ${rel}:${v.line}:${v.col}  "${v.match}"  — ${describe(v.kind)}`);
}
exit(1);
