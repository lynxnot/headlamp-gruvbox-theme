/*
 * Copyright 2025 The Kubernetes Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// `AppTheme` lives in headlamp-plugin under lib/lib/AppTheme; the bare
// `@kinvolk/headlamp-plugin/lib` index doesn't re-export the type yet, and
// the currently published `AppTheme` doesn't yet include the optional
// `terminal` field or `navbar.searchHint` this theme uses. Intersect the
// published type with local shapes for both so this builds against any
// recent headlamp-plugin release.
import type { AppTheme as PublishedAppTheme } from '@kinvolk/headlamp-plugin/lib/lib/AppTheme';

type TerminalTheme = {
  background?: string;
  foreground?: string;
  cursor?: string;
  ansi?: Partial<Record<string, string>>;
};

type AppTheme = Omit<PublishedAppTheme, 'navbar'> & {
  terminal?: TerminalTheme;
  navbar?: PublishedAppTheme['navbar'] & { searchHint?: string };
};

// Gruvbox palette, ported from https://github.com/morhetz/gruvbox-contrib.
// Named after the upstream "bgN"/"fgN" and hue (neutral/bright/faded) scale
// so the mapping below can be cross-checked against other gruvbox ports.
const gruvbox = {
  bg0Hard: '#1d2021',
  bg0: '#282828',
  bg1: '#3c3836',
  bg2: '#504945',
  bg3: '#665c54',
  bg4: '#7c6f64',
  gray: '#928374',
  fg1: '#ebdbb2',
  fg2: '#d5c4a1',
  fg4: '#a89984',
  neutralRed: '#cc241d',
  neutralGreen: '#98971a',
  neutralYellow: '#d79921',
  neutralBlue: '#458588',
  neutralPurple: '#b16286',
  neutralAqua: '#689d6a',
  brightRed: '#fb4934',
  brightGreen: '#b8bb26',
  brightYellow: '#fabd2f',
  brightBlue: '#83a598',
  brightPurple: '#d3869b',
  brightAqua: '#8ec07c',
  brightOrange: '#fe8019',
};

// To see this theme, go into Settings then General and select
// "Gruvbox Dark" from the dropdown. This is the medium-contrast variant
// (bg0 #282828), matching gruvbox's default contrast setting.
export const gruvboxDark: AppTheme = {
  name: 'Gruvbox Dark',
  base: 'dark',
  primary: gruvbox.brightOrange,
  secondary: gruvbox.brightAqua,
  text: {
    primary: gruvbox.fg1,
  },
  link: {
    color: gruvbox.brightBlue,
  },
  background: {
    default: gruvbox.bg0,
    surface: gruvbox.bg1,
    muted: gruvbox.bg2,
  },
  sidebar: {
    background: gruvbox.bg1,
    color: gruvbox.fg2,
    selectedBackground: gruvbox.brightYellow,
    selectedColor: gruvbox.bg0Hard,
    actionBackground: gruvbox.brightOrange,
  },
  navbar: {
    background: gruvbox.bg1,
    color: gruvbox.fg1,
    searchHint: gruvbox.fg4,
  },
  buttonTextTransform: 'none',
  radius: 6,
};

// "Gruvbox Dark Hard" is the hard-contrast variant (bg0_hard #1d2021),
// the one most gruvbox terminal ports (Alacritty, iTerm, etc.) default to.
// It also demonstrates how a plugin can override the xterm.js colors used
// by the pod logs viewer, the pod exec terminal and the node shell — here
// with the classic gruvbox 16-color terminal palette. By default Headlamp
// derives those colors from the surrounding MUI palette, so most plugins
// don't need to set anything here; this theme sets them explicitly to keep
// the terminal identical to gruvbox's canonical terminal ports.
//
// Tip: keep `terminal.foreground` at a 4.5:1 contrast ratio against
// `terminal.background` (WCAG 2.1 AA) so log output stays readable. See
// `themeAccessibility.test.ts` next to this file for an example assertion.
export const gruvboxDarkHard: AppTheme = {
  name: 'Gruvbox Dark Hard',
  base: 'dark',
  primary: gruvbox.brightOrange,
  secondary: gruvbox.brightAqua,
  text: {
    primary: gruvbox.fg1,
  },
  link: {
    color: gruvbox.brightBlue,
  },
  background: {
    default: gruvbox.bg0Hard,
    surface: gruvbox.bg0,
    muted: gruvbox.bg1,
  },
  sidebar: {
    background: gruvbox.bg0Hard,
    color: gruvbox.fg2,
    selectedBackground: gruvbox.brightYellow,
    selectedColor: gruvbox.bg0Hard,
    actionBackground: gruvbox.brightOrange,
  },
  navbar: {
    background: gruvbox.bg0Hard,
    color: gruvbox.fg1,
    searchHint: gruvbox.fg4,
  },
  // Classic gruvbox dark 16-color terminal palette.
  terminal: {
    background: gruvbox.bg0Hard,
    foreground: gruvbox.fg1,
    cursor: gruvbox.brightOrange,
    ansi: {
      black: gruvbox.bg0,
      red: gruvbox.neutralRed,
      green: gruvbox.neutralGreen,
      yellow: gruvbox.neutralYellow,
      blue: gruvbox.neutralBlue,
      magenta: gruvbox.neutralPurple,
      cyan: gruvbox.neutralAqua,
      white: gruvbox.fg4,
      brightBlack: gruvbox.gray,
      brightRed: gruvbox.brightRed,
      brightGreen: gruvbox.brightGreen,
      brightYellow: gruvbox.brightYellow,
      brightBlue: gruvbox.brightBlue,
      brightMagenta: gruvbox.brightPurple,
      brightCyan: gruvbox.brightAqua,
      brightWhite: gruvbox.fg1,
    },
  },
  buttonTextTransform: 'none',
  radius: 6,
};
