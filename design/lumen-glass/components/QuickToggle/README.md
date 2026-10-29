# QuickToggle

A two-line toggle that changes shape with its state: off is a round pill, on squares up to `radius-md` and fills with `primary-container`.

## States
- **off** — `surface-container-highest` fill, `radius-full`, icon well `surface-container-lowest` with `on-surface-variant` glyph (outlined).
- **on** — `primary-container` / `on-primary-container`, `radius-md`; the well becomes a `primary` squircle (`radius-sm`) with a filled glyph.
- Shape and fill animate together over 260ms on the standard easing.

## Consumer provides
Icon, name (`title-md`), a status line (`body-sm`: SSID, device count, "Off"), and `aria-pressed`. Right-click or long-press opens its detail page.

## Rules
Lay them in a 2-column grid on a `glass` card with `space-2` gaps. State is carried by shape, fill and the glyph's fill — never by colour alone.
