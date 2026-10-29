# Drawer

The building block of every panel: a surface in the `frame` colour that grows out of one edge of the frame and joins it through two concave fillets, so the frame looks like it has bulged rather than having a card laid on top of it.

## Anatomy
- `lg-drawer` plus `lg-drawer--top`, `--bottom`, `--left` or `--right`, placed inside `lg-screen` against that edge.
- Corners: `radius-xl` on the two free corners. The fillets are `radius-lg` (`--r`), drawn as radial-gradient squares in `frame` on either side.
- No shadow, no border, no glass: it is the frame.

## Which edge
- Top: Dashboard, notification popups (top-right).
- Bottom: Launcher.
- Right: SessionMenu, OSD.
- The bar's own edge: status popouts, the dock's window list and tray menus, grown next to the item that opened them.
- If a drawer's home edge holds the bar, it grows out of the bar instead, which is the same thing visually.

## Motion
- In: 350ms on emphasized-decelerate `cubic-bezier(0.05, 0.7, 0.1, 1)`, sliding out of its edge. Its contents fade up 6px, starting 50ms later.
- Out: 200ms on emphasized-accelerate `cubic-bezier(0.3, 0, 0.8, 0.15)`.
- Resizing (a tab change, results changing) animates width and height over 300ms on the standard easing. Never snap.
- Reduced motion: replace the slides with a 150ms fade.

## In Quickshell
Draw the frame, the bar and all open drawers as one `Shape` path (or one mask) per screen, so the fillets and the frame are literally one surface. Animate the path's control points rather than moving separate rectangles.
