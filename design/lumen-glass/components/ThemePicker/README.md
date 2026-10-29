# ThemePicker

The themes page of the control center (`qs ipc call controlcenter open themes`): a Dynamic card at the top with matugen's scheme and mode, then a grid of your static themes, each drawn as a swatch from its own colours.

## Anatomy
- Panel: `glass`, `radius-xl`, `space-5` padding, 640px wide.
- Dynamic card: on `glass-high`, a 168×104 wallpaper thumbnail with the three seed dots (`primary`, `secondary`, `tertiary`), and two segmented controls (`lg-seg`):
  - scheme: Tonal spot, Expressive, Vibrant, Fidelity (matugen's `--type`)
  - mode: dark or light (matugen's `-m`)
- Theme tile: a 56px swatch at `radius-sm` that paints the theme's own `surface`, `primary`, `secondary`, `tertiary` and `surface-container-highest` (swatches are data, so they use the theme's literal values, not tokens), with the theme name in `body-sm` below.
- Active tile: `primary-container` with a 2px `primary` ring and a filled `check_circle`. When Dynamic is active, the card shows an ACTIVE badge instead.

## Consumer provides
- The list from `theme-switcher.sh --list`.
- Each theme's role file from `~/.config/lumen/themes/<name>.json`, for its swatch.
- The current wallpaper thumbnail, plus the contents of `~/.cache/matugen-scheme` and `~/.cache/matugen-mode`.

## Behaviour
- Picking a static tile runs `theme-switcher.sh "<display name>"`.
- Changing scheme or mode writes the cache file, then reruns `wallpaper-dynamic.sh` with `SKIP_WALLPAPER=1` and the current wallpaper.
- Both scripts end with `qs ipc call theme reload`. The shell crossfades every colour over 350ms on the standard easing, with no restart.
