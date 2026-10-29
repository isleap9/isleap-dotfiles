# Launcher

The app launcher: a drawer that grows up from the bottom of the frame, with the search field at the bottom next to the frame and results stacking upward, best match nearest the field.

## Anatomy
- A **Drawer** on the bottom edge, 500px wide, centred, with `radius-xl` corners and fillets.
- Search: a 52px recessed `surface-container-lowest` pill with a `primary` caret and prefix hints in keycaps (`>` commands, `=` calculator, `:` emoji, `@` wallpapers).
- Rows: a 40px icon well at `radius-md`, name in `title-md`, description in `body-sm`. The selected row is `primary-container` and rounds up from `radius-sm` to `radius-lg`.

## Consumer provides
Query, ranked results `{icon, name, description, action}`, selection index and prefix mode.

## Motion
It grows up over 350ms on emphasized-decelerate. As results change, the drawer's height animates over 200ms instead of jumping, and rows slide into place. The selection highlight slides between rows rather than blinking.

## Rules
- Open it with Super or the launcher glyph in the bar. Show at most 7 rows. Esc closes it.
- It is always attached to the bottom edge. When the bar is on the bottom, it grows out of the bar.
