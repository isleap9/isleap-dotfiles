# Dock

Your app dock, built into the bar: pinned apps plus running windows, in a `surface-container` tray. Put the bar on the bottom edge and it works as a dock; on a side it's a vertical app column.

## States
- Pinned only: `on-surface-variant` glyph, no indicator.
- Running: a short dot on the edge facing the frame, in `on-surface-variant`.
- Focused: the button squares to `radius-sm` on `primary-container`, and the indicator stretches to 16px in `primary`.
- Needs attention: the indicator turns `error`, and a **Notification** arrives too.
- Hover: scale 1.08 plus `state-hover`, over 260ms on the standard easing. Neighbours don't move.

## Consumer provides
Pinned app ids, open windows grouped by class (Hyprland `clients`), the focused window, urgent flags, and handlers for click (focus, or launch), middle-click (new window) and right-click (window list popout).

## Rules
- Indicators sit on the side facing the frame on every edge, so they never touch the screen cutout.
- New apps slide in, growing from 0 to 36px over 260ms. Closed apps collapse the same way.
