# Dashboard

The Caelestia dashboard: a drawer that grows down from the top of the frame, with tabs for Dashboard, Media, Performance and Weather. It joins the frame through concave fillets, so it looks poured out of the border rather than floating over it.

## Anatomy
- A **Drawer** on the top edge, 620px wide, centred, with `radius-xl` outer corners and `radius-lg` fillets.
- Tabs: pill buttons; the active one is `secondary-container`.
- Dashboard tab: a three-tile grid of `surface-container` cards at `radius-lg`:
  - user: `tertiary-container` initials, name, uptime in `mono`
  - clock: Outfit 200 at 72px, with the long date
  - month calendar: today is a `tertiary` squircle
- Media tab: the full **MediaPlayer**. Performance: CPU, GPU, memory and temperature rings. Weather: current conditions and a 5-day row.

## Consumer provides
User name, uptime, time, month, MPRIS, system stats and weather.

## Motion
It grows down over 350ms on emphasized-decelerate while its contents fade up 6px, staggered by 40ms per tile. It leaves over 200ms on emphasized-accelerate. Switching tabs slides the content sideways and morphs the drawer's height (300ms, standard easing).

## Rules
Open it by clicking the clock, pressing Super+D, or pushing the pointer against the top edge. It is always attached to the top edge, wherever the bar is.
