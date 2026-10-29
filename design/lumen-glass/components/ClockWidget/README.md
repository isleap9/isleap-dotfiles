# ClockWidget

The desktop clock: a thin `clock-xl` time beside a day-progress ring that fills in `tertiary` from midnight to midnight.

## Anatomy
- Panel `lg-glass`, `radius-xl`, `space-5`/`space-6` padding.
- Time `clock-xl` (Outfit 200, 96/88, -3px tracking). 24-hour, no seconds.
- Date `body` 15px in `on-surface-variant`, long form ("Thursday, 29 October").
- Ring 96px, 8px stroke, `surface-container-highest` track, `tertiary` arc with round caps; label in `mono`.

## Consumer provides
Current time; locale for the date. The ring percentage is the elapsed fraction of the day.

## Rules
`tertiary` belongs to time: reuse it for the calendar's today and nothing unrelated.
