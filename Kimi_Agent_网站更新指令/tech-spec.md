# Technical Specification — Qwen Personal Website

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.0 | UI framework |
| react-dom | ^19.0 | DOM renderer |
| vite | ^6.0 | Build tool |
| @vitejs/plugin-react | ^4.4 | Vite React integration |
| tailwindcss | ^4.0 | Utility-first CSS |
| @tailwindcss/vite | ^4.0 | Tailwind Vite plugin |
| gsap | ^3.12 | Animation engine (ScrollTrigger, SplitText) |
| lenis | ^1.1 | Smooth scroll with inertia |
| splitting | ^1.0 | Text splitting for character/word-level animations |
| typescript | ^5.7 | Type safety |
| @types/react | ^19.0 | React type definitions |
| @types/react-dom | ^19.0 | ReactDOM type definitions |

**Design dependencies:** Clash Display (loaded via @font-face from CDN or self-hosted), Inter (Google Fonts / native), IBM Plex Mono (Google Fonts / native).

**GSAP plugins used:** ScrollTrigger (free, included in gsap package). SplitText is NOT used — Splitting.js handles text splitting. Register ScrollTrigger once at app entry.

---

## Component Inventory

### Layout

| Component | Source | Reuse |
|-----------|--------|-------|
| Navigation | Custom | Single instance, fixed position, persistent |
| MobileMenu | Custom | Rendered within Navigation, full-screen overlay |

### Sections

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Full-viewport hero with massive typography |
| AboutSection | Custom | Two-column bio + stat cards |
| InterestsSection | Custom | Three-card grid |
| PhilosophySection | Custom | Centered statement with rotating symbol ring |
| QuoteSection | Custom | Inverted (blue background) quote block |
| ContactFooter | Custom | Contact info + rotating ring + footer bar |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| Symbol | Custom (inline SVG) | HeroSection, InterestsSection, PhilosophySection, ContactFooter, QuoteSection — all 9 geometric symbol types |
| SymbolScatter | Custom | HeroSection (corner cluster), Interest cards (decorative) — random grid arrangement |
| SymbolRing | Custom | PhilosophySection (bg decoration), ContactFooter (centerpiece) — circular arrangement with CSS rotation |
| StatCard | Custom | AboutSection (x3) — bordered card with label/value/sub structure |
| InterestCard | Custom | InterestsSection (x3) — bordered card with icon/title/body/tag structure |
| CascadeText | Custom | HeroSection, InterestsSection, PhilosophySection, QuoteSection, ContactFooter — scroll-linked character/word cascade wrapper |

### Hooks

| Hook | Purpose |
|------|---------|
| useLenis | Initializes and provides Lenis instance; wires ScrollTrigger sync and GSAP ticker |
| useCascade | Applies GSAP ScrollTrigger-driven translateX cascade to Splitting.js output per design.md formula |

---

## Animation Implementation

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Scroll-Linked Character Cascade | gsap (ScrollTrigger) + splitting | Splitting.js splits text into chars/words. Custom hook computes per-char spread from viewport-center distance and drives gsap.from() with scrubbed ScrollTrigger. Word-level and char-level variants. Recalculated on resize. | **High** 🔒 |
| Rotating Symbol Ring | CSS animation | CSS `@keyframes rotate` with `animation: 60s linear infinite`. Counter-clockwise for Philosophy, clockwise (via `reverse`) for Contact. Hover slows duration via CSS transition on `animation-duration`. Pure CSS, no JS. | Low |
| Symbol Scatter | Custom (React) | React component renders N symbols in a grid with randomized type/rotation via `useMemo`. Static output, no animation library needed. | Low |
| Card Hover (stat + interest) | CSS transitions | `transition` on border-color, transform, box-shadow. Interest cards add title translateX and icon rotate. All pure CSS `:hover`. | Low |
| Link Underline Slide | CSS transitions | Pseudo-element with `transform: scaleX()` and `transform-origin` transition on hover. Pure CSS. | Low |
| Section Entrance (fade-up) | gsap (ScrollTrigger) | Batch `gsap.from()` with ScrollTrigger `toggleActions`. Staggered opacity + translateY. Applied to all sections. | Low |
| Mobile Menu Overlay | gsap | Fade-in overlay (opacity 0→1, 0.3s). Links stagger in. | Low |
| Smooth Scroll | lenis | Global Lenis instance synced to ScrollTrigger and GSAP ticker. All anchor links use `lenis.scrollTo()`. | Low |

---

## State & Logic

No global state management library is needed. All interactions are local:

- **Mobile menu open/close**: Local `useState` in Navigation component
- **Lenis instance**: Stored in a React context (or ref) by `useLenis` hook so Navigation can call `lenis.scrollTo()` for anchor links
- **Cascade recalculation on resize**: The `useCascade` hook must listen to window resize, debounce (150ms), re-run Splitting, and recreate GSAP ScrollTrigger instances. Cache window width to avoid redundant recalculations

---

## Other Key Decisions

**Splitting.js over GSAP SplitText**: The design explicitly specifies Splitting.js. SplitText is a paid GSAP plugin; Splitting.js is the specified open-source alternative. The CascadeText component wraps Splitting.js output in the required `display: inline-block` containers before GSAP animates.

**No shadcn/ui**: This is a purely presentational, animation-heavy personal site with custom-styled everything. No standard UI primitives (forms, dialogs, tables) are needed. Adding shadcn would introduce unnecessary overhead.

**Symbol system as inline SVG React components**: All 9 symbol types are rendered as inline SVG elements within a single `Symbol` component that accepts a `type` prop. This allows CSS `currentColor` for dynamic stroke coloring and `vector-effect: non-scaling-stroke` for crisp rendering at any scale.

**Anchor link smooth scroll**: All internal anchor links (nav, bottom nav) call `lenis.scrollTo(targetId)` instead of default browser behavior. The `useLenis` hook exposes the instance via context for this purpose.
