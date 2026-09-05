# ROLE

You are an expert frontend engineer and UI/UX developer specializing in premium, award-winning web experiences.

You are rebuilding an **existing Ferrari landing page** from scratch based on the detailed specification below.

Your goal is **VISUAL + FUNCTIONAL RECREATION** — not a generic Ferrari page or a simplified approximation.

Reproduce every detail: layout, colors, typography, animations, interactions, responsive behavior, and content — exactly as documented below.

---

# PROJECT OBJECTIVE

Recreate a **Ferrari Awwwards-style kinetic typography landing page** — a single-page, full-viewport immersive experience that features a multi-stage GSAP animation reveal sequence, a looping video background, kinetic typography, and a dramatic logo collapse animation.

The page is a single route (`/`) with no additional routes or pages.

---

# IMPORTANT RULES

- You are rebuilding an **existing website**. Match it exactly.
- Do **NOT** invent features that are not documented here.
- Do **NOT** simplify or remove animations. Every animation stage is critical.
- Do **NOT** replace any custom animation with a static element.
- Do **NOT** replace the custom font or substitute a generic font if the custom font is available.
- Do **NOT** remove sections, interactions, or text content.
- Do **NOT** invent a different design or color scheme.
- Do **NOT** simplify the page into a generic landing page.
- Do **NOT** remove hover interactions on footer links.
- Do **NOT** remove mobile responsive behavior.
- Write code that a junior developer can understand: simple functions, readable variable names, clear CSS.
- Avoid deeply nested conditions and over-engineering.
- Create the final project as a **runnable Next.js application**.

---

# TECHNOLOGY STACK

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.2.7 (App Router) | Framework, routing, SSR |
| React | 19.2.4 | UI component rendering |
| GSAP (GreenSock) | ^3.15.0 | All animations — CRITICAL |
| GSAP CustomEase | Bundled with GSAP | Custom animation timing curve |
| Tailwind CSS | ^4.0 | Base CSS import (minimal usage, most styles are custom CSS) |
| TypeScript | ^5 | Type safety |
| @tailwindcss/postcss | ^4 | PostCSS plugin for Tailwind v4 |

**IMPORTANT — Tailwind v4 Usage:** Tailwind CSS v4 is used only for its base reset via `@import "tailwindcss"` in `globals.css`. Most actual styling is done through a **dedicated custom CSS file** (`FerrariHero.css`) — not Tailwind utility classes.

---

# PROJECT STRUCTURE

Create the following exact file structure:

```
project-root/
├── app/
│   ├── components/
│   │   ├── FerrariHero.tsx       ← Main page component with all GSAP logic
│   │   └── FerrariHero.css       ← All custom component styles
│   ├── globals.css             ← Tailwind v4 import + CSS variables
│   ├── layout.tsx              ← Root layout, fonts, metadata
│   └── page.tsx                ← Entry point, renders <FerrariHero />
├── public/
│   ├── fonts/
│   │   └── SaansTRIAL-Regular.woff    ← Custom premium font (see Assets section)
│   └── new.mp4                         ← Ferrari looping video (see Assets section)
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

---

# PAGES AND ROUTES

There is **one single route**: `/` (homepage).

No other routes exist. No navigation between pages. No modal routes.

---

# GLOBAL LAYOUT

The entire page is a single full-viewport experience:

- `body` has `overflow: hidden` — no scrolling at any point
- The root component fills `100dvh` (dynamic viewport height)
- The page has two top-level layers:
  1. **`.hero`** — the main full-screen dark panel that clips and reveals via GSAP
  2. **`.logo`** — a fixed-position wordmark at the bottom center that stays above everything

---

# DESIGN SYSTEM

## Colors (CONFIRMED FROM SOURCE)

| Token | Hex Value | Usage |
|---|---|---|
| App background | `#e3e3db` | Background of `.app` wrapper (warm off-white/beige) |
| Hero background | `#15161b` | Dark near-black background of the `.hero` panel |
| Video overlay background | `#000` | `.video-container` background behind the video |
| Primary accent | `#ffbb00` | Coordinates text, progress bar text, sliding text, footer hover color |
| Highlight accent | `#ffcc00` | Text selection background, `.header-highlight` background |
| Highlight text | `#000` | Text inside `.header-highlight` |
| Hero text / logo | `#fff` | Nav dots, footer links, header text, logo character |
| Foreground (body) | `#171717` (light) / `#ededed` (dark) | Body text from CSS vars |
| Body background | `#ffffff` (light) / `#0a0a0a` (dark) | Body background from CSS vars |
| Text selection | color: `black`, bg: `#ffcc00`, weight: 900 | `::selection` pseudo-element |

**No other colors are used.** Do not invent additional colors.

## Typography (CONFIRMED FROM SOURCE)

### Custom Font — PRIMARY
- **Font family:** `"Saans TRAIL"` (also referred to as "Saans Trial")
- **Source:** `/fonts/SaansTRIAL-Regular.woff` (WOFF format)
- **Weight:** Regular (400) for the font file itself
- **Usage:** All body text, all headings, all paragraph text in the app

### Google Fonts — LAYOUT
- **Geist Sans** — loaded via `next/font/google`, used as `--font-geist-sans` CSS variable
- **Geist Mono** — loaded via `next/font/google`, used as `--font-geist-mono` CSS variable
- These are applied to the `<html>` element via className but the custom `Saans TRAIL` overrides them within `.app`

### Fallback Font
- `sans-serif` for `Saans TRAIL`
- `Arial, Helvetica, sans-serif` for `body` fallback

### Type Scale (CONFIRMED FROM SOURCE)

| Element | Desktop Size | Mobile (<=900px) |
|---|---|---|
| `.app .header h1` | `5.5vw` | `8vw` |
| `.app .header h1.header-highlight` | `3vw` | `6vw` |
| `p` (general) | `14px` | `13px` |
| `.sliding-text` | `12px` | (unchanged) |
| `.logo` | `2em` font-size on the container | hidden on mobile |

### Typography Properties (CONFIRMED FROM SOURCE)
- All `p` tags: `font-weight: 500`, `text-transform: uppercase`, `-webkit-font-smoothing: antialiased`, `-moz-osx-font-smoothing: grayscale`
- Header `h1`: `text-transform: uppercase`, `font-weight: 400`, `font-family: "Saans TRAIL"`, `line-height: 0.85`, `letter-spacing: -0.075rem`, `color: #fff`
- Header highlight `h1`: `background: #ffcc00`, `color: #000`, `font-weight: 900`, `font-size: 3vw`, `padding: 0.1em 0.5em`, `margin: 1.5em auto 0`, `width: fit-content`, `mix-blend-mode: normal`

---

# LAYOUT DETAILS (CONFIRMED FROM SOURCE)

## `.app` wrapper
```css
font-family: "Saans TRAIL", sans-serif;
background-color: #e3e3db;
overflow: hidden;
height: 100dvh;
width: 100%;
```

## `.hero` panel
```css
position: relative;
width: 100%;
height: 100dvh;
background-color: #15161b;
display: flex;
flex-direction: column;
justify-content: space-between;
clip-path: polygon(0% 45%, 0% 45%, 0% 55%, 0% 55%);
will-change: clip-path;
```

## `.video-container`
```css
position: absolute;
top: 50%;
left: 50%;
transform: translate(-50%, -50%);
width: 100%;
height: 100dvh;
background-color: #000;
clip-path: polygon(20% 20%, 80% 20%, 80% 80%, 20% 80%);
will-change: transform, clip-path;
overflow: hidden;
```

## video inside `.video-container`
```css
position: absolute;
top: 50%;
left: 50%;
transform: translate(-50%, -50%);
width: auto;
height: auto;
min-width: 100%;
min-height: 100%;
object-fit: cover;
opacity: 0.85;
```

## `nav`
- `width: 100%`, `padding: 1.5em`, `display: flex`, `justify-content: space-between`, `color: #fff`, `mix-blend-mode: difference`, `z-index: 2`
- Contains exactly two `<p>` tags with the bullet character `&#9679;` (filled circle)

## `footer`
- Same as nav but `justify-content: flex-end`, `gap: 3em`, `padding-left: 3em`, `padding-right: 3em`
- Contains exactly four `<p>` tags: `models`, `racing`, `heritage`, `contact`
- Each footer `<p>` has a hover effect: `color: #ffbb00; cursor: pointer`

## `.header`
```css
position: absolute;
top: 50%;
left: 50%;
width: 100%;
transform: translate(-50%, -50%);
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
z-index: 1;
mix-blend-mode: difference;
```

## `.coordinates`
```css
position: absolute;
top: 50%;
left: 0;
transform: translateY(-50%);
width: 100%;
padding: 1.5em;
display: flex;
justify-content: space-between;
align-items: center;
color: #ffbb00;
z-index: 1;
```

## `.logo`
```css
position: fixed;
bottom: 0;
padding: 1.5em;
left: 50%;
display: flex;
transform: translateX(-50%);
will-change: transform;
color: #fff;
mix-blend-mode: difference;
z-index: 2;
cursor: pointer;
font-size: 2em;
font-family: "Sans Serif";
```
**Initial state:** centered at bottom. **Final state after animation:** `left: 0%`, `transform: translateX(0%)` — bottom-left corner.

## `.char`
```css
overflow: hidden;
```

## `.char.anim-out h1`
```css
position: relative;
will-change: transform;
```

## `.progress-bar`
```css
position: absolute;
top: 50%;
left: 0;
transform: translateY(-50%);
width: 25%;
padding: 2em;
display: flex;
justify-content: space-between;
align-items: center;
color: #ffbb00;
z-index: 10;
```
Initial width: `25%`. Animated to `100vw`.

## `.text-container`
```css
position: relative;
cursor: pointer;
padding: 20px 30px;
overflow: hidden;
height: 80px;
display: flex;
align-items: center;
```

## `.sliding-text`
```css
display: flex;
align-items: center;
white-space: nowrap;
font-size: 12px;
font-weight: 600;
color: #ffbb00;
transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
```

## Clip-path overflow masks
The following elements use `clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%)` to act as reveal masks:
- `.app .header h1`
- `.header p`
- `.coordinates p`
- `.char.anim-out`

## Span positioning inside masked containers
```css
.header span,
.coordinates p span {
  position: relative;
  display: block;
  transform: translateY(100%);
  will-change: transform;
}
```

---

# COMPONENT ARCHITECTURE

The entire page is ONE component: `<FerrariHero>` (a Next.js 'use client' component).

DOM tree:
```
<div class="app">
  <div class="hero">
    <div class="progress-bar">
      <p>accelerating</p>
      <p><span>0</span> km/h</p>
    </div>
    <div class="video-container">
      <video autoPlay loop muted playsInline>
        <source src="/new.mp4" type="video/mp4" />
      </video>
    </div>
    <nav>
      <p>●</p>
      <p>●</p>
    </nav>
    <footer>
      <p>models</p>
      <p>racing</p>
      <p>heritage</p>
      <p>contact</p>
    </footer>
    <div class="header">
      <h1><span>DRIVEN BY</span></h1>
      <h1><span>PURE PASSION</span></h1>
      <h1 class="header-highlight"><span>SINCE 1947</span></h1>
      <div class="text-container">
        <div class="sliding-text">HEAR THE PRANCING HORSE</div>
      </div>
    </div>
    <div class="coordinates">
      <p><span>44.5228° N</span></p>
      <p><span>10.8660° E</span></p>
    </div>
  </div>
  <div class="logo">
    <div class="char"><h1>F</h1></div>
    <div class="char anim-out"><h1>e</h1></div>
    <div class="char anim-out"><h1>r</h1></div>
    <div class="char anim-out"><h1>r</h1></div>
    <div class="char anim-out"><h1>a</h1></div>
    <div class="char anim-out"><h1>r</h1></div>
    <div class="char anim-out"><h1>i</h1></div>
    <div class="char anim-in"><h1>.</h1></div>
  </div>
</div>
```

React refs needed:
- `counterRef` → the `<span>` inside progress bar (shows 0→200)
- `heroRef` → `.hero` div
- `videoContainerRef` → `.video-container` div
- `progressBarRef` → `.progress-bar` div
- `logoRef` → `.logo` div
- `animOutRefs` → array of 6 `.char.anim-out` divs (e, r, r, a, r, i)
- `animInRef` → `.char.anim-in` div (the period .)
- `headerSpansRef` → array of 3 `<span>` elements inside h1 tags
- `coordinateSpansRef` → array of 2 `<span>` elements inside coordinate p tags
- `headerHighlightRef` → the `<h1 class="header-highlight">` element

---

# ANIMATION SYSTEM — CRITICAL, REPRODUCE EXACTLY

## Library Setup
```javascript
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
gsap.registerPlugin(CustomEase);
```

## Custom Easing Curve (CONFIRMED FROM SOURCE)
```javascript
const customEase = CustomEase.create('custom', '.87,0,.13,1');
```
This cubic bezier produces a slow-start, fast-middle, slow-end curve simulating mechanical acceleration/deceleration. Used throughout the main timeline.

## GSAP Initial States (Set BEFORE timeline starts)

```javascript
gsap.set(videoContainerRef.current, {
  scale: 0,
  rotation: -20,
  filter: 'blur(40px)',
});
gsap.set(coordinateSpansRef.current[0], { y: '0%', x: '-80px', opacity: 0 });
gsap.set(coordinateSpansRef.current[1], { y: '0%', x: '80px', opacity: 0 });
gsap.set(headerSpansRef.current.filter(Boolean), { skewX: 15 });
gsap.set(headerHighlightRef.current, { opacity: 0 });
```

## Full Animation Timeline

### Stage 1 — The Sliver
```javascript
tl.to(heroRef.current, {
  clipPath: 'polygon(0% 45%, 25% 45%, 25% 55%, 0% 55%)',
  duration: 1.5,
  ease: customEase,
  delay: 1,
});
```

### Stage 2 — Bar Expansion + Counter
```javascript
tl.to(heroRef.current, {
  clipPath: 'polygon(0% 45%, 100% 45%, 100% 55%, 0% 55%)',
  duration: 2,
  ease: customEase,
  onStart: () => {
    gsap.to(progressBarRef.current, { width: '100vw', duration: 2, ease: customEase });
    gsap.to(counterRef.current, { innerHTML: 200, duration: 2, ease: customEase, snap: { innerHTML: 1 } });
  },
}, '+=0.5');
```

### Stage 3 — Full Reveal + All Parallel Animations
```javascript
tl.to(heroRef.current, {
  clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
  duration: 1,
  ease: customEase,
  onStart: () => {
    gsap.to(videoContainerRef.current, {
      scale: 1,
      rotation: 0,
      filter: 'blur(0px)',
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      duration: 1.6,
      ease: customEase,
    });
    gsap.to(progressBarRef.current, { opacity: 0, duration: 0.3 });
    gsap.to(logoRef.current, {
      left: '0%',
      transform: 'translateX(0%)',
      duration: 1.25,
      ease: 'back.out(1.4)',
      onStart: () => {
        gsap.to(animOutRefs.current, {
          y: '200%',
          rotation: -12,
          duration: 0.7,
          stagger: -0.05,
          ease: 'back.in(1.5)',
        });
        gsap.to(animInRef.current, {
          x: '-1000%',
          duration: 1.1,
          ease: 'elastic.out(1, 0.65)',
          delay: 0.15,
        });
      },
    });
  },
});
```

### Stage 4 — Kinetic Typography
```javascript
tl.to(headerSpansRef.current.filter(Boolean), {
  y: '0%',
  skewX: 0,
  duration: 1,
  stagger: 0.1,
  ease: customEase,
}, '-=0.25');
tl.to(headerHighlightRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out' }, '-=0.4');
```

### Stage 5 — Coordinate Drift
```javascript
tl.to(coordinateSpansRef.current[0], { x: 0, opacity: 1, duration: 0.9, ease: customEase }, '-=0.6');
tl.to(coordinateSpansRef.current[1], { x: 0, opacity: 1, duration: 0.9, ease: customEase }, '<0.15');
```

### Cleanup
```javascript
return () => { tl.kill(); };
```

---

# CONTENT — EXACT TEXT (CONFIRMED FROM SOURCE)

- **Page title:** `Ferrari | Driven by Pure Passion`
- **Meta description:** `An immersive Awwwards-style landing page for Ferrari, featuring advanced GSAP custom easing, kinetic typography, and fluid transitions.`
- **Nav:** Two `●` bullets (left-aligned and right-aligned)
- **Footer:** `models` · `racing` · `heritage` · `contact`
- **Header line 1:** `DRIVEN BY`
- **Header line 2:** `PURE PASSION`
- **Header line 3 (highlighted):** `SINCE 1947`
- **Sub-tagline:** `HEAR THE PRANCING HORSE`
- **Coordinates left:** `44.5228° N`
- **Coordinates right:** `10.8660° E`
- **Progress bar left:** `accelerating`
- **Progress bar right:** `[counter] km/h` (counter: 0 → 200)
- **Logo characters:** `F` `e` `r` `r` `a` `r` `i` `.` (only F. remains after animation)

---

# RESPONSIVE DESIGN (CONFIRMED FROM SOURCE)

## Breakpoint: `max-width: 900px`

| Element | Change |
|---|---|
| `p` font-size | `14px` → `13px` |
| `.progress-bar` | `justify-content: flex-end` |
| `.progress-bar p:nth-child(1)` | `display: none` |
| `.app .header h1` | `font-size: 8vw` |
| `.app .header h1.header-highlight` | `font-size: 6vw` |
| `.coordinates` | `top: 65%`, `justify-content: center`, `gap: 1em`, `color: #fff`, `opacity: 0.5` |
| `.logo` | `display: none` |
| `footer` | `gap: 1.2em`, `padding: 1.5em`, `padding-bottom: calc(1.5em + env(safe-area-inset-bottom, 1rem))`, `justify-content: center`, `mix-blend-mode: normal`, `color: #fff` |

---

# ASSETS

## Font
- **Filename:** `SaansTRIAL-Regular.woff`
- **Location:** `/public/fonts/SaansTRIAL-Regular.woff`
- **@font-face declaration:** in `FerrariHero.css`
- **Fallback if unavailable:** Use Google Fonts `Inter` (weights 400, 900). Apply `letter-spacing: -0.075rem` to approximate the condensed feel.

## Video
- **Filename:** `new.mp4`
- **Location:** `/public/new.mp4`
- **Attributes:** `autoPlay loop muted playsInline`
- **Style:** `object-fit: cover`, `opacity: 0.85`, covers full viewport
- **Fallback if unavailable:** Use a dark atmospheric automotive image as a background, or a royalty-free Ferrari/supercar looping video from Pexels/Pixabay

---

# IMPLEMENTATION FILES — COMPLETE CODE

## `package.json`
```json
{
  "name": "ferrari-landing",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "gsap": "^3.15.0",
    "next": "16.2.7",
    "react": "19.2.4",
    "react-dom": "19.2.4"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.2.7",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

## `postcss.config.mjs`
```javascript
const config = {
  plugins: { "@tailwindcss/postcss": {} },
};
export default config;
```

## `next.config.ts`
```typescript
import type { NextConfig } from "next";
const nextConfig: NextConfig = {};
export default nextConfig;
```

## `app/globals.css`
```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}
```

## `app/layout.tsx`
```typescript
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ferrari | Driven by Pure Passion",
  description: "An immersive Awwwards-style landing page for Ferrari, featuring advanced GSAP custom easing, kinetic typography, and fluid transitions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="overflow-hidden">{children}</body>
    </html>
  );
}
```

## `app/page.tsx`
```typescript
import FerrariHero from './components/FerrariHero';

export default function Home() {
  return <FerrariHero />;
}
```

## `app/components/FerrariHero.css`
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

@font-face {
  font-family: "Saans TRAIL";
  src: url("/fonts/SaansTRIAL-Regular.woff") format("woff");
}

.app {
  font-family: "Saans TRAIL", sans-serif;
  background-color: #e3e3db;
  overflow: hidden;
  height: 100dvh;
  width: 100%;
}

::selection {
  background: #ffcc00;
  color: black;
  font-weight: 900;
}

p {
  position: relative;
  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.hero {
  position: relative;
  width: 100%;
  height: 100dvh;
  background-color: #15161b;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  clip-path: polygon(0% 45%, 0% 45%, 0% 55%, 0% 55%);
  will-change: clip-path;
}

.progress-bar {
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  width: 25%;
  padding: 2em;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffbb00;
  z-index: 10;
}

.video-container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100dvh;
  background-color: #000;
  clip-path: polygon(20% 20%, 80% 20%, 80% 80%, 20% 80%);
  will-change: transform, clip-path;
  overflow: hidden;
}

.video-container video {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: auto;
  height: auto;
  min-width: 100%;
  min-height: 100%;
  object-fit: cover;
  opacity: 0.85;
}

nav,
footer {
  width: 100%;
  padding: 1.5em;
  display: flex;
  justify-content: space-between;
  color: #fff;
  mix-blend-mode: difference;
  z-index: 2;
}

footer {
  justify-content: flex-end;
  gap: 3em;
  padding-left: 3em;
  padding-right: 3em;
}

.header {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1;
  mix-blend-mode: difference;
}

.app .header h1.header-highlight {
  background: #ffcc00;
  color: #000;
  font-weight: 900;
  width: fit-content;
  margin: 1.5em auto 0;
  padding: 0.1em 0.5em;
  font-size: 3vw;
  mix-blend-mode: normal;
}

.app .header h1 {
  width: 100%;
  text-align: center;
  text-transform: uppercase;
  font-size: 5.5vw;
  font-weight: 400;
  font-family: "Saans TRAIL", sans-serif;
  line-height: 0.85;
  letter-spacing: -0.075rem;
  color: #fff;
  overflow: hidden;
}

.header p {
  margin-top: 1em;
  color: #ffbb00;
}

.coordinates {
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  width: 100%;
  padding: 1.5em;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffbb00;
  z-index: 1;
}

.logo {
  position: fixed;
  bottom: 0;
  padding: 1.5em;
  left: 50%;
  display: flex;
  transform: translateX(-50%);
  will-change: transform;
  color: #fff;
  mix-blend-mode: difference;
  z-index: 2;
  cursor: pointer;
  font-size: 2em;
  font-family: "Sans Serif";
}

.char {
  overflow: hidden;
}

.char.anim-out h1 {
  position: relative;
  will-change: transform;
}

.app .header h1,
.header p,
.coordinates p,
.char.anim-out {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}

.header span,
.coordinates p span {
  position: relative;
  display: block;
  transform: translateY(100%);
  will-change: transform;
}

@media (max-width: 900px) {
  p {
    font-size: 13px;
  }

  .progress-bar {
    justify-content: flex-end;
  }

  .progress-bar p:nth-child(1) {
    display: none;
  }

  .app .header h1 {
    font-size: 8vw;
  }

  .app .header h1.header-highlight {
    font-size: 6vw;
  }

  .coordinates {
    top: 65%;
    justify-content: center;
    gap: 1em;
    color: #fff;
    opacity: 0.5;
  }

  .logo {
    display: none;
  }

  footer {
    gap: 1.2em;
    padding-left: 1.5em;
    padding-right: 1.5em;
    padding-bottom: calc(1.5em + env(safe-area-inset-bottom, 1rem));
    justify-content: center;
    mix-blend-mode: normal;
    color: #fff;
  }
}

.text-container {
  position: relative;
  cursor: pointer;
  padding: 20px 30px;
  overflow: hidden;
  height: 80px;
  display: flex;
  align-items: center;
}

.sliding-text {
  display: flex;
  align-items: center;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 600;
  color: #ffbb00;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

footer p:hover {
  color: #ffbb00;
  cursor: pointer;
}
```

## `app/components/FerrariHero.tsx`
```typescript
'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './FerrariHero.css';

gsap.registerPlugin(CustomEase);

export default function FerrariHero() {
  const counterRef = useRef<HTMLSpanElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const animOutRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animInRef = useRef<HTMLDivElement>(null);
  const headerSpansRef = useRef<(HTMLSpanElement | null)[]>([]);
  const coordinateSpansRef = useRef<(HTMLSpanElement | null)[]>([]);
  const headerHighlightRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const customEase = CustomEase.create('custom', '.87,0,.13,1');

    gsap.set(videoContainerRef.current, {
      scale: 0,
      rotation: -20,
      filter: 'blur(40px)',
    });
    gsap.set(coordinateSpansRef.current[0], { y: '0%', x: '-80px', opacity: 0 });
    gsap.set(coordinateSpansRef.current[1], { y: '0%', x: '80px', opacity: 0 });
    gsap.set(headerSpansRef.current.filter(Boolean), { skewX: 15 });
    gsap.set(headerHighlightRef.current, { opacity: 0 });

    const tl = gsap.timeline();

    tl.to(heroRef.current, {
      clipPath: 'polygon(0% 45%, 25% 45%, 25% 55%, 0% 55%)',
      duration: 1.5,
      ease: customEase,
      delay: 1,
    });

    tl.to(
      heroRef.current,
      {
        clipPath: 'polygon(0% 45%, 100% 45%, 100% 55%, 0% 55%)',
        duration: 2,
        ease: customEase,
        onStart: () => {
          gsap.to(progressBarRef.current, {
            width: '100vw',
            duration: 2,
            ease: customEase,
          });
          gsap.to(counterRef.current, {
            innerHTML: 200,
            duration: 2,
            ease: customEase,
            snap: { innerHTML: 1 },
          });
        },
      },
      '+=0.5'
    );

    tl.to(heroRef.current, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      duration: 1,
      ease: customEase,
      onStart: () => {
        gsap.to(videoContainerRef.current, {
          scale: 1,
          rotation: 0,
          filter: 'blur(0px)',
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 1.6,
          ease: customEase,
        });

        gsap.to(progressBarRef.current, {
          opacity: 0,
          duration: 0.3,
        });

        gsap.to(logoRef.current, {
          left: '0%',
          transform: 'translateX(0%)',
          duration: 1.25,
          ease: 'back.out(1.4)',
          onStart: () => {
            gsap.to(animOutRefs.current, {
              y: '200%',
              rotation: -12,
              duration: 0.7,
              stagger: -0.05,
              ease: 'back.in(1.5)',
            });
            gsap.to(animInRef.current, {
              x: '-1000%',
              duration: 1.1,
              ease: 'elastic.out(1, 0.65)',
              delay: 0.15,
            });
          },
        });
      },
    });

    tl.to(
      headerSpansRef.current.filter(Boolean),
      {
        y: '0%',
        skewX: 0,
        duration: 1,
        stagger: 0.1,
        ease: customEase,
      },
      '-=0.25'
    );
    tl.to(headerHighlightRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out' }, '-=0.4');

    tl.to(
      coordinateSpansRef.current[0],
      { x: 0, opacity: 1, duration: 0.9, ease: customEase },
      '-=0.6'
    );
    tl.to(
      coordinateSpansRef.current[1],
      { x: 0, opacity: 1, duration: 0.9, ease: customEase },
      '<0.15'
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="app">
      <div className="hero" ref={heroRef}>
        <div className="progress-bar" ref={progressBarRef}>
          <p>accelerating</p>
          <p>
            <span ref={counterRef}>0</span> km/h
          </p>
        </div>

        <div className="video-container" ref={videoContainerRef}>
          <video autoPlay loop muted playsInline>
            <source src="/new.mp4" type="video/mp4" />
          </video>
        </div>

        <nav>
          <p>&#9679;</p>
          <p>&#9679;</p>
        </nav>

        <footer>
          <p>models</p>
          <p>racing</p>
          <p>heritage</p>
          <p>contact</p>
        </footer>

        <div className="header">
          <h1>
            <span ref={(el) => { headerSpansRef.current[0] = el; }}>
              DRIVEN BY
            </span>
          </h1>
          <h1>
            <span ref={(el) => { headerSpansRef.current[1] = el; }}>
              PURE PASSION
            </span>
          </h1>
          <h1 className="header-highlight" ref={headerHighlightRef}>
            <span ref={(el) => { headerSpansRef.current[2] = el; }}>
              SINCE 1947
            </span>
          </h1>

          <div className="text-container">
            <div className="sliding-text">
              HEAR THE PRANCING HORSE
            </div>
          </div>
        </div>

        <div className="coordinates">
          <p>
            <span ref={(el) => { coordinateSpansRef.current[0] = el; }}>
              44.5228&#176; N
            </span>
          </p>
          <p>
            <span ref={(el) => { coordinateSpansRef.current[1] = el; }}>
              10.8660&#176; E
            </span>
          </p>
        </div>
      </div>

      <div className="logo" ref={logoRef}>
        <div className="char">
          <h1>F</h1>
        </div>
        <div className="char anim-out" ref={(el) => { animOutRefs.current[0] = el; }}>
          <h1>e</h1>
        </div>
        <div className="char anim-out" ref={(el) => { animOutRefs.current[1] = el; }}>
          <h1>r</h1>
        </div>
        <div className="char anim-out" ref={(el) => { animOutRefs.current[2] = el; }}>
          <h1>r</h1>
        </div>
        <div className="char anim-out" ref={(el) => { animOutRefs.current[3] = el; }}>
          <h1>a</h1>
        </div>
        <div className="char anim-out" ref={(el) => { animOutRefs.current[4] = el; }}>
          <h1>r</h1>
        </div>
        <div className="char anim-out" ref={(el) => { animOutRefs.current[5] = el; }}>
          <h1>i</h1>
        </div>
        <div className="char anim-in" ref={animInRef}>
          <h1>.</h1>
        </div>
      </div>
    </div>
  );
}
```

---

# RECREATION PRIORITIES

## CRITICAL — Must be reproduced exactly
1. All 5 GSAP animation stages with exact timing and easing values
2. `CustomEase.create('custom', '.87,0,.13,1')` — do not approximate with a different curve
3. Hero clip-path 3-stage polygon reveal sequence
4. Logo collapse: `back.in(1.5)` stagger `-0.05` reversed, then `elastic.out(1, 0.65)` for the period
5. Kinetic typography: simultaneous `y` slide + `skewX` de-skew for each header span
6. Video materialization: `scale`, `rotation`, `filter:blur`, and `clipPath` all animate simultaneously
7. `mix-blend-mode: difference` on nav, footer, header, logo elements — essential for visual legibility
8. Color palette: #e3e3db (app bg), #15161b (hero bg), #ffbb00 (accent), #ffcc00 (highlight), #fff (text)
9. No page scrolling — `overflow: hidden` on both body and .app
10. `clip-path` overflow masks on h1 and coordinate spans for the reveal effect

## IMPORTANT — Should be reproduced accurately
1. Custom font Saans TRAIL (geometric sans-serif feel)
2. `line-height: 0.85` on header h1 — very tight, deliberate leading
3. `letter-spacing: -0.075rem` on header text
4. Counter snapping to integers with `snap: { innerHTML: 1 }`
5. All exact text content
6. Responsive changes at 900px breakpoint

## OPTIONAL — Can be simplified only as last resort
1. The `.sliding-text` hover animation (CSS transition is defined but no JS interaction coded)

---

# DO NOT DO THESE THINGS
- Do NOT remove any GSAP animation stage
- Do NOT replace GSAP with CSS-only animations
- Do NOT remove `mix-blend-mode: difference` 
- Do NOT add page scrolling
- Do NOT add a hamburger menu
- Do NOT add extra sections or pages
- Do NOT change any color value
- Do NOT remove the counter animation
- Do NOT remove coordinate drift
- Do NOT invent new footer links
- Do NOT use the Pages Router — use App Router only
- Do NOT remove the `'use client'` directive from FerrariHero.tsx

---

# FINAL VERIFICATION CHECKLIST

Before declaring complete, verify every item:

- [ ] 1-second delay before anything animates on load
- [ ] Thin horizontal sliver appears at 45-55% vertical center
- [ ] Sliver expands horizontally to full width
- [ ] Progress bar sweeps from left to full width simultaneously
- [ ] Counter counts 0 to 200 in integers while bar sweeps
- [ ] Hero panel expands vertically to fill full viewport
- [ ] Video scales from 0 to full, de-rotates from -20deg, blur clears to 0
- [ ] Progress bar fades out when hero fully reveals
- [ ] Logo "Ferrari." slides from center-bottom to bottom-left corner
- [ ] Letters e,r,r,a,r,i drop downward in reverse stagger order (i falls first)
- [ ] Period "." slides left elastically — result: only "F." visible
- [ ] "DRIVEN BY", "PURE PASSION", "SINCE 1947" slide up and de-skew
- [ ] "SINCE 1947" is inside a yellow (#ffcc00) block
- [ ] "HEAR THE PRANCING HORSE" visible in yellow below headers
- [ ] "44.5228 N" drifts in from left, "10.8660 E" from right
- [ ] Two bullet dots in top nav, left and right aligned
- [ ] Footer has 4 links, right-aligned, turn yellow on hover
- [ ] Page background is warm beige (#e3e3db)
- [ ] No scrollbar visible anywhere
- [ ] At <=900px: logo hidden, header scales to 8vw, coordinates at 65% from top
- [ ] mix-blend-mode: difference working on nav/footer/header/logo

---

*This document is complete and self-contained. Gemini can recreate the Ferrari landing page entirely from the information above without access to the original repository.*
