Lumen Glass is a Caelestia-style Material 3 shell for Hyprland. One solid frame wraps the screen, and the bar is part of it. You choose which edge the bar sits on: left, top, right or bottom. Panels don't float over the desktop; they grow out of the frame as drawers, joined to it by soft concave curves, and everything moves with fluid Material motion. Colours come from your existing theme pipeline: matugen's dynamic colours from the wallpaper, or any of your 24 static themes, all mapped to the same Material colour roles.

## Principles

- **One surface.** The frame, the bar and every drawer are one shape in one colour (`frame`), with no shadows, borders or gaps between them. The desktop is a rounded cutout inside it.
- **Any edge.** The bar works on all four edges. Contents re-lay along the bar's axis and keep the same order; drawers pick their own edge (see **Drawer**).
- **Things grow, they don't pop.** Drawers grow out of the edge they belong to, the workspace indicator stretches to its target before settling, sizes animate instead of snapping, and shapes morph between pill and squircle as state changes.
- **Shape is state.** Off is round (`radius-full`); on, focused or selected squares up (`radius-md`, `radius-sm`), or rounds fully for a single choice (SessionMenu). State never relies on colour alone.
- **One accent per surface.** `primary` (your theme's accent) marks the single most important thing on each drawer: the active workspace, the focused app, the selected result.
- **Numbers are mono.** Anything that ticks (volume, battery, counts) is set in `mono` with tabular figures so it never jitters; the clock uses `display`.

## Layout

| Piece | Where | Opens from |
|---|---|---|
| **Frame** | all four edges, 8px | — |
| **Bar** (with **Workspaces**, **Dock**, status, clock, session) | the edge you pick (default left), 48px | — |
| Status popout | the bar's edge, beside the status group | hovering the status group |
| **Dashboard** | top edge, centred | clicking the clock, Super+D |
| **Launcher** | bottom edge, centred | the launcher glyph, Super |
| **SessionMenu** | right edge, centred | the session glyph, Super+Esc |
| **OSD** | right edge, centred (left if the bar is on the right) | volume and brightness keys |
| **Notification** popups | top-right, stacking down | incoming notifications |

Hyprland: give the frame layer an exclusive zone of 8px on three edges and 56px (bar plus frame) on the bar's edge, set `gaps_out` to 8px, and match window `rounding` to `radius-lg`, so windows line up with the cutout.

## Content

- Sentence case everywhere ("Do not disturb", "Download complete"). Uppercase only for `label-sm` overlines and keybind caps.
- Short and literal: name the thing and its state ("Bluetooth · 2 devices", "Battery low: 12%"). No exclamation marks, no emoji.
- 24-hour time with no seconds; dates long-form in panels ("Thursday, 29 October"), short caps in the bar ("THU 29").

## Colour and themes

Every colour is a Material 3 role (`primary`, `surface-container`, `on-surface-variant`, …). Components only ever name roles, so any theme that fills the roles works, and nothing in a component changes when the theme changes.

- **Dynamic (matugen):** the default. matugen extracts the roles from the wallpaper using the scheme in `~/.cache/matugen-scheme` and the mode in `~/.cache/matugen-mode`. The Dynamic dark and Dynamic light themes shown here are a stand-in run (Expressive, seed `#5bbfae`): an apricot `primary` over teal-tinted neutrals. Use `scheme-expressive` for that look on your own wallpaper.
- **Static:** your 24 themes from isleap-dotfiles (Catppuccin, Tokyo Night, Gruvbox, Rosé Pine, Kanagawa, Sakura, E-Ink, …), converted from their waybar palettes to the same roles by `assets/Themes/convert-theme.js`. Six are previewed as themes here; all 24 are in `assets/Themes/static-themes.json`.
- Switching themes is the same flow as now: `theme-switcher.sh` for static themes and `wallpaper-dynamic.sh` for dynamic, each repointing `~/.config/lumen/themes/active.json` and calling `qs ipc call theme reload`. The Themes asset group has the four lines to add. **ThemePicker** is the UI.

Rules that hold in every theme:
- Text: `on-surface` for primary text, `on-surface-variant` for secondary. Both reach 4.5:1 on `frame`, every surface container and every glass layer. Static themes whose muted text was too faint are lifted by the converter rather than kept failing.
- Fills always pair with their on-role: `primary`/`on-primary`, `primary-container`/`on-primary-container`, and so on. Never hard-code white or black text on an accent.
- `tertiary` belongs to time (the bar clock, today in the calendar, the day-progress ring).
- `error` and `error-container` are only for critical states, always with a glyph and wording.
- `outline` is for control borders and empty workspace rings (3:1 on glass); `outline-variant` is for decorative dividers only.
- Light themes: use `primary` as text only at 19px bold or larger. At body sizes use `on-surface` and let a fill carry the accent.

## Surfaces

- `frame`: the frame, the bar and drawers. It is opaque by default. If you turn on transparency in settings, apply one alpha and one blur to the whole frame path, never to individual pieces.
- Inside drawers: cards and tiles on `surface-container`, recessed tracks and fields on `surface-container-lowest` or `surface-container-high`, and hover on `state-hover`.
- Floating on the desktop (the desktop **ClockWidget**, the **MediaPlayer** widget, **Notification** popups when you prefer them floating): the glass layers `glass-low`, `glass` and `glass-high`, each with `blur-md` and the 1px `glass-edge` highlight. Fall back to opaque `surface-container-*` when blur is off.
- `scrim-veil` covers only the screen cutout behind SessionMenu and Launcher, never the frame.

## Type

- `display` (Outfit) for time and greetings: `clock-xl`, `display-md`, `headline`. Light weights, tight tracking.
- `ui` (Figtree) for everything else: `title-lg`, `title-md`, `body-md`, `body-sm`, `label-md`, `label-sm`.
- `mono` (JetBrains Mono) for readouts and keybinds: `mono-md`, `mono-sm`.
- All three load from Google Fonts. On the desktop install the same families (`ttf-outfit`, `ttf-figtree`, `ttf-jetbrains-mono`) and keep these stacks.

## Space, radius and shape

- 4px grid: `space-1` through `space-8`. Drawers pad `space-4` or `space-5`, cards inside them pad `space-4`, and the bar pads `space-2` along its axis.
- Frame 8px, bar 48px, bar buttons 36px.
- Screen cutout and window corners: `radius-lg`. Drawers' free corners: `radius-xl`. Fillets where a drawer meets the frame: `radius-lg`. Cards in drawers: `radius-lg`. Rows and fields nested in them: `radius-sm`.
- No drop shadows on the frame or drawers. Depth comes from the cutout. `elev-1` to `elev-3` are only for things floating on the desktop.

## Motion

Fluid means everything moves from where it came from and never snaps.

| What | Duration | Easing |
|---|---|---|
| Drawer grows out | 350ms | emphasized-decelerate `cubic-bezier(0.05, 0.7, 0.1, 1)` |
| Drawer retracts | 200ms | emphasized-accelerate `cubic-bezier(0.3, 0, 0.8, 0.15)` |
| Drawer resizes (tab change, results) | 300ms | standard `cubic-bezier(0.2, 0, 0, 1)` |
| Drawer contents fade up 6px | 200ms, starting 50ms in, staggered 40ms per tile | standard |
| Workspace indicator: leading edge, then trailing edge | 120ms + 160ms | standard |
| Shape morphs (pill and squircle) | 260ms | standard |
| Colour and state layers | 150ms | standard |
| Bar moving to another edge | 350ms (contents fade 150ms out, 150ms in) | standard |
| Theme change: all colours crossfade | 350ms | standard |

- In Quickshell, drive these with `Behavior on` plus `NumberAnimation` using `Easing.BezierSpline` and the curves above, so every property change (width, height, x, y, radius, colour) animates automatically.
- The previews loop their animations so you can see them.
- Reduced motion: drawers fade for 150ms instead of sliding, the indicator moves without stretching, and morphs become crossfades.

## Iconography

Material Symbols Rounded (Google Fonts), 20px, weight 400. Outlined (`FILL 0`) for inactive, filled (`FILL 1`, weight 500) for active or toggled-on. Icons inherit the text colour of their role; never colour an icon on its own except `error`. No emoji, no app-logo bitmaps in the bar.

## Brand mark

Lumen Glass has no logo. Set the name in `display` at weight 300 where a mark is needed; the launcher glyph at the start of the bar is the `blur_on` symbol in `primary`.

## Components

All components are CSS (classes prefixed `lg-` in `components/bundle.css`). Frame-based previews draw a stand-in screen with a tonal wallpaper; their animations loop.

- Shell: **Frame**, **Bar**, **Drawer**, **Workspaces**, **Dock**, **Dashboard**, **Launcher**, **SessionMenu**, **OSD**, **Notification**, **MediaPlayer**, **ThemePicker**
- Desktop: **ClockWidget**
- Controls: **Button**, **QuickToggle**, **Slider**

An earlier Windows 11–style set (taskbar, Start menu, title bars, snap layouts) is kept under `archived/` for reference and isn't part of the system.
