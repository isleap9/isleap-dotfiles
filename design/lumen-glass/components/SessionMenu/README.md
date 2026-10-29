# SessionMenu

Lock, log out, restart and shut down: a column of large squircle buttons in a drawer that grows out of the right edge of the frame.

## Anatomy
- A **Drawer** on the right edge, vertically centred, with `radius-xl` corners and fillets.
- Buttons: 72px at `radius-lg` on `surface-container-high`, with 28px glyphs.
  - The focused button morphs to a full circle in `primary` / `on-primary`.
  - Shut down's glyph is `error`.

## Consumer provides
Handlers for lock, logout (`hyprctl dispatch exit`, through `start-hyprland`), reboot and poweroff. Hibernate and suspend are optional.

## Motion
It grows in over 350ms. The focus morph takes 260ms on the standard easing. Arrow keys move focus, and Enter confirms.

## Rules
Open it from the session glyph in the bar or with Super+Escape. Put a scrim (`scrim-veil`) over the screen cutout only, never over the frame.
