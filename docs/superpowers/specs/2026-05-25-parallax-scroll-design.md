# Parallax Scroll Design

**Goal:** Add subtle depth-layered parallax scroll animation to all page hero sections and key decorative elements (scope B), using Framer Motion's existing `useScroll` + `useTransform` hooks.

**Architecture:** Inline parallax per section — no new abstraction. Each section hero gets a `ref`, backdrop layers each get a `y` transform derived from `scrollYProgress`. Existing `breathing` (scale/opacity) animations on glows are preserved alongside the new `y` parallax.

---

## Scope

### Hero backdrop (all 6 pages)
Each hero section: dot grid, glow top-right, glow bottom-left get independent `y` transforms.

| Layer | Transform range | Effect |
|---|---|---|
| Dot grid | `0% → -15%` | Floats up slowly |
| Glow top-right | `0% → -20%` | Drifts up faster |
| Glow bottom-left | `0% → 10%` | Drifts downward slightly |

### Decorative section elements (scope B)
Elements *between* sections that give depth to the page body.

| Element | File | Transform |
|---|---|---|
| Ghost number "02" | `AboutContent.tsx` — "Our Commitment" section | `0% → -25%` |
| Vertical gold line | `AboutContent.tsx` — tagline section | `0% → -8%` |
| Decorative rings (3 layers) | `Hero.tsx` — home hero | `-5% → -18%` each (staggered) |
| Dot grid panels (home hero) | `Hero.tsx` | `0% → -12%` |

---

## Implementation Pattern

```tsx
// 1. Add ref to section element
const sectionRef = useRef<HTMLElement>(null);

// 2. Track scroll relative to section
const { scrollYProgress } = useScroll({
  target: sectionRef,
  offset: ["start end", "end start"],
});

// 3. Map progress to y offset per layer
const dotY    = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
const glowTopY  = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
const glowBotY  = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

// 4. Apply to motion.div via style prop
<motion.div style={{ y: dotY }} ... />
```

---

## Files Modified

1. `components/sections/Hero.tsx` — home hero backdrop (rings, dot grids, glows, vertical line)
2. `components/sections/AboutContent.tsx` — hero backdrop + ghost number + tagline line
3. `components/sections/ServicesIndexContent.tsx` — hero backdrop
4. `components/sections/NewsIndexContent.tsx` — hero backdrop
5. `components/sections/JobsIndexContent.tsx` — hero backdrop
6. `components/sections/ContactContent.tsx` — hero backdrop

---

## Constraints

- `useScroll` / `useTransform` require `'use client'` — all target files already are client components
- Existing `breathing` animations (`scale`, `opacity` loops) on glows are preserved — Framer Motion applies both `style.y` and `animate` independently
- No new dependencies
- `overflow-hidden` on section already present in all hero sections — parallax layers clip correctly
