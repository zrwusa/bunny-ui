/**
 * `lint-layout-utilities` — static guard for app/product layout composition.
 *
 * Component recipes own component geometry. App/product code may compose layout,
 * but should stay inside bounded token utilities rather than introducing ad hoc
 * arbitrary values or very large local spacing. This script scans authored UI
 * files and flags layout utilities that bypass that governance boundary.
 *
 * Usage:
 *   pnpm --filter @bunny-ui/design-tokens lint:layout <paths...>
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { argv, exit } from 'node:process';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '../../../..');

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

const ALLOW_PATHS = [
  'packages/bunny-ui/design-tokens/',
  'packages/bunny-ui/ui-web/',
  'packages/bunny-ui/ui-native/',
];

const LAYOUT_PREFIXES = [
  'gap',
  'gap-x',
  'gap-y',
  'space-x',
  'space-y',
  'p',
  'px',
  'py',
  'pt',
  'pr',
  'pb',
  'pl',
  'm',
  'mx',
  'my',
  'mt',
  'mr',
  'mb',
  'ml',
  'inset',
  'inset-x',
  'inset-y',
  'top',
  'right',
  'bottom',
  'left',
  'w',
  'min-w',
  'max-w',
  'h',
  'min-h',
  'max-h',
];

const SPACING_PREFIXES = [
  'gap',
  'gap-x',
  'gap-y',
  'space-x',
  'space-y',
  'p',
  'px',
  'py',
  'pt',
  'pr',
  'pb',
  'pl',
  'm',
  'mx',
  'my',
  'mt',
  'mr',
  'mb',
  'ml',
];

const MAX_SPACING_STEP = 16;

const CLASS_BOUNDARY = String.raw`(?:^|[\s"'\`])`;

const ARBITRARY_LAYOUT_PATTERN = new RegExp(
  `${CLASS_BOUNDARY}((?:[a-z]+:)*-?(?:${LAYOUT_PREFIXES.join('|')})-\\[[^\\]]+\\])`,
  'g'
);
const LARGE_SPACING_PATTERN = new RegExp(
  `${CLASS_BOUNDARY}((?:[a-z]+:)*-?(?:${SPACING_PREFIXES.join('|')})-(\\d+))\\b`,
  'g'
);

interface Violation {
  file: string;
  line: number;
  col: number;
  match: string;
  kind: 'arbitrary-layout' | 'large-spacing';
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
    } else if (entry.isFile() && /\.(?:tsx?|jsx?|mts|mjs|cts|cjs)$/.test(entry.name)) {
      yield join(dir, entry.name);
    }
  }
}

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
  const source = stripComments(readFileSync(absPath, 'utf8'));
  const lines = source.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;

    ARBITRARY_LAYOUT_PATTERN.lastIndex = 0;
    let arbitrary: RegExpExecArray | null;
    while ((arbitrary = ARBITRARY_LAYOUT_PATTERN.exec(line)) !== null) {
      violations.push({
        file: absPath,
        line: i + 1,
        col: arbitrary.index + arbitrary[0].indexOf(arbitrary[1]) + 1,
        match: arbitrary[1],
        kind: 'arbitrary-layout',
      });
    }

    LARGE_SPACING_PATTERN.lastIndex = 0;
    let large: RegExpExecArray | null;
    while ((large = LARGE_SPACING_PATTERN.exec(line)) !== null) {
      const step = Number(large[2]);
      if (step <= MAX_SPACING_STEP) continue;
      violations.push({
        file: absPath,
        line: i + 1,
        col: large.index + large[0].indexOf(large[1]) + 1,
        match: large[1],
        kind: 'large-spacing',
      });
    }
  }
  return violations;
}

function resolveTargets(args: string[]): string[] {
  if (args.length === 0) {
    return [
      'apps/bunny-ui-web-demo',
      'apps/bunny-ui-native-demo',
      'packages/bunny-ui/product-ui-web',
      'packages/bunny-ui/product-ui-native',
    ].map((p) => resolve(REPO_ROOT, p));
  }
  return args.map((p) => resolve(REPO_ROOT, p));
}

function describe(kind: Violation['kind']): string {
  switch (kind) {
    case 'arbitrary-layout':
      return 'arbitrary layout utility — use token scale utilities or promote a recipe/layout primitive';
    case 'large-spacing':
      return `large local spacing utility — app/product layout is capped at ${MAX_SPACING_STEP}; promote larger rhythm to a page/layout primitive`;
  }
}

const targets = resolveTargets(argv.slice(2));
const violations: Violation[] = [];

for (const target of targets) {
  let stat;
  try {
    stat = statSync(target);
  } catch {
    console.error(`[lint-layout-utilities] target not found: ${target}`);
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
  console.log(`[lint-layout-utilities] OK — scanned ${cellNote}, no violations.`);
  exit(0);
}

console.error(`[lint-layout-utilities] ${violations.length} violation(s):`);
for (const v of violations) {
  console.error(
    `  ${relative(REPO_ROOT, v.file)}:${v.line}:${v.col}  "${v.match}"  — ${describe(v.kind)}`
  );
}
exit(1);
