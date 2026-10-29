# Slider

A thick split-track slider: the `primary` fill and the `secondary-container` remainder are separated by a 4px handle bar with 6px gaps either side.

## Anatomy
- Fill: `primary`, rounded `radius-full` on the outside and `radius-xs` at the handle; icon inside in `on-primary`.
- Handle: 4px bar, 8px taller than the track, `primary`.
- Remainder: `secondary-container`, value in `mono` `on-secondary-container` at the end.
- Sizes: 44px track (volume, brightness), `lg-slider--sm` 20px track (seek, mic).

## Consumer provides
Value 0–100, icon, `aria-label`. Scroll wheel steps 5.

## Rules
The icon swaps by level (volume_mute → volume_down → volume_up). Never put text over the remainder other than the value.
