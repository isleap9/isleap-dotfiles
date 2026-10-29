# OSD

The volume, brightness and mic indicator: a slim vertical slider in a drawer that grows out of the right edge of the frame, centred vertically.

## Anatomy
- A **Drawer** on the right edge, 64px wide.
- Track: 36×150 `secondary-container` pill. The level is a `primary` fill rising from the bottom, with the glyph inside it in `on-primary`.
- Value in `mono-md` under the track.

## Consumer provides
Kind (volume, brightness, mic), value 0–100, muted state (`volume_off` glyph, value "Muted").

## Motion
It grows in over 350ms, and the level animates to each new value over 200ms on the standard easing, so it never snaps. It retracts after 1.5s idle.

## Rules
When the bar is on the right edge, the OSD moves to the left edge, so drawers never overlap the bar.
