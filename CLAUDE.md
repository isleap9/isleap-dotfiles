# isleap-dotfiles

Hyprland rice on Arch: Hyprland configured in Lua (0.55+, no hyprland.conf), a from-scratch Quickshell desktop, 24 static themes plus matugen dynamic theming.

## Where to edit (important)
- The live configs are in `~/.config/` (`~/.config/quickshell`, `~/.config/hypr`, `~/.config/matugen`, `~/.config/waybar/scripts`, …). Edit those: Quickshell hot-reloads on save.
- `config/` in this repo is a mirror. `./sync.sh` copies `~/.config` → `config/` and DELETES anything in `config/` that isn't live, so never edit `config/` directly; your changes would be wiped. After a phase works, run `./sync.sh`, then commit.
- `install.sh` goes the other way (repo → machine) for fresh installs.

## Design system: Lumen Glass

The shell's look is defined in `design/lumen-glass/`. Read `design/lumen-glass/README.md` first, then the component READMEs you need. Treat it as the spec:

- `tokens.json` holds every colour role, glass layer, type style, spacing step, radius, shadow and blur. Never hard-code a value the tokens define.
- `components/<Name>/README.md` covers anatomy, states, motion and rules. `components/<Name>/preview.html` with `components/bundle.css` is the reference rendering. Open `design/lumen-glass/view/index.html` in a browser to see every component in every theme.
- `assets/Themes/` contains the matugen template (`lumen-colors.json`), the static-theme converter (`convert-theme.js`) and how both hook into `theme-switcher.sh` and `wallpaper-dynamic.sh`.
- The current build brief is `design/lumen-glass/BUILD.md`.

## Conventions
- Fish is the login shell: no heredocs in fish; wrap bash-only commands in `bash -c`.
- Hyprland Lua: use `os.getenv("HOME")` (not `~`) in `require` paths, `--` for comments, and bracket keys like `["col.active_border"]`.
- Icons are Material Symbols Rounded by name, with no Nerd Fonts. Fonts: Outfit (display), Figtree (UI), JetBrains Mono (numbers).
- Quickshell reloads on file save. Check errors with `qs log` or by running `qs` in a terminal.
- Don't break the existing IPC targets the scripts call: `qs ipc call theme reload` and `qs ipc call controlcenter open themes`.
