/**
 * Smoke test for the ui-web primitive governance scanner.
 *
 * Strategy: feed `assertGovernedProps` a known-bad / known-good corpus,
 * capture `console.warn`, and assert each case produces the expected count
 * (and substrings) of warnings. Run via `pnpm --filter @bunny-ui/ui-web verify`.
 *
 * We import directly from `assert-governed-props.ts` rather than the
 * primitives barrel — the barrel transitively imports React, and we have no
 * need to render anything. This keeps the verifier a pure Node script.
 */
import {
  __resetGovernedPropsMemory,
  assertGovernedProps,
} from '../src/primitives/assert-governed-props';

interface Case {
  name: string;
  tag: string;
  props: { className?: string; style?: unknown };
  /** Exact number of warnings the scanner should emit. */
  expectedWarnings: number;
  /** Optional substrings every emitted warning set must collectively cover. */
  expectedSubstrings?: string[];
}

const goodCases: Case[] = [
  { name: 'no className, no style', tag: 'div', props: {}, expectedWarnings: 0 },
  {
    name: 'semantic role tokens',
    tag: 'div',
    props: { className: 'bg-primary text-foreground border border-border' },
    expectedWarnings: 0,
  },
  {
    name: 'arbitrary VARIANT data-state (not a value)',
    tag: 'div',
    props: { className: 'data-[state=open]:bg-primary' },
    expectedWarnings: 0,
  },
  {
    name: 'arbitrary VARIANT ampersand selector (not a value)',
    tag: 'span',
    props: { className: '[&_svg]:size-4' },
    expectedWarnings: 0,
  },
  {
    name: 'chained variants with brackets',
    tag: 'div',
    props: { className: 'data-[state=open]:hover:bg-primary' },
    expectedWarnings: 0,
  },
  {
    name: 'CSS variable assignment is legitimate theming',
    tag: 'div',
    props: { className: '[--ring:var(--brand)]' },
    expectedWarnings: 0,
  },
  {
    name: 'CSS variable assignment may carry hex (opt-in override)',
    tag: 'div',
    props: { className: '[--ring:#abcdef]' },
    expectedWarnings: 0,
  },
  {
    name: 'allowed inline style key (transform)',
    tag: 'div',
    props: { style: { transform: 'rotate(15deg)' } },
    expectedWarnings: 0,
  },
  {
    name: 'allowed inline style key (position)',
    tag: 'div',
    props: { style: { position: 'absolute' } },
    expectedWarnings: 0,
  },
  {
    name: 'allowed inline style key (display)',
    tag: 'div',
    props: { style: { display: 'flex' } },
    expectedWarnings: 0,
  },
];

const badCases: Case[] = [
  {
    name: 'arbitrary VALUE w-[33px]',
    tag: 'div',
    props: { className: 'w-[33px]' },
    expectedWarnings: 1,
    expectedSubstrings: ['arbitrary-value class', 'w-[33px]'],
  },
  {
    name: 'arbitrary VALUE text-[14px]',
    tag: 'p',
    props: { className: 'text-[14px]' },
    expectedWarnings: 1,
    expectedSubstrings: ['arbitrary-value class', 'text-[14px]'],
  },
  {
    name: 'hex color triggers two checks (arbitrary + hex)',
    tag: 'div',
    props: { className: 'bg-[#abc]' },
    expectedWarnings: 2,
    expectedSubstrings: ['arbitrary-value', 'hex color'],
  },
  {
    name: 'bare arbitrary CSS rule',
    tag: 'div',
    props: { className: '[transform:scale(1.05)]' },
    expectedWarnings: 1,
    expectedSubstrings: ['arbitrary-value'],
  },
  {
    name: 'raw palette text-red-500',
    tag: 'h1',
    props: { className: 'text-red-500' },
    expectedWarnings: 1,
    expectedSubstrings: ['raw-palette', 'text-red-500'],
  },
  {
    name: 'raw palette with opacity bg-zinc-200/50',
    tag: 'div',
    props: { className: 'bg-zinc-200/50' },
    expectedWarnings: 1,
    expectedSubstrings: ['raw-palette'],
  },
  {
    name: 'raw palette under variant data-[state=open]:text-blue-500',
    tag: 'div',
    props: { className: 'data-[state=open]:text-blue-500' },
    expectedWarnings: 1,
    expectedSubstrings: ['raw-palette'],
  },
  {
    name: 'inline style.padding',
    tag: 'div',
    props: { style: { padding: 8 } },
    expectedWarnings: 1,
    expectedSubstrings: ['style.padding'],
  },
  {
    name: 'inline style.color',
    tag: 'span',
    props: { style: { color: '#fff' } },
    expectedWarnings: 1,
    expectedSubstrings: ['style.color'],
  },
  {
    name: 'inline style.paddingInlineStart (web logical)',
    tag: 'div',
    props: { style: { paddingInlineStart: 8 } },
    expectedWarnings: 1,
    expectedSubstrings: ['style.paddingInlineStart'],
  },
  {
    name: 'inline style.boxShadow',
    tag: 'div',
    props: { style: { boxShadow: '0 1px 2px rgba(0,0,0,.1)' } },
    expectedWarnings: 1,
    expectedSubstrings: ['style.boxShadow'],
  },
  {
    name: 'mixed: bad class + bad style',
    tag: 'div',
    props: {
      className: 'w-[33px] text-red-500',
      style: { color: '#fff' },
    },
    expectedWarnings: 3,
    expectedSubstrings: ['arbitrary-value', 'raw-palette', 'style.color'],
  },
];

function runCase(c: Case): { ok: boolean; warnings: string[] } {
  __resetGovernedPropsMemory();
  const captured: string[] = [];
  const original = console.warn;
  // Capture console.warn output. Restore in `finally` so a thrown assertion
  // doesn't leak the override into other cases.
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
