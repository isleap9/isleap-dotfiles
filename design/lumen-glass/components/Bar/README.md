# Bar

The Caelestia-style bar: fused to the screen frame in the same `frame` colour, with no gap and no shadow. It runs down the left edge by default and can move to any edge (see **Frame**). Hovering a status icon grows a popout drawer out of the bar.

## Anatomy (in order along the bar)
1. Launcher: the `blur_on` glyph in `primary`, no fill. It opens **Launcher**.
2. **Workspaces**: a recessed track whose `primary` indicator stretches and settles as you switch.
3. **Dock**: pinned and running apps.
4. Spacer.
5. Status group: Wi-Fi, Bluetooth, volume and battery glyphs in a `surface-container-high` pill. Hover grows the status popout.
6. Clock in `display` type and `tertiary`: hours over minutes on a vertical bar, `21:47` on a horizontal one. It opens **Dashboard**.
7. Session: the power glyph in `error`. It opens **SessionMenu**.

## Consumer provides
Edge, workspace state, dock apps, tray items, status values, time.

## Rules
- The bar is 48px thick and its buttons are 36px. Hover shrinks a button's corners from pill to `radius-sm` over 260ms.
- A popout grows from the bar beside the item that opened it (a **Drawer** on the bar's edge) and closes when the pointer leaves both.
- On a horizontal bar, the focused window title can appear after the dock in `body-sm`. On a vertical bar it runs rotated, or is hidden.
