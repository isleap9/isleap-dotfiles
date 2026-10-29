# MediaPlayer

The now-playing card: art, title, a wavy progress line that ripples while playing, and a squircle play button that rounds into a pill on hover.

## Anatomy
- Card `lg-glass`, `radius-lg`, `space-4` padding, 96px art at `radius-md`.
- Overline `label-sm` in `tertiary` ("NOW PLAYING · <player>"); title `title-md` 16px; artist `body-sm` in `on-surface-variant`.
- Progress: played part a 4px sine wave in `primary` (flattens to a line when paused); remainder a straight `outline-variant` line; times in `mono`.
- Controls: glass icon buttons around a 64×48 `primary` play button at `radius-md`.

## Consumer provides
MPRIS metadata (title, artist, player, art URL, position, length) and play/pause/next/previous handlers.

## Rules
When art is missing, fill the well with `tertiary-container` and a `music_note` glyph — never a gradient.
