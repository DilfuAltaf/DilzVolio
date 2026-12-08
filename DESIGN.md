# DESIGN SYSTEM & VISUAL DIRECTION: DIGITAL DIMENSION

> **Visual Identity & Architectural Manifesto for Dilfu (Alif Pratama)**
> Built following the **Anti-Slop Craftsmanship Standard**: Intentionality, Functional Completeness, Content-Driven Composition, Resilience, and Evidence Over Claims.

---

## 1. Creative Identity & Soul

**Digital Dimension** is a cinematic, dark-void developer portfolio engineered for creative technologist and full-stack engineer **Dilfu (Alif Pratama)**. It sits at the intersection of computer graphics, distributed systems architecture, and human-computer interaction (HCI).

- **Tone & Mood:** Mysterious, architectonic, high-fidelity, restrained luxury, uncompromising precision.
- **Atmosphere:** Deep void space illuminated by focused kinetic light sources, titanium metallic sculptures, and sharp technical telemetry.
- **Anti-Slop Filter Principle:** Every visual element must serve an architectural or navigational purpose. If an element exists solely to mimic generic AI trends (rainbow mesh gradients, meaningless pills, decorative floating blobs), it is rejected.

---

## 2. Color Architecture

| Token Name | Hex Code | Purpose & Semantic Role |
|---|---|---|
| **Void Base** | `#070707` | Primary infinite canvas, 3D viewport background |
| **Surface Dark** | `#0a0a0a` | Secondary panels, filmstrip alternating panes |
| **Surface Card** | `#0e0e0e` | Project cards, interactive frames, HUD boxes |
| **Surface Elevated** | `#141414` | Hover states, active modal layers, popovers |
| **Text Primary** | `#f5f2eb` | Off-white cream for maximum legible contrast |
| **Text Secondary** | `#d4cfc5` | Warm sand for secondary editorial summaries |
| **Text Muted** | `#827e77` | Monospace coordinate stamps, category tags |
| **Border Subtle** | `rgba(255, 255, 255, 0.08)` | 1px architectural grid divisions |
| **Titanium Accent** | `#c89b65` | Warm metallic gold for primary focal points & active badges |
| **Chartreuse Accent** | `#d4f522` | Electric tactical green for navigation ticks & live meters |
| **Cobalt Accent** | `#2563eb` | Deep spectral transition stop |
| **Vermillion Accent** | `#f54922` | Kinetic high-intensity alert & energy stop |

---

## 3. Typography Hierarchy

- **Display & Headlines:** Space Grotesk / Editorial Sans
  - Ultra-large scale: `clamp(2.5rem, 6.5vw, 6rem)`
  - Letter spacing: `-0.03em` for bold condensed impact
  - Line height: `0.95 - 1.05`
- **Editorial Subtitles & Quotes:** Editorial Serif Italic
  - Expressive human literary rhythm; pairs with cold technical grids
- **Technical Readouts & Metadata:** JetBrains Mono
  - Monospace telemetry, coordinates (`[X: +1.4, Y: 0.0]`), version stamps, FPS targets

---

## 4. Motion & Tactile Interaction

1. **Continuous 3D Camera Trajectory:** Single persistent WebGL Canvas tracking scroll progress via an interpolating mathematical camera rig. Framerate capped to 60 FPS; DPR clamped to 1.5.
2. **Horizontal Cinema Filmstrip:** Scrubbed horizontal panorama in Scene 04 with GPU-accelerated `translate3d` without conflicting CSS inline transitions.
3. **Localized Tactile Depth Hover:**
   - Card surfaces dynamically calculate cursor coordinates normalized within their bounds (`--mouse-x`, `--mouse-y`).
   - CSS radial gradients and matrix transforms create a physical, localized indentation/displacement rather than a uniform card tilt.
   - Zero React state re-renders during pointer tracking.
4. **Adaptive Magnetic Attraction:** Reusable hook that anchors to the static initial element bounding box, eliminating drift feedback loops.
5. **Reduced Motion:** When `prefers-reduced-motion` is active:
   - 3D rotations lock to stationary architectural poses.
   - Horizontal sliding transitions convert to clean instant opacity fades.
   - Parallax and magnetic forces are disabled.

---

## 5. Anti-Slop Quality Locks (Project Rules)

- **R-01 (No Generic Gradients):** No default blue-to-purple or purple-to-pink gradients. Only intentional dark void transitions with titanium gold or chartreuse laser accents.
- **R-02 (No Fake Testimonials / Metrics):** Only verifiable real project information (Lentera Sosmed, GrowSpace, ORBIM, BroAgent, PAMALI, Qifaya, Smart Gadget Hub, Koperasiku).
- **R-03 (No Floating Slop Blobs):** No random SVG blobs floating in the background. Visual elements must represent real project mechanics or physical architecture.
- **R-04 (Functional Completeness):** Every button, link, and interactive simulator must perform a concrete, predictable action.
- **R-05 (Accessibility & Contrast):** All text elements maintain WCAG AA contrast ratio against their respective surface backgrounds.
