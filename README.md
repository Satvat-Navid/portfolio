# Satvat Navid — 3D Portfolio

A scroll-driven portfolio website built with Three.js, GSAP ScrollTrigger, TypeScript, and Vite. The page combines interactive 3D scenes with HTML content panels, project links, and contact information.

## Requirements

- Node.js 18 or newer
- npm

## Install and run

From the repository root:

```bash
npm install
npm run dev
```

Vite prints a local development URL, usually `http://localhost:5173`.

## Available commands

| Command | Purpose |
|---|---|
| `npm install` | Install the dependencies listed in `package.json`. |
| `npm ci` | Clean, reproducible dependency installation from `package-lock.json` (recommended for CI). |
| `npm run dev` | Start the Vite development server with hot reload. |
| `npm run build` | Create the production site in `dist/`. |
| `npm run preview` | Serve the built `dist/` site locally. Run `npm run build` first. |
| `npm run` | List the scripts defined by this project. |

To preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
index.html       Page structure, portfolio content, and most external links
src/
  main.ts        Three.js scene, camera path, animation, navigation, iframe previews
  style.css      Page styling, panels, controls, and responsive breakpoints
public/
  favicon.svg    Browser-tab icon
  mypic.jpg      Portrait texture used by the 3D hero
  resume.pdf     Resume file linked from the navigation (add or replace this file)
dist/            Generated production output (created by npm run build)
```

## Editing project and website links

There are two separate places for each project's live website: the HTML project-card button and the URL used by the 3D iframe preview. Update both if a project's domain changes.

### Project-card buttons and code repositories

In [`index.html`](./index.html):

| Project | Live/demo button | Code button |
|---|---:|---:|
| Linux AI Server | Line 42 | Line 42 |
| Digit Scanner | Line 43 | Line 43 |
| AKGEC Bot | Line 44 | Line 44 |
| Gyan-Dhwani | No live button currently | Line 45 |

Each button is an anchor. Change its `href` to the destination:

```html
<a class="btn pri" href="https://your-live-demo.example">Live Demo</a>
<a class="btn" href="https://github.com/your-name/your-project">Code</a>
```

The current Code buttons point to the GitHub profile. For project-specific repositories, replace each with that project's repository URL.

### 3D iframe preview and “Open” button

In [`src/main.ts`](./src/main.ts), edit the `SC` array on line 155:

```ts
const SC = [
  ['https://sn.satvat.pro', 'Bare-Metal Linux Home Server'],
  ['https://ann.satvat.pro', 'Digit Scanner'],
  ['https://chat.satvat.pro', 'AKGEC Bot']
];
```

Each entry is `[website URL, accessible project name]`. The order corresponds to the three 3D projector screens: Linux AI Server, Digit Scanner, and AKGEC Bot.

- The iframe elements are created on line 160.
- Their `src` is assigned lazily as the camera approaches the screen on line 167.
- The project bar's URL and **Open ↗** destination are set from the current `SC` entry on line 174.
- **Interact** enables pointer interaction with the current embedded page; **Release (Esc)** turns it off.

The target website must permit embedding in an iframe. A site's `X-Frame-Options` header or Content Security Policy `frame-ancestors` rule can block this; the portfolio cannot override that restriction. The **Open ↗** button provides a direct link as an alternative.

### Navigation and internal section links

The navigation is in `index.html` lines 16–18. Internal links use a section hash such as `href="#about"` and a matching `data-go` value. The click handler in `src/main.ts` line 117 passes `data-go` to `goTo()` (defined on line 183), which selects the camera stop. Keep these values in sync if you change section IDs or navigation destinations.

The home panel's **View Projects** and **Contact** buttons are on `index.html` line 25; they use the same internal navigation behavior.

### Resume, social, and contact links

In `index.html`:

- **Resume button:** line 18 links to `resume.pdf`. Put the replacement PDF at `public/resume.pdf`, or change the `href` to the new path.
- **Contact form recipient:** line 55 uses `mailto:satvatnavid@gmail.com`.
- **GitHub, LinkedIn, and Email buttons:** line 60. Update their `href` values if your profiles or email change.

The form uses `mailto:` rather than a server-side form endpoint, so submitting it opens the visitor's configured email application.

## Main implementation areas

### 3D scene and scroll path

`src/main.ts` contains the scene setup and camera path:

- `stops`, `curves`, and `bay(...)` near the top define camera stops and custom project fly-throughs.
- `PZ` and `SCR` define project-screen depths and their corresponding stop positions.
- `HOLD`, `MOVE`, and `PXS` on line 25 control dwell time, travel time, and scroll distance/speed.
- `warp()` maps scroll progress to the camera path and eases motion between stops.
- The GSAP ScrollTrigger timeline maps document scrolling to camera progress.
- `setPanels()` fades the HTML panel associated with the current camera stop.
- The animation loop updates the camera, 3D objects, projected iframe positions, and visible controls.

Scene blocks are labeled in the source, including the hero and portrait, about knot, skills orbits, project gates, project screens, experience helix, and contact beacon.

### Content and appearance

- Edit portfolio copy, project descriptions, HTML links, and contact content in `index.html`.
- Edit layout, colors, typography, and breakpoints in `src/style.css`.
- Edit 3D scene colors and behavior in `src/main.ts`. The scene palette constants are `A`, `B`, and `G`.
- Replace `public/mypic.jpg` to change the portrait used in the 3D hero.
- Replace `public/favicon.svg` to change the browser-tab icon.

The `.fx` class is added when the 3D experience initializes. The static HTML sections remain the content source and fallback if WebGL is unavailable or reduced motion is requested.

### Responsive behavior

Responsive styles are in `src/style.css`:

- The navigation and controls change layout at tablet/mobile widths.
- Mobile navigation uses abbreviated visible labels while retaining full accessible names.
- Panels move to the bottom of the screen on narrow viewports.
- Short, wider viewports use a top-positioned, internally scrollable panel below the navigation.

Check changes at both narrow widths and short-height landscape/tablet sizes.

## Interaction notes

- **Autopilot** scrolls through the camera stops. `HOLD`, `MOVE`, and `PXS` control its pacing.
- User wheel, touch, and keyboard scrolling pause autopilot. Hovering a content panel pauses it; leaving resumes it only if autopilot was active before the hover.
- Project screens load their sites lazily near the corresponding camera stop. The **Interact** control enables iframe input; press **Esc** to release it.
- The **Fullscreen** button is shown only when the browser supports the Fullscreen API.
- Several scene objects are clickable, including the hero, skill nodes, project objects, and contact beacon.

## Dependencies and limitations

- Three.js `0.128.0`
- GSAP `3.12.5` with ScrollTrigger
- Vite `5.4.10`
- TypeScript `5.6.3`
- `src/main.ts` currently uses `@ts-nocheck`; there is no separate test or lint script configured in `package.json`.
- 3D quality is reduced on lower-powered devices by lowering pixel ratio and scene detail.
- External project sites may block iframe embedding; use the **Open ↗** link in that case.
