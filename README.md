# 🏎️ Ferrari — Awwwards-Style Kinetic Typography Landing Page

A high-fidelity, visually immersive landing page inspired by premium Awwwards-winning websites, built for **Ferrari**. Featuring advanced **GSAP timeline orchestrations**, **Tailwind CSS v4**, and **Next.js (App Router)**.

---

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2.7-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/GSAP-3.15-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Style-Awwwards_Inspired-FF5B5B?style=for-the-badge" alt="Style: Awwwards" />
</p>

---

## 🌟 Visual & Interactive Journey

The landing page implements a synchronized, multi-stage loading and reveal experience using **GSAP Custom Easing** and hardware-accelerated CSS properties:

```mermaid
graph TD
    A[Initial State: Viewport Clipped & Blurred] -->|Stage 1: Delay 1s| B[Central Horizontal Sliver Reveals]
    B -->|Stage 2: Width 0 to 100vw| C[Speedometer Counts 0 → 200 km/h]
    C -->|Stage 3: Full Clip Expansion| D[Video Scales & Blur Clears]
    D -->|Stage 3: Parallel| E[Logo Collapse Animation: Ferrari. → F.]
    D -->|Stage 4: Kinetic Entry| F[Text Skew/Slide: DRIVEN BY PURE PASSION]
    D -->|Stage 5: drift entry| G[Maranello Coordinates Drift In]
```

### 🎬 Animation Stages Explained

1. **The Sliver (Stage 1)**
   The screen starts clipped to a narrow central viewport: `polygon(0% 45%, 0% 45%, 0% 55%, 0% 55%)`. GSAP initiates the sequence by pulling this open horizontally to `25%` width, introducing the custom ease curve (`.87, 0, .13, 1`).

2. **The Acceleration Loader (Stage 2)**
   The horizontal clip extends to full width (`100%`) while a progress bar sweeps across the viewport. Concurrently, a numeric counter accelerates from `0 to 200 km/h` simulating the acceleration of a Prancing Horse.

3. **The Materialization (Stage 3)**
   The clip-path expands vertically to reveal the full page. The background video (`new.mp4`) scales down into place, rotating out of its offset tilt and clearing its `40px` blur, resulting in a smooth "focusing" effect.

4. **The Logo Collapse (Stage 3 Parallel)**
   At the bottom, the full brand wordmark **"Ferrari."** slides in. Instantly, the letters `e-r-r-a-r-i` collapse downward (`y: '200%'`) and skew/rotate out of view using a `back.in(1.5)` ease. The trailing period character `.` slides left with an elastic overshoot (`elastic.out(1, 0.65)`), leaving only a clean, minimal **"F."** badge.

5. **Kinetic Typography (Stage 4)**
   The headlines **"DRIVEN BY PURE PASSION SINCE 1947"** slide up from overflow masks while de-skewing from `15deg` to `0deg`, producing a dynamic typographic entry.

6. **Drifting Coordinates (Stage 5)**
   The geographic coordinates of Ferrari's home base in **Maranello, Italy** (`44.5228° N, 10.8660° E`) drift in from the left and right screen borders to complete the layout.

---

## 🛠️ Tech Stack & Key Technologies

* **Framework:** [Next.js 16 (App Router)](https://nextjs.org) for optimized builds, server rendering, and modern layouts.
* **Animations:** [GSAP (GreenSock)](https://gsap.com/) utilizing `CustomEase` plugin for bespoke timing curves.
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with native PostCSS imports.
* **Typography:** Premium custom typeface (`Saans Trial`) loaded via raw Web Open Font Format (`.woff`).
* **Responsiveness:** Full CSS breakpoints handling typography scale modifications, logo concealment, and coordinate stacking.

---

## 📁 Project Architecture

```bash
├── app/
│   ├── components/
│   │   ├── Boomparis.css     # Bespoke layout definitions & premium typography styling
│   │   └── Boomparis.tsx     # Core GSAP timeline orchestrations & page DOM
│   ├── globals.css           # Tailwind CSS v4 entrypoint
│   ├── layout.tsx            # Global metadata, SEO configuration, and viewport setup
│   └── page.tsx              # Renders the Boomparis component
├── public/
│   ├── fonts/
│   │   └── SaansTRIAL-Regular.woff   # Proprietary brand font
│   ├── new.mp4               # High-definition looping atmospheric video
│   └── logo.png              # High-resolution branding asset
├── package.json              # Script runner and dependencies
└── tsconfig.json             # TypeScript rules configuration
```

---

## 🚀 Getting Started

### 📋 Prerequisites

* **Node.js** (v18.x or later recommended)
* **npm**, **yarn**, **pnpm**, or **bun**

### 💻 Local Setup

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

4. **Access the Site**
   Open [http://localhost:3000](http://localhost:3000) in your web browser to experience the landing page.

---

## 📐 Animation Choreography (Code Snippet)

Here is a look at the core timeline orchestration powering the reveal sequence:

```typescript
const customEase = CustomEase.create('custom', '.87,0,.13,1');

// Stage 1: Horizontal sliver
tl.to(heroRef.current, {
  clipPath: 'polygon(0% 45%, 25% 45%, 25% 55%, 0% 55%)',
  duration: 1.5,
  ease: customEase,
  delay: 1,
});

// Stage 2: Width expansion & speed counter acceleration
tl.to(heroRef.current, {
  clipPath: 'polygon(0% 45%, 100% 45%, 100% 55%, 0% 55%)',
  duration: 2,
  ease: customEase,
  onStart: () => {
    gsap.to(progressBarRef.current, { width: '100vw', duration: 2, ease: customEase });
    gsap.to(counterRef.current, { innerHTML: 200, duration: 2, ease: customEase, snap: { innerHTML: 1 } });
  }
}, '+=0.5');

// Stage 3: Full screen video reveal & logo character collapse
tl.to(heroRef.current, {
  clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
  duration: 1,
  ease: customEase,
  onStart: () => {
    gsap.to(videoContainerRef.current, { scale: 1, rotation: 0, filter: 'blur(0px)', duration: 1.6, ease: customEase });
    gsap.to(animOutRefs.current, { y: '200%', rotation: -12, duration: 0.7, stagger: -0.05, ease: 'back.in(1.5)' });
    gsap.to(animInRef.current, { x: '-1000%', duration: 1.1, ease: 'elastic.out(1, 0.65)', delay: 0.15 });
  }
});
```

---

## 🏆 Awards Worthy Elements

* **Fluid Timings:** Custom easing curves replicate biological, weight-based acceleration.
* **Smart Blend Modes:** Elements toggle color based on contrast rules (`mix-blend-mode: difference`), keeping menus legible as the video loops beneath them.
* **Cinematic Focus:** Simultaneous scaling, rotating, and blur clearing make the video frame feel heavy and mechanical.
* **Kinetic Type Skews:** Skewing letters on entry builds momentum, ensuring they look like they are sliding fast into position.
