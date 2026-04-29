/**
 * Smoke test for the ui-native primitive governance scanner.
 *
 * Same shape as ui-web's verifier — feeds known-bad/known-good cases
 * through `assertGovernedProps`, captures `console.warn`, asserts counts +
 * substrings. The class-syntax checks are identical (NativeWind reuses
 * Tailwind's lexer); the inline-style denylist diverges to RN keys
 * (`paddingHorizontal`, `shadowColor`, `elevation`, …).
 *
 * Run via `pnpm --filter @bunny-ui/ui-native verify`.
 */
import {
  __resetGovernedPropsMemory,
  assertGovernedProps,
} from '../src/primitives/assert-governed-props';

interface Case {
  name: string;
  tag: string;
  props: { className?: string; style?: unknown };
  expectedWarnings: number;
  expectedSubstrings?: string[];
}

const goodCases: Case[] = [
  { name: 'no className, no style', tag: 'View', props: {}, expectedWarnings: 0 },
  {
    name: 'semantic role tokens',
    tag: 'View',
    props: { className: 'bg-primary border border-border' },
    expectedWarnings: 0,
  },
  {
    name: 'KeyboardAvoidingView accepts governed layout classes',
    tag: 'KeyboardAvoidingView',
    props: { className: 'flex-1 bg-background' },
    expectedWarnings: 0,
  },
  {
    name: 'arbitrary VARIANT data-state (not a value)',
    tag: 'View',
    props: { className: 'data-[state=open]:bg-primary' },
    expectedWarnings: 0,
  },
  {
    name: 'CSS variable assignment is legitimate theming',
    tag: 'View',
    props: { className: '[--ring:var(--brand)]' },
    expectedWarnings: 0,
  },
  {
    name: 'allowed inline style key (transform)',
    tag: 'View',
    props: { style: { transform: [{ rotate: '15deg' }] } },
    expectedWarnings: 0,
  },
  {
    name: 'allowed inline style key (position)',
    tag: 'View',
    props: { style: { position: 'absolute' } },
    expectedWarnings: 0,
  },
  {
    name: 'allowed inline style key (aspectRatio)',
    tag: 'View',
    props: { style: { aspectRatio: 16 / 9 } },
    expectedWarnings: 0,
  },
  {
    name: 'web-only style key paddingInlineStart is NOT in RN denylist',
    tag: 'View',
    props: { style: { paddingInlineStart: 8 } },
    expectedWarnings: 0,
  },
];

const badCases: Case[] = [
  {
    name: 'arbitrary VALUE w-[33px]',
    tag: 'View',
    props: { className: 'w-[33px]' },
    expectedWarnings: 1,
    expectedSubstrings: ['arbitrary-value', 'w-[33px]'],
  },
  {
    name: 'hex color triggers two checks',
    tag: 'View',
    props: { className: 'bg-[#abc]' },
    expectedWarnings: 2,
    expectedSubstrings: ['arbitrary-value', 'hex color'],
  },
  {
    name: 'raw palette text-red-500',
    tag: 'Text',
    props: { className: 'text-red-500' },
    expectedWarnings: 1,
    expectedSubstrings: ['raw-palette', 'text-red-500'],
  },
  {
    name: 'inline style.paddingHorizontal (RN logical)',
    tag: 'View',
    props: { style: { paddingHorizontal: 8 } },
    expectedWarnings: 1,
    expectedSubstrings: ['style.paddingHorizontal'],
  },
  {
    name: 'inline style.paddingVertical (RN logical)',
    tag: 'View',
    props: { style: { paddingVertical: 8 } },
    expectedWarnings: 1,
    expectedSubstrings: ['style.paddingVertical'],
  },
  {
    name: 'inline style.shadowColor (iOS depth)',
    tag: 'View',
    props: { style: { shadowColor: '#000' } },
    expectedWarnings: 1,
    expectedSubstrings: ['style.shadowColor'],
  },
  {
    name: 'inline style.elevation (Android depth)',
    tag: 'View',
    props: { style: { elevation: 4 } },
    expectedWarnings: 1,
    expectedSubstrings: ['style.elevation'],
  },
  {
    name: 'inline style.fontSize (typography)',
    tag: 'Text',
    props: { style: { fontSize: 14 } },
    expectedWarnings: 1,
    expectedSubstrings: ['style.fontSize'],
  },
  {
    name: 'mixed: bad class + bad style',
    tag: 'View',
    props: {
      className: 'w-[33px] text-red-500',
      style: { paddingHorizontal: 8 },
    },
    expectedWarnings: 3,
    expectedSubstrings: ['arbitrary-value', 'raw-palette', 'style.paddingHorizontal'],
  },
];

function runCase(c: Case): { ok: boolean; warnings: string[] } {
  __resetGovernedPropsMemory();
  const captured: string[] = [];
  const original = console.warn;
  console.warn = (...args: unknown[]) => {
    captured.push(args.map((a) => String(a)).join(' '));
  };
  try {
    assertGovernedProps(c.tag, c.props);
  } finally {
    console.warn = original;
  }
  let ok = captured.length === c.expectedWarnings;
  if (ok && c.expectedSubstrings) {
    for (const sub of c.expectedSubstrings) {
      if (!captured.some((w) => w.includes(sub))) {
        ok = false;
        break;
      }
    }
  }
  return { ok, warnings: captured };
}

let passed = 0;
let failed = 0;
const failures: string[] = [];

function run(cases: Case[], label: string): void {
  for (const c of cases) {
    const { ok, warnings } = runCase(c);
    if (ok) {
      passed++;
    } else {
      failed++;
      failures.push(
        `[${label}] FAIL — ${c.name}\n  expected ${c.expectedWarnings} warning(s)` +
          (c.expectedSubstrings ? ` covering [${c.expectedSubstrings.join(', ')}]` : '') +
          `\n  got ${warnings.length}: ${warnings.length === 0 ? '(none)' : '\n    - ' + warnings.join('\n    - ')}`
      );
    }
  }
}

run(goodCases, 'good');
run(badCases, 'bad');

const total = passed + failed;
if (failed > 0) {
  console.error(`\n${failures.join('\n\n')}\n`);
  console.error(`verify-primitives: ${passed}/${total} cases passed (${failed} failed)`);
  process.exit(1);
}
console.log(`verify-primitives: ${passed}/${total} cases passed`);
