# Workspaces

A recessed `surface-container-high` track of numbered workspaces. The `primary` indicator doesn't jump: it stretches across to the new workspace, then contracts onto it.

## States
- Active: under the `primary` indicator, number in `on-primary`.
- Occupied: number in `on-surface-variant`.
- Empty: number in `outline`.
- Urgent: number in `error`, plus a Notification.

## Motion
On switch, the indicator's leading edge moves first (about 120ms), then the trailing edge catches up (about 160ms), both on the standard easing `cubic-bezier(0.2, 0, 0, 1)`. That's 280ms in total, and the numbers crossfade their ink as the indicator passes. Scroll on the track to switch workspaces.

## Consumer provides
Workspaces 1–N with occupied and urgent flags, and the active id (Hyprland `workspaces` and `activeworkspace`).

## Rules
The track runs along the bar's axis: vertical on left and right, horizontal on top and bottom. Show 5 by default; growing to 10 is a setting.
