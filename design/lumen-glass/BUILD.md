# Build brief: move config/quickshell to Lumen Glass

Goal: restyle and extend the existing Quickshell desktop (live at `~/.config/quickshell/`, mirrored in `config/quickshell/`) so it matches this design system. Keep everything that already works (services such as Audio, Brightness, Notifs, Players and SysStats; the Settings app; the control center; IPC). This is a migration, not a rewrite from zero. Work in phases. Edit the live files under `~/.config/` (see CLAUDE.md → Where to edit); after each phase, run `./sync.sh` and commit, so every phase leaves a working shell. Paths below are relative to `~/.config/`.

## Phase 1: Theme roles
- Theme.qml currently reads `~/.config/waybar/themes/active.css` (the 22-key palette: bg0…accent). Add Material 3 roles as properties (`primary`, `onPrimary`, `primaryContainer`, …, `surfaceContainerHighest`, `outline`, `outlineVariant`, `frame`), using the role names in `tokens.json` in camelCase.
- Source: `~/.config/lumen/themes/active.json` (shape in `assets/Themes/README.md`). Watch it with `FileView` and `watchChanges`, and keep the `theme reload` IPC.
- Fallback when that file is missing: port `convert()` from `assets/Themes/convert-theme.js` into a JS function in Theme.qml and derive the roles from the waybar palette it already reads. Then static themes work even before the JSON files exist.
- Keep the old bg0…accent properties as aliases until every user is migrated (Phase 5), so nothing breaks.
- Add the matugen template and the converter step exactly as `assets/Themes/README.md` says. Edit `matugen/config.toml`, `waybar/scripts/theme-switcher.sh` and `hypr/scripts/wallpaper-dynamic.sh`.
- Animate colour changes: `Behavior on <colour>` with a 350ms ColorAnimation on the standard easing.

## Phase 2: Motion and tokens
- Add a `Tokens.qml` singleton with spacing, radii, type styles and blur from `tokens.json`. Fonts: Outfit, Figtree, JetBrains Mono.
- Extend Motion.qml with the curves and durations in README → Motion: standard `[0.2, 0, 0, 1]`, emphasized-decelerate `[0.05, 0.7, 0.1, 1]`, emphasized-accelerate `[0.3, 0, 0.8, 0.15]`, 350/200/300/260/150ms. Use `Easing.BezierSpline` everywhere.

## Phase 3: Frame and bar on any edge (components/Frame, Bar, Drawer)
- Add the setting `Config.bar.edge`: `left` (default), `top`, `right` or `bottom`. Also add it to the Settings app's bar page and to BarLayoutPage.
- Draw one frame per screen: an 8px border on three edges and the 48px bar on the chosen edge, all in `Theme.frame`, around a rounded cutout (`radius-lg`). One `PanelWindow` per edge with exclusive zones, or one fullscreen layer with a mask, whichever keeps input passthrough correct.
- The bar re-lays its modules along its axis (Column for left/right, Row for top/bottom), in this order: launcher glyph, Workspaces, Dock, spacer, status group, clock (stacked digits when vertical), session.
- Changing edge animates per Frame/README.md.
- Remove the old floating/pill presets only after the frame works. The Settings layouts can stay as density options.

## Phase 4: Drawers (components/Drawer, Dashboard, Launcher, SessionMenu, OSD, Notification)
- One reusable `Drawer.qml`: an edge, a size and an open state. It grows out of the frame with concave fillets (`radius-lg`). Draw the fillets with `Shape`/`PathArc`, or reuse components/MCorner.qml and bar/OuterCorner.qml, which already do concave corners.
- Re-host the existing panels in drawers:
  - dashboard: top edge
  - launcher: bottom edge
  - powermenu → SessionMenu: right edge
  - osd: right edge (left when the bar is on the right)
  - notifications: top-right
  - quicksettings: status popout on the bar's edge
- Motion: in 350ms on emphasized-decelerate, out 200ms on emphasized-accelerate, resizes 300ms, contents fade up 6px with a 40ms stagger.

## Phase 5: Components
- Workspaces: a stretching `primary` indicator (leading edge 120ms, then trailing edge 160ms).
- Dock: replace bar/Taskbar.qml with the in-bar Dock (states in Dock/README.md).
- QuickToggle, Slider, Button, MediaPlayer, ThemePicker (control center Themes page): match their READMEs.
- Remove the bg0…accent aliases once nothing uses them (`grep -r "Theme.bg0\|Theme.accent" ~/.config/quickshell`).

## Checks after each phase
- `qs` runs with no QML warnings.
- Switch three themes (one dark static, one light static, dynamic) and verify text stays readable: `onSurface` and `onSurfaceVariant` on `frame` and every container.
- Put the bar on all four edges with the dashboard, launcher and OSD open.
- Reduced motion (Settings → Animations → None) still works.
