# Gruvbox Light theme

## Goal

Add a third theme, "Gruvbox Light", alongside the existing "Gruvbox Dark" and
"Gruvbox Dark Hard", following the medium-contrast pattern of plain
"Gruvbox Dark" (no explicit `terminal` xterm palette — colors derive from the
MUI palette like the base dark theme does).

## Palette additions (`src/themes.ts`)

The existing `gruvbox` object already contains the dark0/dark1/dark2/dark4
shades (as `bg0`/`bg1`/`bg2`/`bg4`) and the light1/light2/light4 shades (as
`fg1`/`fg2`/`fg4`), reused from upstream gruvbox — dark-theme backgrounds are
dark shades, dark-theme text is light shades. A light theme needs the
reverse, plus lighter backgrounds than any currently defined and gruvbox's
"faded" accent set (tuned for contrast on light backgrounds, the counterpart
to "bright" which is tuned for dark backgrounds). Add:

```ts
light0Hard: '#f9f5d7',
light0: '#fbf1c7',
dark1: '#3c3836',   // alias of bg1, named for its role as light-theme text
dark2: '#504945',   // alias of bg2
dark4: '#7c6f64',   // alias of bg4
fadedRed: '#9d0006',
fadedGreen: '#79740e',
fadedYellow: '#b57614',
fadedBlue: '#076678',
fadedPurple: '#8f3f71',
fadedAqua: '#427b58',
fadedOrange: '#af3a03',
```

(`light1`/`light2`/`light4` are not added as new keys — they're the same
values as the existing `fg1`/`fg2`/`fg4`, so the theme below reuses those
directly.)

## New theme: `gruvboxLight`

```ts
export const gruvboxLight: AppTheme = {
  name: 'Gruvbox Light',
  base: 'light',
  primary: gruvbox.fadedOrange,
  secondary: gruvbox.fadedAqua,
  text: {
    primary: gruvbox.dark1,
  },
  link: {
    color: gruvbox.fadedBlue,
  },
  background: {
    default: gruvbox.light0,
    surface: gruvbox.fg1, // light1
    muted: gruvbox.fg2, // light2
  },
  sidebar: {
    background: gruvbox.fg1, // light1
    color: gruvbox.dark2,
    selectedBackground: gruvbox.fadedYellow,
    selectedColor: gruvbox.light0Hard,
    actionBackground: gruvbox.fadedOrange,
  },
  navbar: {
    background: gruvbox.fg1, // light1
    color: gruvbox.dark1,
    searchHint: gruvbox.dark4,
  },
  buttonTextTransform: 'none',
  radius: 6,
};
```

This mirrors `gruvboxDark` field-for-field: same structural role for each
key, with dark0-family swapped for light0-family (backgrounds) and light-family
swapped for dark-family (text), and "bright" accents swapped for "faded"
accents (tuned for a light background instead of a dark one).

## Registration (`src/index.tsx`)

Import and call `registerAppTheme(gruvboxLight)` alongside the two existing
registrations.

## Docs (`README.md`)

- Update the title/intro and the theme bullet list to mention "Gruvbox
  Light" (medium contrast, `bg0` `#fbf1c7`) alongside the two dark variants.
- Update "Selecting a theme" to list all three names.

## Out of scope

- No "Gruvbox Light Hard" variant (explicitly deferred per user request).
- No explicit `terminal` xterm palette for the light theme.
- No automated tests are added; there is no existing test suite in this repo
  to extend (the `terminal.foreground` contrast comment in `themes.ts`
  references a `themeAccessibility.test.ts` that doesn't exist in this repo).
