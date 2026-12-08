# Design System Master File — Digital Dimension

> **LOGIC:** Global Source of Truth for Digital Dimension Developer Portfolio.
> Follows UI UX Pro Max standards: Dark Aesthetic, Subtle Emerald Accents, Editorial Typography, Bento & HUD Structures.

---

**Project:** Digital Dimension
**Version:** 2.0.0
**Category:** Experimental Futuristic Developer Portfolio
**Design Dials:** Variance 8/10 (Bold / Asymmetric / Editorial) | Motion 7/10 (Standard Scroll-Scrubbed) | Density 5/10 (Standard Architectural)

---

## Global Rules

### Color Palette (Dark Void & Precision Emerald)

| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Deep Background | `#030706` | `--color-bg-base` | Infinite void, canvas background |
| Surface Dark | `#060D09` | `--color-surface-base` | Section backgrounds, card base |
| Surface Card | `#09140F` | `--color-surface-card` | Bento cells, project cards |
| Surface Elevated | `#0E1F18` | `--color-surface-elevated` | Hover states, active overlays, modals |
| Emerald Primary | `#00E89A` | `--color-emerald-primary` | Key CTAs, primary active highlights |
| Emerald Secondary | `#00B878` | `--color-emerald-secondary` | Supporting badges, gradient stops |
| Emerald Glow | `#00FFAA` | `--color-emerald-glow` | 3D wireframe emissive, focal glow |
| Text Primary | `#F1F5F3` | `--color-text-primary` | High-contrast headlines & body |
| Text Secondary | `#8E9E95` | `--color-text-secondary` | Descriptions, metadata |
| Text Muted | `#5A6F64` | `--color-text-muted` | Technical timestamps, coordinates |
| Border Default | `#142820` | `--color-border-dark` | 1px architectural grid lines |
| Border Glow | `rgba(0, 232, 154, 0.35)` | `--color-border-glow` | Hover states, focus rings |

---

### Typography (Editorial Sans + Precision Terminal Monospace)

- **Display / Editorial Headings:** `Space Grotesk` (weights 500, 600, 700)
  - Editorial scale: Ultra-large headlines (`clamp(2.5rem, 7vw, 6.5rem)`), uppercase tracking-tight, negative letter-spacing (`-0.03em`), line-height `0.95-1.05`.
  - Editorial style: Dynamic split text styling (outline text, gradient fill, inline technical bracket tags).
- **Technical & Monospace Accents:** `JetBrains Mono` (weights 400, 500, 600)
  - Code snippets, HUD metadata, coordinates, state tags, timestamps, numbers.
- **Body:** `Space Grotesk` (weights 400, 500)
  - High-legibility line-height (`1.6-1.7`), comfortable line-length (`max-w-2xl`).

---

### Key Effects & Editorial Visual Language

1. **Architectural Grid Lines:** Thin `1px` lines (`#142820`) forming editorial column dividers, coordinate ticks `[X: +1.5, Y: -0.1]`, and corner crosshairs (`+`).
2. **Glassmorphism & Depth:** Backdrop-blur (`16px`) with semi-transparent surfaces (`rgba(6, 13, 9, 0.75)`), preserving full visual clarity of the underlying 3D WebGL world.
3. **Bento Asymmetry:** Unconventional layout spans (e.g. 7-5, 8-4, alternating card heights, floating badges, marquee ticker).
4. **Interactive 3D Synergy:** The 3D torus, particle vortex, and morphing geometry are visible through sections and respond smoothly to scroll position and mouse coordinates.

---

### Motion & Interactions

- **Micro-interactions:** Interactive elements feature smooth `200-300ms` transitions with `scale(1.02)`, border glow, and magnetic translation.
- **Scroll Response:** 3D camera and geometry interpolate smoothly along a multi-axis path (X, Y, Z depth + rotational yaw/pitch) tied to page scroll progress.
- **Reduced Motion:** When `prefers-reduced-motion` is active, particle velocities decrease, 3D animations freeze to legible static poses, and transforms are replaced by simple opacity fades.

  background: transparent;
  color: #18181B;
  border: 2px solid #18181B;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #FAFAFA;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #18181B;
  outline: none;
  box-shadow: 0 0 0 3px #18181B20;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Brutalism

**Keywords:** Raw, unpolished, stark, high contrast, plain text, default fonts, visible borders, asymmetric, anti-design

**Best For:** Design portfolios, artistic projects, counter-culture brands, editorial/media sites, tech blogs

**Key Effects:** No smooth transitions (instant), sharp corners (0px), bold typography (700+), visible grid, large blocks

### Page Pattern

**Pattern Name:** Scroll-Triggered Storytelling

- **Conversion Strategy:** Keep the narrative understandable without scroll-driven effects. Use progress indicator. Mobile: simplify animations. Keep DOM reading order complete; disable parallax and scroll-scrub under reduced motion. Pause scroll animation when offscreen or hidden and render each chapter in its final readable state under reduced motion.
- **CTA Placement:** End of each chapter (mini) + Final climax CTA
- **Section Order:** Intro hook > Chapter 1 (problem) > Chapter 2 (journey) > Chapter 3 (solution) > Climax CTA

---

## Motion

**Stagger List** (Standard) — Trigger: load or scroll | Duration: 300-450ms | Easing: `back.out(1.4)`

```js
gsap.from('.grid-item', { opacity: 0, scale: 0.92, y: 16, duration: 0.4, stagger: { each: 0.06, from: 'start', grid: 'auto' }, ease: 'back.out(1.4)' });
```

**Framework notes:** grid: 'auto' lets GSAP infer rows/columns from a CSS grid layout for a natural wave stagger; Use matchMedia('(prefers-reduced-motion: reduce)') to skip non-essential motion and render the final state immediately

- ✅ Combine with from: 'center' for a bento-grid layout to draw the eye inward first
- ❌ Don't use back.out on dense data tables; the overshoot reads as sloppy on informational UI
- ⚡ Group DOM writes; avoid interleaving layout reads (getBoundingClientRect) between staggered tweens

---

## Anti-Patterns (Do NOT Use)

- ❌ Corporate templates
- ❌ Generic layouts

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
