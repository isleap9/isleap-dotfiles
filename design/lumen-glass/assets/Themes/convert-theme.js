#!/usr/bin/env node
// Lumen Glass — static theme converter.
// Turns isleap-dotfiles' 22-key palettes (waybar/themes/<name>.css, "@define-color bg0 #1e1e2e;")
// into Lumen's Material 3 role files, the same shape matugen's lumen-colors.json writes for the dynamic theme.
//
//   node convert-theme.js ~/.config/waybar/themes/*.css --out ~/.config/lumen/themes
//
// active.css and dynamic.css are skipped (dynamic.json comes from matugen). No dependencies.

const fs = require('fs');
const path = require('path');

const KEYS = ['bg0', 'bg1', 'bg2', 'bg3', 'bg4', 'fg1', 'fg2', 'surface', 'red', 'orange', 'yellow', 'green', 'cyan', 'aqua', 'blue', 'purple', 'gray0', 'gray1', 'gray2', 'special-blue', 'special-white', 'accent'];

// ---- colour maths -------------------------------------------------------
const hex2 = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const toHex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => toHex(hex2(a).map((v, i) => v + (hex2(b)[i] - v) * t));
const lum = (h) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; const [r, g, b] = hex2(h); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const hue = (h) => { const [r, g, b] = hex2(h).map((v) => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (!d) return -1; let x = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (x * 60 + 360) % 360; };
const hueGap = (a, b) => { const x = hue(a), y = hue(b); if (x < 0 || y < 0) return 180; const d = Math.abs(x - y); return Math.min(d, 360 - d); };
const sat = (h) => { const [r, g, b] = hex2(h).map((v) => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx === 0 ? 0 : (mx - mn) / mx; };
// First candidate that is saturated and far enough in hue from every colour in `avoid`; else the farthest one.
const pick = (cands, avoid, gap) => {
  const ok = cands.find((c) => sat(c) > 0.25 && avoid.every((a) => hueGap(c, a) > gap));
  if (ok) return ok;
  return [...cands].sort((x, y) => Math.min(...avoid.map((a) => hueGap(y, a))) - Math.min(...avoid.map((a) => hueGap(x, a))))[0];
};
const rgba = (h, a) => { const [r, g, b] = hex2(h); return `rgba(${r}, ${g}, ${b}, ${a})`; };

// Move fg toward the far end (white on dark, black on light) until it reaches `min` on every ground.
function ensure(fg, grounds, min, dark) {
  const far = dark ? '#ffffff' : '#000000';
  let c = fg;
  for (let t = 0.05; t <= 1.0001 && grounds.some((g) => contrast(c, g) < min); t += 0.05) c = mix(fg, far, t);
  return c;
}
// Best text colour for a fill: prefer the theme's own background or foreground, else black/white.
function onColor(fill, bg0, fg1) {
  for (const c of [bg0, fg1]) if (contrast(c, fill) >= 4.5) return c;
  return contrast('#000000', fill) >= contrast('#ffffff', fill) ? '#000000' : '#ffffff';
}

function convert(p, name) {
  const dark = lum(p.bg0) < 0.18;
  const away = dark ? '#000000' : '#ffffff';
  const s = {};
  // Surfaces: a tonal ramp from the theme's background toward its foreground.
  s.surface = p.bg0;
  s.surface_dim = mix(p.bg0, '#000000', dark ? 0.15 : 0.08);
  s.surface_container_lowest = mix(p.bg0, away, 0.35);
  s.surface_container_low = mix(p.bg0, p.fg1, 0.03);
  s.surface_container = mix(p.bg0, p.fg1, 0.06);
  s.surface_container_high = mix(p.bg0, p.fg1, 0.10);
  s.surface_container_highest = mix(p.bg0, p.fg1, 0.14);
  s.surface_bright = dark ? mix(p.bg0, p.fg1, 0.18) : mix(p.bg0, '#ffffff', 0.5);
  const grounds = [s.surface, s.surface_container, s.surface_container_highest];
  s.on_surface = ensure(p.fg1, grounds, 4.5, dark);
  s.on_surface_variant = ensure(p.fg2, grounds, 4.5, dark);
  s.outline = ensure(p.gray1, grounds, 3, dark);
  s.outline_variant = p.bg3;
  // Accents: accent → primary; a second hue → secondary; a cool time hue → tertiary.
  const second = pick([p.blue, p.purple, p.cyan, p.orange], [p.accent], 25);
  const third = pick([p.aqua, p.cyan, p.green, p.yellow], [p.accent, second], 20);
  const accentSet = (base) => {
    const c = ensure(base, grounds, 3, dark);
    const container = mix(p.bg0, c, dark ? 0.32 : 0.24);
    return [c, onColor(c, p.bg0, p.fg1), container, ensure(mix(p.fg1, c, 0.35), [container], 4.5, dark)];
  };
  [s.primary, s.on_primary, s.primary_container, s.on_primary_container] = accentSet(p.accent);
  [s.secondary, s.on_secondary, s.secondary_container, s.on_secondary_container] = accentSet(second);
  [s.tertiary, s.on_tertiary, s.tertiary_container, s.on_tertiary_container] = accentSet(third);
  [s.error, s.on_error, s.error_container, s.on_error_container] = accentSet(p.red);
  s.inverse_surface = s.on_surface;
  s.inverse_on_surface = s.surface;
  s.inverse_primary = ensure(mix(p.accent, away, 0.3), [s.inverse_surface], 3, !dark);
  s.scrim = '#000000';
  s.shadow = '#000000';
  // Glass layers (the shell may also derive these itself from the roles above).
  const A = dark ? [0.82, 0.86, 0.9] : [0.8, 0.84, 0.9];
  const glass = {
    glass_low: rgba(s.surface_container_low, A[0]),
    glass: rgba(s.surface_container, A[1]),
    glass_high: rgba(s.surface_container_high, A[2]),
    glass_edge: dark ? 'rgba(255, 255, 255, 0.10)' : 'rgba(255, 255, 255, 0.70)',
    glass_rim: dark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)',
    state_hover: rgba(s.on_surface, 0.08),
    state_pressed: rgba(s.on_surface, 0.12),
    scrim_veil: dark ? 'rgba(0, 0, 0, 0.45)' : 'rgba(0, 0, 0, 0.32)',
  };
  return { name, source: 'static', mode: dark ? 'dark' : 'light', colors: s, glass };
}

function parse(file) {
  const p = {};
  for (const m of fs.readFileSync(file, 'utf8').matchAll(/@define-color\s+([\w-]+)\s+(#[0-9a-fA-F]{3,6})\s*;/g)) if (!(m[1] in p)) p[m[1]] = m[2].toLowerCase();
  const missing = KEYS.filter((k) => !p[k]);
  if (missing.length) throw new Error(`${file}: missing ${missing.join(', ')}`);
  return p;
}

module.exports = { convert, parse, contrast };

if (require.main === module) {
  const args = process.argv.slice(2);
  const oi = args.indexOf('--out');
  const out = oi >= 0 ? args.splice(oi, 2)[1] : '.';
  fs.mkdirSync(out, { recursive: true });
  for (const f of args) {
    const name = path.basename(f).replace(/\.css$/, '');
    if (name === 'active' || name === 'dynamic') continue;
    try {
      fs.writeFileSync(path.join(out, name + '.json'), JSON.stringify(convert(parse(f), name), null, 2) + '\n');
      console.log('wrote', name + '.json');
    } catch (e) { console.error(e.message); process.exitCode = 1; }
  }
}
