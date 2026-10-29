# Button

Pill buttons that squeeze to a squarer `radius-sm` while pressed — the shell's one shape-morph signature.

## Variants
- **filled** — `primary` / `on-primary`. One per surface: the confirming action (Shut down, Apply).
- **tonal** — `secondary-container` / `on-secondary-container`. Secondary actions.
- **glass** — `glass-high` with the `glass-edge` highlight. Actions sitting on a glass panel.
- **text** — `primary` text, no fill. Dismiss and cancel.
- **icon** — 40×40, `lg-iconbtn`; add `lg-iconbtn--sq` for the squared `radius-md` toggled form.

## Consumer provides
A label (`label-md`, sentence case, a verb) and optionally a Material Symbols Rounded glyph before it. Icon-only buttons need an `aria-label`.

## Do / don't
- Do keep 40px height inside panels; bar buttons use the 32px **Bar** button instead.
- Don't put two filled buttons side by side.
