/**
 * Component-layer integration smoke test.
 *
 * `verify-primitives.ts` covers the scanner in isolation. This script proves
 * the wiring one layer up: when a primitive function-component is invoked
 * with a violating prop, does `assertGovernedProps` actually fire?
 *
 * Function components in React are just functions — calling `Div({ ... })`
 * directly executes the body, runs the scanner, and returns a ReactElement.
 * We capture `console.warn` and assert the expected warnings appear. No
 * react-dom dependency required.
 *
 * Run via `pnpm --filter @bunny-ui/ui-web verify` (chained after
 * verify-primitives.ts).
 */
import { Div, P, Span } from '../src/primitives';
import { __resetGovernedPropsMemory } from '../src/primitives';
import { Heading } from '../src/ui/heading';

interface RenderCase {
  name: string;
  /** Invoke a primitive component as a plain function call. */
  invoke: () => unknown;
  expectedSubstrings: string[];
}

const cases: RenderCase[] = [
  {
    name: '<Div className="w-[33px]"> triggers arbitrary-value warning',
    invoke: () => Div({ className: 'w-[33px]', children: 'x' }),
    expectedSubstrings: ['<div>', 'arbitrary-value', 'w-[33px]'],
  },
  {
    name: '<Heading level={1} className="text-red-500"> triggers raw-palette warning',
    invoke: () => Heading({ level: 1, className: 'text-red-500', children: 'x' }),
    expectedSubstrings: ['<h1>', 'raw-palette', 'text-red-500'],
  },
  {
    name: '<P style={{ color }}> triggers governed-style warning',
    invoke: () => P({ style: { color: '#fff' }, children: 'x' }),
    expectedSubstrings: ['<p>', 'style.color'],
  },
  {
    name: '<Span> with hex color triggers two warnings (arbitrary + hex)',
    invoke: () => Span({ className: 'bg-[#abc]', children: 'x' }),
    expectedSubstrings: ['<span>', 'arbitrary-value', 'hex color'],
  },
  {
    name: '<Div className="bg-primary"> is silent (semantic token)',
    invoke: () => Div({ className: 'bg-primary text-foreground', children: 'x' }),
    expectedSubstrings: [],
  },
];

function runCase(c: RenderCase): { ok: boolean; warnings: string[] } {
  __resetGovernedPropsMemory();
  const captured: string[] = [];
  const original = console.warn;
  console.warn = (...args: unknown[]) => {
    captured.push(args.map((a) => String(a)).join(' '));
  };
  try {
    c.invoke();
  } finally {
    console.warn = original;
  }

  if (c.expectedSubstrings.length === 0) {
    return { ok: captured.length === 0, warnings: captured };
  }
  // Expect every required substring to appear in at least one warning.
  for (const sub of c.expectedSubstrings) {
    if (!captured.some((w) => w.includes(sub))) {
      return { ok: false, warnings: captured };
    }
  }
  return { ok: true, warnings: captured };
}

let passed = 0;
let failed = 0;
const failures: string[] = [];

for (const c of cases) {
  const { ok, warnings } = runCase(c);
  if (ok) {
    passed++;
  } else {
    failed++;
    failures.push(
      `FAIL — ${c.name}\n  expected substrings [${c.expectedSubstrings.join(', ')}]` +
        `\n  got ${warnings.length} warning(s): ${warnings.length === 0 ? '(none)' : '\n    - ' + warnings.join('\n    - ')}`
    );
  }
}

const total = passed + failed;
if (failed > 0) {
  console.error(`\n${failures.join('\n\n')}\n`);
  console.error(`verify-primitive-render: ${passed}/${total} cases passed (${failed} failed)`);
  process.exit(1);
}
console.log(`verify-primitive-render: ${passed}/${total} cases passed`);
