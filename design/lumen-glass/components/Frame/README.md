# Frame

The shell is one solid frame around the screen: a thin border on three edges and the bar on the fourth. The desktop (wallpaper and windows) sits in a rounded cutout inside it, and the bar can sit on any edge.

## Anatomy
- `lg-shell` plus `is-left`, `is-top`, `is-right` or `is-bottom`, painted in `frame`. The border is 8px; the bar is 48px.
- `lg-screen` is the cutout with `radius-lg` corners. Hyprland's gaps match the border so windows line up with it.
- Bar contents follow the edge: a column on left and right, a row on top and bottom. The order is the same either way: launcher, workspaces, dock, spacer, status group, clock, session.

## Consumer provides
The chosen edge (`left` | `top` | `right` | `bottom`, default `left`), screen size, and the bar's modules.

## Motion
Changing edge animates the cutout's insets over 350ms on the standard easing while the bar fades its contents out and back along the new axis (150ms each). Drawers attach to whichever edge makes sense for them; see **Drawer**.

## Rules
- Use one frame colour everywhere (`frame`). Never put glass, shadows or borders between the frame, the bar and drawers, so the whole thing reads as one surface.
- Set Hyprland's `gaps_out` to the border width and its rounding to the `radius-lg` value.
