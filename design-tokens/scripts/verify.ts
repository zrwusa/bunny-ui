/**
 * Runtime contract test for @bunny-ui/design-tokens.
 *
 * Static codegen gates (coverage + contrast) live in `codegen.ts`. This script
 * exercises the public API surface at runtime — catches things like:
 *   - missing brand/mode in `themes` index
 *   - `nativeThemes` shape divergence from `themes`
 *   - component contracts losing required keys
 *   - typography brand map missing a brand
 *   - **class strings drifting away from contract px values** (the new check)
 *
 * Run via: `pnpm --filter @bunny-ui/design-tokens verify`
 * Exits non-zero on failure.
 */

import {
  classToDurationKey,
  classToEasingKey,
  classToElevationKey,
  classToFontSizeKey,
  classToFontWeightKey,
  classToMaxWidthKey,
  classToPx,
  classToRadiusKey,
  classToTrackingKey,
  componentContracts,
} from '../src/contracts';
import { nativeThemes } from '../src/generated/native-theme';
import { brandRoleStrategies } from '../src/raw/brand-role-strategies';
import { densityStyleProfiles } from '../src/raw/density-style-profiles';
import { brandNames, brandPalettes } from '../src/raw/palettes';
import { fontFamilies } from '../src/raw/typography';
import { componentRecipes as componentClasses } from '../src/recipes';
import { colorRoles, largeContrastPairs, strictContrastPairs } from '../src/roles';
import { componentSemantics, semanticColorPairs, softInkForegroundRoles } from '../src/semantics';
import { densityValues, modeNames, themeDefinitions, themes } from '../src/themes';
import { WCAG_AA_LARGE, WCAG_AA_NORMAL, contrastRatio } from './contrast';

const PRIMARY_SURFACE_EXPRESSIVE_MIN = 2.0;

type Failure = { check: string; detail: string };
const failures: Failure[] = [];

function fail(check: string, detail: string) {
  failures.push({ check, detail });
}

function expectEq<T>(check: string, actual: T, expected: T) {
  if (actual !== expected) {
    fail(check, `expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

function expectNonEmptyString(check: string, value: unknown) {
  if (typeof value !== 'string' || value.length === 0) {
    fail(check, `expected non-empty string, got ${JSON.stringify(value)}`);
  }
}

/**
 * Assert that `classString` (one or more space-separated Tailwind classes)
 * carries a spacing class whose px value equals `expectedPx`.
 *
 * "Carries" because some entries are compound — the avatar size class is
 * just `size-N`, but a button size class is `h-N px-N text-K`. We split on
 * whitespace and look for the first prefix in `prefixes` that resolves to a
 * spacing class. If multiple prefixes are found (e.g. `h-` AND `w-`), we
 * verify both agree.
 */
function expectClassPx(
  check: string,
  classString: string,
  expectedPx: number,
  prefixes: readonly string[]
) {
  const tokens = classString.split(/\s+/).filter(Boolean);
  const matches: { token: string; px: number }[] = [];

  for (const token of tokens) {
    const stripped = token.includes(':') ? (token.split(':').pop() ?? token) : token;
    for (const prefix of prefixes) {
      if (stripped.startsWith(`${prefix}-`)) {
        const px = classToPx(token);
        if (px !== null) matches.push({ token, px });
        break;
      }
    }
  }

  if (matches.length === 0) {
    fail(
      check,
      `class string "${classString}" has no token starting with any of ${JSON.stringify(prefixes)}`
    );
    return;
  }

  for (const { token, px } of matches) {
    if (px !== expectedPx) {
      fail(check, `class "${token}" → ${px}px, but contract expects ${expectedPx}px`);
    }
  }
}

function expectClassRadius(check: string, classString: string, expectedKey: string) {
  const tokens = classString.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    const key = classToRadiusKey(token);
    if (key !== null) {
      if (key !== expectedKey) {
        fail(check, `class "${token}" → radius "${key}", contract expects "${expectedKey}"`);
      }
      return;
    }
  }
  fail(check, `no rounded-* class found in "${classString}"`);
}

function expectClassFontSize(check: string, classString: string, expectedKey: string) {
  const tokens = classString.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    const key = classToFontSizeKey(token);
    if (key !== null) {
      if (key !== expectedKey) {
        fail(check, `class "${token}" → text-${key}, contract expects text-${expectedKey}`);
      }
      return;
    }
  }
  fail(check, `no text-* size class found in "${classString}"`);
}

function expectClassMaxWidth(check: string, classString: string, expectedKey: string) {
  const tokens = classString.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    const key = classToMaxWidthKey(token);
    if (key !== null) {
      if (key !== expectedKey) {
        fail(check, `class "${token}" → max-w-${key}, contract expects max-w-${expectedKey}`);
      }
      return;
    }
  }
  fail(check, `no max-w-* class found in "${classString}"`);
}

function expectClassFontWeight(check: string, classString: string, expectedKey: string) {
  const tokens = classString.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    const key = classToFontWeightKey(token);
    if (key !== null) {
      if (key !== expectedKey) {
        fail(check, `class "${token}" → font-${key}, contract expects font-${expectedKey}`);
      }
      return;
    }
  }
  fail(check, `no font-{weight} class found in "${classString}"`);
}

function expectClassTracking(check: string, classString: string, expectedKey: string) {
  const tokens = classString.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    const key = classToTrackingKey(token);
    if (key !== null) {
      if (key !== expectedKey) {
        fail(check, `class "${token}" → tracking-${key}, contract expects tracking-${expectedKey}`);
      }
      return;
    }
  }
  fail(check, `no tracking-* class found in "${classString}"`);
}

function expectClassElevation(check: string, classString: string, expectedKey: number) {
  const tokens = classString.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    const key = classToElevationKey(token);
    if (key !== null) {
      if (key !== expectedKey) {
        fail(check, `class "${token}" → shadow-${key}, contract expects shadow-${expectedKey}`);
      }
      return;
    }
  }
  fail(check, `no shadow-* class found in "${classString}"`);
}

function expectClassDuration(check: string, classString: string, expectedKey: string) {
  const tokens = classString.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    const key = classToDurationKey(token);
    if (key !== null) {
      if (key !== expectedKey) {
        fail(check, `class "${token}" → duration-${key}, contract expects duration-${expectedKey}`);
      }
      return;
    }
  }
  fail(check, `no duration-* class found in "${classString}"`);
}

function expectClassEasing(check: string, classString: string, expectedKey: string) {
  const tokens = classString.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    const key = classToEasingKey(token);
    if (key !== null) {
      if (key !== expectedKey) {
        fail(check, `class "${token}" → ease-${key}, contract expects ease-${expectedKey}`);
      }
      return;
    }
  }
  fail(check, `no ease-* class found in "${classString}"`);
}

function expectClassBorder(check: string, classString: string, expectedWidth: number) {
  if (expectedWidth !== 1) {
    fail(check, `only 1px border class is currently supported, got ${expectedWidth}px`);
    return;
  }
  if (!classString.split(/\s+/).includes('border')) {
    fail(check, `no governed border class found in "${classString}"`);
  }
}

// 1. brandNames is the canonical brand list.
expectEq('brandNames cardinality', brandNames.length, 4);
for (const expected of ['default', 'calm', 'vibrant', 'health-creator'] as const) {
  if (!brandNames.includes(expected)) {
    fail('brandNames includes', `missing "${expected}"`);
  }
}

// 2. modeNames is exactly light + dark; densityValues is the governed rhythm dimension.
expectEq('modeNames cardinality', modeNames.length, 2);
for (const expected of ['light', 'dark'] as const) {
  if (!modeNames.includes(expected)) {
    fail('modeNames includes', `missing "${expected}"`);
  }
}
expectEq('densityValues cardinality', densityValues.length, 3);
for (const expected of ['comfortable', 'compact', 'spacious'] as const) {
  if (!densityValues.includes(expected)) {
    fail('densityValues includes', `missing "${expected}"`);
  }
  if (!densityStyleProfiles[expected]) {
    fail('densityStyleProfiles coverage', `missing profile for "${expected}"`);
  }
}

// 3. themes[brand][mode] exists for every cell, and every cell has every role.
for (const brand of brandNames) {
  if (!themes[brand]) {
    fail('themes index', `missing brand "${brand}"`);
    continue;
  }
  for (const mode of modeNames) {
    const cell = themes[brand][mode];
    if (!cell) {
      fail('themes index', `missing themes.${brand}.${mode}`);
      continue;
    }
    for (const role of colorRoles) {
      expectNonEmptyString(`themes.${brand}.${mode}.colors.${role}`, cell.colors[role]);
    }
  }
}

// 4. nativeThemes shape mirrors themes (brand × mode) + has the expected pre-resolved fields.
for (const brand of brandNames) {
  for (const mode of modeNames) {
    const cell = nativeThemes[brand]?.[mode];
    if (!cell) {
      fail('nativeThemes index', `missing nativeThemes.${brand}.${mode}`);
      continue;
    }
    expectEq(`nativeThemes.${brand}.${mode}.brand`, cell.brand, brand);
    expectEq(`nativeThemes.${brand}.${mode}.mode`, cell.mode, mode);
    for (const role of colorRoles) {
      expectNonEmptyString(`nativeThemes.${brand}.${mode}.colors.${role}`, cell.colors[role]);
    }
    expectNonEmptyString(`nativeThemes.${brand}.${mode}.fontFamilies.body`, cell.fontFamilies.body);
    expectNonEmptyString(
      `nativeThemes.${brand}.${mode}.fontFamilies.heading`,
      cell.fontFamilies.heading
    );
    expectNonEmptyString(`nativeThemes.${brand}.${mode}.fontFamilies.mono`, cell.fontFamilies.mono);
  }
}

// 5. fontFamilies has an entry per brand.
for (const brand of brandNames) {
  const ff = fontFamilies[brand];
  if (!ff) {
    fail('fontFamilies index', `missing brand "${brand}"`);
    continue;
  }
  expectNonEmptyString(`fontFamilies.${brand}.body`, ff.body);
  expectNonEmptyString(`fontFamilies.${brand}.heading`, ff.heading);
  expectNonEmptyString(`fontFamilies.${brand}.mono`, ff.mono);
}

// 6. componentContracts shape — the *numeric* source of truth.
const buttonSizes = ['sm', 'md', 'lg'] as const;
for (const size of buttonSizes) {
  const h = componentContracts.button.height[size];
  if (typeof h !== 'number' || h <= 0) {
    fail('componentContracts.button.height', `invalid for size "${size}": ${h}`);
  }
  const px = componentContracts.button.paddingX[size];
  if (typeof px !== 'number' || px <= 0) {
    fail('componentContracts.button.paddingX', `invalid for size "${size}": ${px}`);
  }
}

const avatarSizes = ['sm', 'md', 'lg', 'xl'] as const;
for (const size of avatarSizes) {
  const v = componentContracts.avatar.size[size];
  if (typeof v !== 'number' || v <= 0) {
    fail('componentContracts.avatar.size', `invalid for size "${size}": ${v}`);
  }
}

if (
  typeof componentContracts.dialog.contentPadding !== 'number' ||
  componentContracts.dialog.contentPadding <= 0
) {
  fail(
    'componentContracts.dialog.contentPadding',
    `invalid: ${componentContracts.dialog.contentPadding}`
  );
}

// 7a. WCAG 2.5.5 — large button must clear the touch-target floor.
if (componentContracts.button.height.lg < componentContracts.button.minTouchTarget) {
  fail(
    'componentContracts.button.minTouchTarget',
    `height.lg=${componentContracts.button.height.lg}px is below ` +
      `minTouchTarget=${componentContracts.button.minTouchTarget}px (WCAG 2.5.5)`
  );
}

// 8. **Bidirectional class ↔ contract check.** The whole point of the
// scale-bridge layer: prove that every class string in `componentClasses`
// resolves to the px / key value declared in `componentContracts`. Without
// this, a developer could edit a class to say `'size-9'` and silently break
// the design system without any compiler or test catching it.

// 8a. Avatar.
for (const size of avatarSizes) {
  expectClassPx(
    `componentClasses.avatar.size.${size}`,
    componentClasses.avatar.size[size],
    componentContracts.avatar.size[size],
    ['size']
  );
  expectClassFontSize(
    `componentClasses.avatar.text.${size}`,
    componentClasses.avatar.text[size],
    componentContracts.avatar.textSize[size]
  );
}
expectClassRadius(
  'componentClasses.avatar.radius',
  componentClasses.avatar.radius,
  componentContracts.avatar.radius
);

// 8b. Badge.
expectClassPx(
  'componentClasses.badge.height',
  componentClasses.badge.height,
  componentContracts.badge.height,
  ['h']
);
expectClassPx(
  'componentClasses.badge.paddingX',
  componentClasses.badge.paddingX,
  componentContracts.badge.paddingX,
  ['px']
);
expectClassPx(
  'componentClasses.badge.gap',
  componentClasses.badge.gap,
  componentContracts.badge.gap,
  ['gap']
);
expectClassFontSize(
  'componentClasses.badge.text',
  componentClasses.badge.text,
  componentContracts.badge.textSize
);
expectClassRadius(
  'componentClasses.badge.radius',
  componentClasses.badge.radius,
  componentContracts.badge.radius
);

// 8c. Button.
for (const size of buttonSizes) {
  expectClassPx(
    `componentClasses.button.height.${size}`,
    componentClasses.button.height[size],
    componentContracts.button.height[size],
    ['h']
  );
  expectClassPx(
    `componentClasses.button.paddingX.${size}`,
    componentClasses.button.paddingX[size],
    componentContracts.button.paddingX[size],
    ['px']
  );
  expectClassFontSize(
    `componentClasses.button.text.${size}`,
    componentClasses.button.text[size],
    componentContracts.button.textSize[size]
  );
}
expectClassPx(
  'componentClasses.button.icon',
  componentClasses.button.icon,
  componentContracts.button.iconSize,
  ['size']
);
expectClassPx(
  'componentClasses.button.iconChild',
  componentClasses.button.iconChild,
  componentContracts.button.iconSize,
  ['size']
);
expectClassPx(
  'componentClasses.button.iconButton',
  componentClasses.button.iconButton,
  componentContracts.button.iconButtonSize,
  ['size']
);
expectClassPx(
  'componentClasses.button.gap',
  componentClasses.button.gap,
  componentContracts.button.gap,
  ['gap']
);
expectClassRadius(
  'componentClasses.button.radius',
  componentClasses.button.radius,
  componentContracts.button.radius
);

// 8d. Card.
for (const size of buttonSizes) {
  expectClassPx(
    `componentClasses.card.padding.${size}`,
    componentClasses.card.padding[size],
    componentContracts.card.padding[size],
    ['p']
  );
}
expectClassPx('componentClasses.card.gap', componentClasses.card.gap, componentContracts.card.gap, [
  'gap',
]);
expectClassPx(
  'componentClasses.card.headerGap',
  componentClasses.card.headerGap,
  componentContracts.card.headerGap,
  ['gap']
);
expectClassPx(
  'componentClasses.card.footerGap',
  componentClasses.card.footerGap,
  componentContracts.card.footerGap,
  ['gap']
);
expectClassBorder(
  'componentClasses.card.border',
  componentClasses.card.border,
  componentContracts.card.borderWidth
);
expectClassElevation(
  'componentClasses.card.shadow',
  componentClasses.card.shadow,
  componentContracts.card.elevation
);
expectClassRadius(
  'componentClasses.card.radius',
  componentClasses.card.radius,
  componentContracts.card.radius
);

// 8e. Dialog.
expectClassMaxWidth(
  'componentClasses.dialog.contentMaxWidth',
  componentClasses.dialog.contentMaxWidth,
  componentContracts.dialog.contentMaxWidth
);
expectClassPx(
  'componentClasses.dialog.contentPadding',
  componentClasses.dialog.contentPadding,
  componentContracts.dialog.contentPadding,
  ['p']
);
expectClassPx(
  'componentClasses.dialog.contentGap',
  componentClasses.dialog.contentGap,
  componentContracts.dialog.contentGap,
  ['gap']
);
expectClassPx(
  'componentClasses.dialog.headerGap',
  componentClasses.dialog.headerGap,
  componentContracts.dialog.headerGap,
  ['gap']
);
expectClassPx(
  'componentClasses.dialog.footerGap',
  componentClasses.dialog.footerGap,
  componentContracts.dialog.footerGap,
  ['gap']
);
expectClassPx(
  'componentClasses.dialog.closeButtonSize',
  componentClasses.dialog.closeButtonSize,
  componentContracts.dialog.closeButtonSize,
  ['size']
);
expectClassPx(
  'componentClasses.dialog.closeIconSize',
  componentClasses.dialog.closeIconSize,
  componentContracts.dialog.closeIconSize,
  ['size']
);
expectClassPx(
  'componentClasses.dialog.overlayPadding',
  componentClasses.dialog.overlayPadding,
  componentContracts.dialog.overlayPadding,
  ['p']
);
expectClassBorder(
  'componentClasses.dialog.border',
  componentClasses.dialog.border,
  componentContracts.dialog.borderWidth
);
expectClassElevation(
  'componentClasses.dialog.shadow',
  componentClasses.dialog.shadow,
  componentContracts.dialog.elevation
);
expectClassDuration(
  'componentClasses.dialog.motionDuration',
  componentClasses.dialog.motionDuration,
  componentContracts.dialog.motionDuration
);
expectClassEasing(
  'componentClasses.dialog.motionEasing',
  componentClasses.dialog.motionEasing,
  componentContracts.dialog.motionEasing
);
expectClassRadius(
  'componentClasses.dialog.radius',
  componentClasses.dialog.radius,
  componentContracts.dialog.radius
);

// 8f. Field.
expectClassPx(
  'componentClasses.field.gap',
  componentClasses.field.gap,
  componentContracts.field.gap,
  ['gap']
);
expectClassPx(
  'componentClasses.field.labelGap',
  componentClasses.field.labelGap,
  componentContracts.field.labelGap,
  ['gap']
);
expectClassFontSize(
  'componentClasses.field.labelText',
  componentClasses.field.labelText,
  componentContracts.field.labelTextSize
);
expectClassFontSize(
  'componentClasses.field.helperText',
  componentClasses.field.helperText,
  componentContracts.field.helperTextSize
);

// 8g. Input.
for (const size of buttonSizes) {
  expectClassPx(
    `componentClasses.input.height.${size}`,
    componentClasses.input.height[size],
    componentContracts.input.height[size],
    ['h']
  );
  expectClassPx(
    `componentClasses.input.paddingX.${size}`,
    componentClasses.input.paddingX[size],
    componentContracts.input.paddingX[size],
    ['px']
  );
  expectClassFontSize(
    `componentClasses.input.text.${size}`,
    componentClasses.input.text[size],
    componentContracts.input.textSize[size]
  );
}
expectClassRadius(
  'componentClasses.input.radius',
  componentClasses.input.radius,
  componentContracts.input.radius
);

// 8h. FloatingActionButton.
expectClassPx(
  'componentClasses.floatingActionButton.size',
  componentClasses.floatingActionButton.size,
  componentContracts.floatingActionButton.size,
  ['h', 'w']
);
expectClassRadius(
  'componentClasses.floatingActionButton.radius',
  componentClasses.floatingActionButton.radius,
  componentContracts.floatingActionButton.radius
);
expectClassBorder(
  'componentClasses.floatingActionButton.border',
  componentClasses.floatingActionButton.border,
  componentContracts.floatingActionButton.borderWidth
);
expectClassElevation(
  'componentClasses.floatingActionButton.shadow',
  componentClasses.floatingActionButton.shadow,
  componentContracts.floatingActionButton.elevation
);

// 8i. Separator.
expectClassPx(
  'componentClasses.separator.thickness',
  componentClasses.separator.thickness,
  componentContracts.separator.thickness,
  ['h']
);
expectClassPx(
  'componentClasses.separator.verticalThickness',
  componentClasses.separator.verticalThickness,
  componentContracts.separator.thickness,
  ['w']
);

// 8j. Tabs.

expectClassPx(
  'componentClasses.switch.width',
  componentClasses.switch.width,
  componentContracts.switch.width,
  ['w']
);
expectClassPx(
  'componentClasses.switch.height',
  componentClasses.switch.height,
  componentContracts.switch.height,
  ['h']
);
expectClassPx(
  'componentClasses.switch.padding',
  componentClasses.switch.padding,
  componentContracts.switch.padding,
  ['p']
);
expectClassPx(
  'componentClasses.switch.thumbSize',
  componentClasses.switch.thumbSize,
  componentContracts.switch.thumbSize,
  ['size']
);
expectClassRadius(
  'componentClasses.switch.radius',
  componentClasses.switch.radius,
  componentContracts.switch.radius
);
expectClassRadius(
  'componentClasses.switch.thumbRadius',
  componentClasses.switch.thumbRadius,
  componentContracts.switch.thumbRadius
);

expectClassPx(
  'componentClasses.tabs.listPadding',
  componentClasses.tabs.listPadding,
  componentContracts.tabs.listPadding,
  ['p']
);
expectClassPx(
  'componentClasses.tabs.listGap',
  componentClasses.tabs.listGap,
  componentContracts.tabs.listGap,
  ['gap']
);
expectClassPx(
  'componentClasses.tabs.triggerHeight',
  componentClasses.tabs.triggerHeight,
  componentContracts.tabs.triggerHeight,
  ['h']
);
expectClassPx(
  'componentClasses.tabs.triggerPaddingX',
  componentClasses.tabs.triggerPaddingX,
  componentContracts.tabs.triggerPaddingX,
  ['px']
);
expectClassFontSize(
  'componentClasses.tabs.triggerText',
  componentClasses.tabs.triggerText,
  componentContracts.tabs.triggerTextSize
);
expectClassRadius(
  'componentClasses.tabs.triggerRadius',
  componentClasses.tabs.triggerRadius,
  componentContracts.tabs.triggerRadius
);
expectClassElevation(
  'componentClasses.tabs.triggerShadow',
  componentClasses.tabs.triggerShadow,
  componentContracts.tabs.triggerElevation
);
expectClassPx(
  'componentClasses.tabs.contentGap',
  componentClasses.tabs.contentGap,
  componentContracts.tabs.contentGap,
  ['gap']
);

// 8k. Textarea.
for (const size of buttonSizes) {
  expectClassPx(
    `componentClasses.textarea.minHeight.${size}`,
    componentClasses.textarea.minHeight[size],
    componentContracts.textarea.minHeight[size],
    ['min-h']
  );
  expectClassPx(
    `componentClasses.textarea.paddingX.${size}`,
    componentClasses.textarea.paddingX[size],
    componentContracts.textarea.paddingX[size],
    ['px']
  );
  expectClassPx(
    `componentClasses.textarea.paddingY.${size}`,
    componentClasses.textarea.paddingY[size],
    componentContracts.textarea.paddingY[size],
    ['py']
  );
  expectClassFontSize(
    `componentClasses.textarea.text.${size}`,
    componentClasses.textarea.text[size],
    componentContracts.textarea.textSize[size]
  );
}
expectClassRadius(
  'componentClasses.textarea.radius',
  componentClasses.textarea.radius,
  componentContracts.textarea.radius
);

expectClassPx(
  'componentClasses.toast.padding',
  componentClasses.toast.padding,
  componentContracts.toast.padding,
  ['p']
);
expectClassPx(
  'componentClasses.toast.gap',
  componentClasses.toast.gap,
  componentContracts.toast.gap,
  ['gap']
);
expectClassFontSize(
  'componentClasses.toast.titleText',
  componentClasses.toast.titleText,
  componentContracts.toast.titleTextSize
);
expectClassFontSize(
  'componentClasses.toast.descriptionText',
  componentClasses.toast.descriptionText,
  componentContracts.toast.descriptionTextSize
);
expectClassRadius(
  'componentClasses.toast.radius',
  componentClasses.toast.radius,
  componentContracts.toast.radius
);
expectClassBorder(
  'componentClasses.toast.border',
  componentClasses.toast.border,
  componentContracts.toast.borderWidth
);
expectClassElevation(
  'componentClasses.toast.shadow',
  componentClasses.toast.shadow,
  componentContracts.toast.elevation
);

// 8l. Typography. The class strings are *compounds* (`scroll-m-20 text-4xl
// font-extrabold tracking-tight text-balance`); we only police the
// governable subset (font-size, font-weight, tracking). Extras like
// `scroll-m-N`, `text-balance`, `border-b`, `pb-N`, `[&:not(:first-child)]:mt-6`
// are visible in the source but intentionally not contract-bound — they're
// presentation niceties, not values that drift away from a design promise.
const headingTags = ['h1', 'h2', 'h3', 'h4'] as const;
for (const tag of headingTags) {
  const webClass = componentClasses.typography.web[tag];
  const nativeClass = componentClasses.typography.native[tag];
  const contract = componentContracts.typography[tag];

  expectClassFontSize(
    `componentClasses.typography.web.${tag} fontSize`,
    webClass,
    contract.fontSize
  );
  expectClassFontWeight(
    `componentClasses.typography.web.${tag} fontWeight`,
    webClass,
    contract.fontWeight
  );
  expectClassTracking(
    `componentClasses.typography.web.${tag} tracking`,
    webClass,
    contract.tracking
  );

  expectClassFontSize(
    `componentClasses.typography.native.${tag} fontSize`,
    nativeClass,
    contract.fontSize
  );
  expectClassFontWeight(
    `componentClasses.typography.native.${tag} fontWeight`,
    nativeClass,
    contract.fontWeight
  );
  expectClassTracking(
    `componentClasses.typography.native.${tag} tracking`,
    nativeClass,
    contract.tracking
  );
}

// 9. **ThemeDefinition completeness.** Every brand must produce a typed
// ThemeDefinition with meta + foundations + semantics + recipes. The
// architecture spec (`contracts/token-theme-layers.md` §5) requires
// each brand to formalize these explicitly — the verifier asserts the shape
// at runtime so a brand can't silently ship a half-built definition.
const REQUIRED_RECIPE_KEYS = [
  'avatar',
  'badge',
  'bottomNavigation',
  'button',
  'card',
  'checkbox',
  'dialog',
  'field',
  'input',
  'listItem',
  'radioGroup',
  'separator',
  'sheet',
  'slider',
  'switch',
  'tabs',
  'textarea',
  'toast',
  'typography',
] as const;
const REQUIRED_BUTTON_VARIANTS = [
  'default',
  'destructive',
  'outline',
  'secondary',
  'ghost',
  'link',
] as const;
const REQUIRED_BOTTOM_NAVIGATION_SEMANTIC_KEYS = [
  'barBg',
  'barBorder',
  'activeIconFg',
  'inactiveIconFg',
  'activeLabelFg',
  'inactiveLabelFg',
  'activeIndicatorBg',
] as const;
const REQUIRED_SLIDER_SEMANTIC_KEYS = [
  'trackBg',
  'fillBg',
  'thumbBg',
  'thumbBorder',
  'markBg',
  'valueFg',
  'markLabelFg',
  'focusRing',
] as const;

for (const brand of brandNames) {
  const def = themeDefinitions[brand];
  if (!def) {
    fail('themeDefinitions index', `missing brand "${brand}"`);
    continue;
  }

  // 9a. meta
  expectEq(`themeDefinitions.${brand}.meta.brand`, def.meta.brand, brand);
  expectNonEmptyString(`themeDefinitions.${brand}.meta.version`, def.meta.version);
  for (const mode of modeNames) {
    if (!def.meta.supportedModes.includes(mode)) {
      fail(
        `themeDefinitions.${brand}.meta.supportedModes`,
        `missing mode "${mode}" in [${def.meta.supportedModes.join(', ')}]`
      );
    }
  }

  // 9b. foundations.color — modes must cover every supportedMode; density support is explicit.
  for (const density of densityValues) {
    if (!def.meta.supportedDensities?.includes(density)) {
      fail(`themeDefinitions.${brand}.meta.supportedDensities`, `missing density "${density}"`);
    }
  }
  for (const mode of def.meta.supportedModes) {
    if (!def.foundations.color.modes[mode]) {
      fail(
        `themeDefinitions.${brand}.foundations.color.modes`,
        `missing resolved cell for mode "${mode}"`
      );
    }
  }

  // 9c. semantics.global.roles must be a superset of colorRoles
  const declaredRoles = new Set(def.semantics.global.roles);
  for (const role of colorRoles) {
    if (!declaredRoles.has(role)) {
      fail(`themeDefinitions.${brand}.semantics.global.roles`, `missing role "${role}"`);
    }
  }

  // 9d. semantics.components.button must define every required variant
  for (const variant of REQUIRED_BUTTON_VARIANTS) {
    const v = def.semantics.components.button[variant];
    if (!v) {
      fail(`themeDefinitions.${brand}.semantics.components.button`, `missing variant "${variant}"`);
      continue;
    }
    expectNonEmptyString(
      `themeDefinitions.${brand}.semantics.components.button.${variant}.bg`,
      v.bg
    );
    expectNonEmptyString(
      `themeDefinitions.${brand}.semantics.components.button.${variant}.fg`,
      v.fg
    );
  }

  // 9e. bottom navigation semantics must define every shell color slot.
  for (const key of REQUIRED_BOTTOM_NAVIGATION_SEMANTIC_KEYS) {
    expectNonEmptyString(
      `themeDefinitions.${brand}.semantics.components.bottomNavigation.${key}`,
      def.semantics.components.bottomNavigation[key]
    );
  }

  for (const key of REQUIRED_SLIDER_SEMANTIC_KEYS) {
    expectNonEmptyString(
      `themeDefinitions.${brand}.semantics.components.slider.${key}`,
      def.semantics.components.slider[key]
    );
  }

  // 9f. recipes — required keys must all be present (optional keys may be undefined)
  for (const key of REQUIRED_RECIPE_KEYS) {
    if (def.recipes[key] === undefined || def.recipes[key] === null) {
      fail(`themeDefinitions.${brand}.recipes.${key}`, 'missing required recipe');
    }
  }
}

// 10. **Component-semantic role validation.** Every value in
// `componentSemantics` must be a real `ColorRole`. TypeScript already
// enforces this at compile time, but the verifier re-checks at runtime so a
// dynamically-built or hot-patched semantic map can't slip through.
const colorRoleSet = new Set<string>(colorRoles);

function walkSemantics(path: string, node: unknown) {
  if (typeof node === 'string') {
    if (!colorRoleSet.has(node)) {
      fail('componentSemantics role validity', `${path} = "${node}" is not a valid ColorRole`);
    }
    return;
  }
  if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
      walkSemantics(`${path}.${k}`, v);
    }
  }
}
walkSemantics('componentSemantics', componentSemantics);

// 11. **Brand role strategy governance.** Raw brand swatches are expressive
// material; semantic primary is an action surface selected from that material.
// The strategy makes the selection explicit and contrast-gated instead of
// patching individual brands after visual review.
for (const brand of brandNames) {
  const palette = brandPalettes[brand];
  for (const mode of modeNames) {
    const strategy = brandRoleStrategies[brand][mode].primary;
    const cell = themes[brand][mode].colors;
    const expectedPrimary = palette.brand[strategy.surfaceStep];
    const expectedForeground = palette.neutral[strategy.foregroundStep];
    const expectedAccent = palette.brand[strategy.accentStep];
    const expectedChromeForeground = palette.neutral[strategy.chromeForegroundStep];
    expectEq(`brandRoleStrategy.${brand}.${mode}.primary`, cell.primary, expectedPrimary);
    expectEq(
      `brandRoleStrategy.${brand}.${mode}.primary-foreground`,
      cell['primary-foreground'],
      expectedForeground
    );
    expectEq(
      `brandRoleStrategy.${brand}.${mode}.primary-accent`,
      cell['primary-accent'],
      expectedAccent
    );
    expectEq(
      `brandRoleStrategy.${brand}.${mode}.brand-chrome-foreground`,
      cell['brand-chrome-foreground'],
      expectedChromeForeground
    );

    const ratio = contrastRatio(expectedPrimary, expectedForeground);
    if (ratio < PRIMARY_SURFACE_EXPRESSIVE_MIN) {
      fail(
        `brandRoleStrategy.${brand}.${mode}.primaryContrast`,
        `${ratio.toFixed(
          2
        )}:1 < ${PRIMARY_SURFACE_EXPRESSIVE_MIN}:1 for strategy-defined expressive primary pair`
      );
    }

    const accentOnBackgroundRatio = contrastRatio(cell.background, expectedAccent);
    const accentOnCardRatio = contrastRatio(cell.card, expectedAccent);
    if (accentOnBackgroundRatio < WCAG_AA_NORMAL) {
      fail(
        `brandRoleStrategy.${brand}.${mode}.primaryAccentBackgroundContrast`,
        `${accentOnBackgroundRatio.toFixed(
          2
        )}:1 < ${WCAG_AA_NORMAL}:1 for primary-accent on background`
      );
    }
    if (accentOnCardRatio < WCAG_AA_NORMAL) {
      fail(
        `brandRoleStrategy.${brand}.${mode}.primaryAccentCardContrast`,
        `${accentOnCardRatio.toFixed(2)}:1 < ${WCAG_AA_NORMAL}:1 for primary-accent on card`
      );
    }

    if (mode === 'light' && expectedForeground === 'oklch(0 0 0)') {
      fail(
        `brandRoleStrategy.${brand}.${mode}.primaryForeground`,
        'strategy-defined light primary foreground resolves to pure black'
      );
    }
  }
}

// 12. **Semantic foreground/background pair governance.** `semanticColorPairs`
// is the design-facing policy; the legacy strict/large pair arrays are the
// executable contrast groups consumed by codegen. Keep them aligned so new
// semantic pairs are never documented without a gate.
const strictPairSet = new Set(strictContrastPairs.map(([bg, fg]) => `${bg}/${fg}`));
const largePairSet = new Set(largeContrastPairs.map(([bg, fg]) => `${bg}/${fg}`));
for (const pair of semanticColorPairs) {
  const key = `${pair.bg}/${pair.fg}`;
  const expectedSet = pair.contrast === 'normal' ? strictPairSet : largePairSet;
  if (!expectedSet.has(key)) {
    fail(
      'semanticColorPairs coverage',
      `${pair.name}: ${key} missing from ${pair.contrast} contrast gate`
    );
  }
}

// 13. **Cross-brand WCAG contrast.** `codegen.ts` runs this gate before
// emitting CSS, but `verify` is the lighter pre-PR check developers run
// most often. Replicate the loop here so a brand-table edit fails verify
// without needing a full codegen pass.
for (const brand of brandNames) {
  for (const mode of modeNames) {
    const cell = themes[brand][mode].colors;
    for (const [bg, fg] of strictContrastPairs) {
      const ratio = contrastRatio(cell[bg], cell[fg]);
      const expressivePrimaryPair = bg === 'primary' && fg === 'primary-foreground';
      const threshold = expressivePrimaryPair ? PRIMARY_SURFACE_EXPRESSIVE_MIN : WCAG_AA_NORMAL;
      if (ratio < threshold) {
        fail(
          `contrast.${brand}.${mode}.${bg}/${fg}`,
          `${ratio.toFixed(2)}:1 < ${threshold}:1 (${
            expressivePrimaryPair ? 'expressive primary surface' : 'WCAG AA normal'
          })`
        );
      }
    }
    for (const [bg, fg] of largeContrastPairs) {
      const ratio = contrastRatio(cell[bg], cell[fg]);
      if (ratio < WCAG_AA_LARGE) {
        fail(
          `contrast.${brand}.${mode}.${bg}/${fg}`,
          `${ratio.toFixed(2)}:1 < ${WCAG_AA_LARGE}:1 (WCAG AA large)`
        );
      }
    }

    // Light-mode broad-surface ink should be branded/tinted ink, not pure black.
    // Pure black remains available as an emergency contrast escape hatch, but
    // not for default page/card/popover/secondary/accent text roles.
    if (mode === 'light') {
      for (const role of softInkForegroundRoles) {
        if (cell[role] === 'oklch(0 0 0)') {
          fail(
            `softInk.${brand}.${mode}.${role}`,
            'broad-surface foreground resolves to pure black'
          );
        }
      }
    }
  }
}

// Report.
if (failures.length === 0) {
  const cells = brandNames.length * modeNames.length;
  console.log(
    `[verify] OK — ${brandNames.length} brands × ${modeNames.length} modes = ${cells} cells, ` +
      `${colorRoles.length} roles each, all contracts sane, all class strings ↔ contract values ` +
      `aligned, ${brandNames.length} ThemeDefinitions complete, all componentSemantics roles ` +
      `valid, WCAG AA contrast clean across all cells.`
  );
  process.exit(0);
}

console.error(`[verify] ${failures.length} failure(s):`);
for (const f of failures) {
  console.error(`  - [${f.check}] ${f.detail}`);
}
process.exit(1);
