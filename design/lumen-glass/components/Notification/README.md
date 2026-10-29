# Notification

A glass card with an app well, overline source and time, a one-line summary and up to three action chips; grouped notifications show a peeking card under the top one.

## Anatomy
- Card `lg-glass`, `radius-lg`, `space-4`, 380px wide.
- App well 40px `radius-md`: `secondary-container` normally, `error-container` for critical urgency.
- Source `label-sm` caps; time `mono-sm`; summary `title-md`; body `body-md` in `on-surface-variant`, two lines max.
- Actions: first `lg-chip` (tonal), the rest `lg-chip--glass`.
- Group: `lg-notif-peek` strip, `glass-low`, inset `space-4`.

## Consumer provides
App name and icon glyph, summary, body, urgency, actions, timestamp.

## Rules
Critical notifications change the well AND the summary wording ("Battery low: 12%"); popups time out after 6s unless critical.
