# Gruvbox Theme for Headlamp

A [Gruvbox](https://github.com/morhetz/gruvbox) theme for the
[Headlamp](https://headlamp.dev) Kubernetes UI, ported from the color
mappings in [gruvbox-contrib](https://github.com/morhetz/gruvbox-contrib).

It registers three themes:

- **Gruvbox Dark** — the medium-contrast variant (`bg0` `#282828`), gruvbox's
  default contrast setting.
- **Gruvbox Dark Hard** — the hard-contrast variant (`bg0_hard` `#1d2021`),
  the one most gruvbox terminal ports (Alacritty, iTerm, etc.) default to.
  It also sets explicit **xterm** colors for the pod logs viewer, the pod
  exec terminal and the node shell, using gruvbox's classic 16-color
  terminal palette.
- **Gruvbox Light** — the light counterpart to plain "Gruvbox Dark"
  (`bg0` `#fbf1c7`), using gruvbox's "faded" accent colors instead of
  "bright" ones since those are tuned for contrast against a light
  background.

```bash
npm install
npm start
```

The main code for the plugin is in [src/index.tsx](src/index.tsx) and the
registered themes are in [src/themes.ts](src/themes.ts).

## Selecting a theme

Go into Settings then General and pick "Gruvbox Dark", "Gruvbox Dark Hard",
or "Gruvbox Light" from the theme dropdown.

## Overriding terminal (xterm) colors

By default Headlamp derives terminal colors from the surrounding MUI palette
(the same way every other UI surface picks up your custom colors), so most
plugins don't need to do anything special. "Gruvbox Dark Hard" opts in to
explicit colors so the terminal matches gruvbox's canonical terminal ports
byte-for-byte, by setting the `terminal` field directly on the `AppTheme`
passed to `registerAppTheme(...)`:

```ts
registerAppTheme({
  name: 'Gruvbox Dark Hard',
  base: 'dark',
  // …palette overrides…
  terminal: {
    background: '#1d2021',
    foreground: '#ebdbb2',
    cursor: '#fe8019',
    ansi: {
      red: '#cc241d',
      green: '#98971a',
      // …
    },
  },
});
```

Anything you leave out of `terminal` falls back to a value derived from the
surrounding MUI palette, so you only need to specify what you want to change.

## Making sure the colors are accessible

To keep terminal output readable, `terminal.foreground` should have a 4.5:1
contrast ratio against `terminal.background` (WCAG 2.1 AA), and the cursor
should remain clearly visible on the same background. Gruvbox's dark palette
comfortably clears this bar (`#ebdbb2` on `#1d2021` is well over 12:1).
