# Satvat Navid — 3D Portfolio

Scroll-driven Three.js fly-through (Three r128 + GSAP ScrollTrigger, bundled with Vite).

## Run
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/
    npm run preview

## Where things live
- `index.html` — semantic HTML panels (all portfolio text and links; edit content here). Panels double as the no-WebGL / reduced-motion fallback.
- `src/style.css` — styling; `.fx` class switches on the 3D layout.
- `src/main.ts` — scene, camera and animation:
  - `Z` / `START` / `TOTAL` at the top: one camera stop per section (camera path).
  - `warp()`: eases scroll progress between stops so the camera dwells on each section.
  - the GSAP timeline (search `scrollTrigger`): maps scroll to `st.p`, tweens fog density in the tunnel.
  - scene blocks are commented: hero + shatter, about, skills orbits, tunnel, project gates, experience helix and glass panes, contact beacon.
  - `setPanels()`: fades each HTML panel by camera distance to its stop.

## Autopilot, playables, live screens
- **Autopilot** (bottom-left button) scrolls through all 11 stops (`DW` = dwell seconds, `DU` = travel seconds in `main.ts`). Any wheel/touch/arrow key pauses it.
- **Per-project routes**: `bay(...)` calls near the top of `main.ts` define each project's own spline route, ending at a projector screen.
- **Screens**: iframes for sn/ann/chat.satvat.pro load lazily when the camera nears; "Interact" lets you use the page (Esc releases); "Open" opens it in a new tab. The sites must allow framing (no `X-Frame-Options: DENY` / restrictive `frame-ancestors`).
- **Playables**: click the hero (shatter), skill nodes (collect 19), Digit Scanner input neurons (forward pass), server (ping), bot (retrieve), knot, beacon (restart).

## Fullscreen
A small toggle in the bottom-right corner (top-right on mobile) enters/exits fullscreen. It is hidden where the Fullscreen API is unsupported (e.g. iPhone Safari).

## Transitions
Shatter/scatter (hero), pass-through gates (projects), tunnel (before projects), dolly stops, Z-stacked glass panes (experience).

## Limitations
- Vanilla Three.js, not React Three Fiber; `main.ts` is `@ts-nocheck` and is not yet split into modules.
- Project Live/Code links are placeholders (search `satvat.pro` in `index.html`).
- No post-processing; quality is reduced on low-end/mobile devices (fewer stars/shards, lower pixel ratio).
