# Themes

How Lumen Glass plugs into the isleap-dotfiles theme pipeline: matugen for the dynamic theme, and your 24 static themes converted to the same colour roles. Your waybar palette files stay the single source for the static themes.

## Files here
- `lumen-colors.json`: a matugen template. It writes every Material 3 role as hex in the shell's role-file shape.
- `convert-theme.js`: turns a 22-key palette (`waybar/themes/<name>.css`) into a role file. It needs Node and nothing else.
- `static-themes.json`: all 24 themes already converted, for reference and swatches. Regenerate them on the desktop rather than copying from here.

## Role file: `~/.config/lumen/themes/<name>.json`
`{ "name", "source": "matugen" | "static", "mode"?, "colors": { primary, on_primary, …, surface_container_highest, outline, … } }`. The keys are matugen's role names (snake_case). The shell reads `active.json` and derives the glass layers itself: `glass-low`, `glass` and `glass-high` are `surface-container-low`, `surface-container` and `surface-container-high` at 82/86/90% opacity on dark and 80/84/90% on light.

## Hooking it up
1. Add the template to `~/.config/matugen/config.toml`:
   ```toml
   [templates.lumen]
   input_path  = "~/.config/matugen/templates/lumen-colors.json"
   output_path = "~/.config/lumen/themes/dynamic.json"
   ```
2. Convert the static themes once, and again whenever you add or edit one:
   ```sh
   node convert-theme.js ~/.config/waybar/themes/*.css --out ~/.config/lumen/themes
   ```
3. In `wallpaper-dynamic.sh`, next to the other `ln -sf` lines:
   ```sh
   ln -sf "$HOME/.config/lumen/themes/dynamic.json" "$HOME/.config/lumen/themes/active.json"
   ```
4. In `theme-switcher.sh`, after `# Swap symlinks`:
   ```sh
   ln -sf "$HOME/.config/lumen/themes/${WAYBAR_FILE%.css}.json" "$HOME/.config/lumen/themes/active.json"
   qs ipc call theme reload >/dev/null 2>&1 &
   ```
   `wallpaper-dynamic.sh` already calls `qs ipc call theme reload`.

## How a static palette maps to roles
| Role | From |
|---|---|
| `surface` | `bg0` |
| `surface-container-*` | `bg0` mixed toward `fg1` at 3 / 6 / 10 / 14% (lowest goes away from `fg1`, 35%) |
| `on-surface`, `on-surface-variant` | `fg1`, `fg2`, pushed until they reach 4.5:1 on every container |
| `outline` / `outline-variant` | `gray1` (pushed to 3:1) / `bg3` |
| `primary` | `accent` (pushed to 3:1 on glass) |
| `secondary` | the first saturated colour of `blue`, `purple`, `cyan`, `orange` at least 25° of hue from the accent |
| `tertiary` | the first saturated colour of `aqua`, `cyan`, `green`, `yellow` clear of both accents (it marks time) |
| `error` | `red` |
| `*-container` | `bg0` mixed 32% (dark) or 24% (light) toward the role colour; the on-colour is pushed to 4.5:1 |

"Pushed" means the colour moves toward white (on dark themes) or black (on light themes) in 5% steps until it meets the contrast floor, so a theme keeps its character but stays readable. For example, Catppuccin Mocha's `fg2` (`overlay0`, 3.4:1) comes out as `#9fa2b0`.
