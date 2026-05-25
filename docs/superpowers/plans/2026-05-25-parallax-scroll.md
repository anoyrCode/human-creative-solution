# Parallax Scroll Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add depth-layered parallax scroll to all page hero backdrops and key decorative elements using Framer Motion `useScroll` + `useTransform`.

**Architecture:** Inline per-section — each hero section gets a `ref`, backdrop layers each get a `y` MotionValue from `useTransform(scrollYProgress, [0,1], ["0%", "N%"])`. Existing `breathing` animations (scale/opacity loops) on glows are preserved alongside the new `y` parallax.

**Tech Stack:** framer-motion 12 (`useScroll`, `useTransform`), React `useRef`, TypeScript. No new dependencies.

---

### Task 1: Hero.tsx — Home page parallax

**Files:**
- Modify: `components/sections/Hero.tsx`

- [ ] **Step 1: Add imports**

Replace line 1–6:
```tsx
'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Users, LayoutGrid, MapPin } from 'lucide-react';
import CountUp from '@/components/ui/CountUp';
```

- [ ] **Step 2: Add ref + scroll hooks inside component body, before `return`**

After `const ease = [0.22, 1, 0.36, 1] as const;` and inside `export default function Hero() {`, add:
```tsx
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%',  '10%']);
  const ring1Y   = useTransform(scrollYProgress, [0, 1], ['0%',  '-5%']);
  const ring2Y   = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const ring3Y   = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const dotTopY  = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const dotBotY  = useTransform(scrollYProgress, [0, 1], ['0%',  '-8%']);
  const lineY    = useTransform(scrollYProgress, [0, 1], ['0%',  '-8%']);
```

- [ ] **Step 3: Add `ref` to section element**

Change:
```tsx
<section className="relative min-h-[92vh] flex items-center py-section-lg overflow-hidden">
```
To:
```tsx
<section ref={sectionRef} className="relative min-h-[92vh] flex items-center py-section-lg overflow-hidden">
```

- [ ] **Step 4: Convert backdrop divs to motion.divs with y**

Inside the `{/* Background layers */}` wrapper, replace the 7 target divs:

**Glow top-right** (was plain `<div>`):
```tsx
{/* Ambient glow — top right */}
<motion.div
  className="absolute -top-20 -right-20 w-[700px] h-[700px] rounded-full"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.18) 0%, transparent 60%)', y: glowTopY }}
/>
```

**Glow bottom-left** (was plain `<div>`):
```tsx
{/* Ambient glow — bottom left */}
<motion.div
  className="absolute -bottom-20 -left-10 w-[500px] h-[500px] rounded-full"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.10) 0%, transparent 65%)', y: glowBotY }}
/>
```

**Ring 560px** (was plain `<div>`):
```tsx
<motion.div
  className="absolute top-1/2 -translate-y-1/2 right-[2%] w-[560px] h-[560px] rounded-full"
  style={{ border: '1px solid rgba(203,164,71,0.18)', y: ring1Y }}
/>
```

**Ring 400px** (was plain `<div>`):
```tsx
<motion.div
  className="absolute top-1/2 -translate-y-1/2 right-[2%] w-[400px] h-[400px] rounded-full"
  style={{ border: '1px solid rgba(203,164,71,0.13)', y: ring2Y }}
/>
```

**Ring 240px** (was plain `<div>`):
```tsx
<motion.div
  className="absolute top-1/2 -translate-y-1/2 right-[2%] w-[240px] h-[240px] rounded-full"
  style={{ border: '1px solid rgba(203,164,71,0.08)', y: ring3Y }}
/>
```

**Dot grid top-right** (was plain `<div>`):
```tsx
{/* Dot grid — top right */}
<motion.div
  className="absolute top-0 right-0 opacity-[0.28]"
  style={{
    backgroundImage: 'radial-gradient(circle, #cba447 1.5px, transparent 1.5px)',
    backgroundSize: '24px 24px',
    width: '320px',
    height: '300px',
    y: dotTopY,
  }}
/>
```

**Dot grid bottom-left** (was plain `<div>`):
```tsx
{/* Dot grid — bottom left */}
<motion.div
  className="absolute bottom-0 left-0 opacity-[0.16]"
  style={{
    backgroundImage: 'radial-gradient(circle, #cba447 1.2px, transparent 1.2px)',
    backgroundSize: '20px 20px',
    width: '240px',
    height: '220px',
    y: dotBotY,
  }}
/>
```

**Vertical gold line** (was plain `<div>`):
```tsx
{/* Vertical gold line — left edge accent */}
<motion.div
  className="absolute left-0 top-0 bottom-0 w-px"
  style={{ background: 'linear-gradient(180deg, transparent 10%, rgba(203,164,71,0.3) 50%, transparent 90%)', y: lineY }}
/>
```

- [ ] **Step 5: Visual test**

Open http://localhost:3000 and scroll slowly. Verify:
- Rings drift upward at different speeds (outer slowest, inner fastest)
- Both dot grid panels float
- Vertical line drifts up faintly
- Floating cards still bob (those are `animate` props, unaffected)

---

### Task 2: AboutContent.tsx — Hero + ghost number + tagline line

**Files:**
- Modify: `components/sections/AboutContent.tsx`

- [ ] **Step 1: Add imports**

Replace:
```tsx
import { motion } from 'framer-motion';
```
With:
```tsx
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
```

- [ ] **Step 2: Add hooks inside `export default function AboutContent()`**

```tsx
  // Hero section parallax
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const dotY     = useTransform(heroProgress, [0, 1], ['0%', '-15%']);
  const glowTopY = useTransform(heroProgress, [0, 1], ['0%', '-20%']);
  const glowBotY = useTransform(heroProgress, [0, 1], ['0%',  '10%']);

  // Tagline section parallax (vertical accent line)
  const taglineRef = useRef<HTMLElement>(null);
  const { scrollYProgress: taglineProgress } = useScroll({
    target: taglineRef,
    offset: ['start end', 'end start'],
  });
  const accentLineY = useTransform(taglineProgress, [0, 1], ['0%', '-8%']);

  // Commitment section parallax (ghost number)
  const commitRef = useRef<HTMLElement>(null);
  const { scrollYProgress: commitProgress } = useScroll({
    target: commitRef,
    offset: ['start end', 'end start'],
  });
  const ghostNumY = useTransform(commitProgress, [0, 1], ['0%', '-25%']);
```

- [ ] **Step 3: Add refs to sections + apply parallax to hero backdrop**

Add `ref={heroRef}` to the hero `<section>`:
```tsx
<section
  ref={heroRef}
  className="pt-12 pb-section-lg relative overflow-hidden"
  style={{ background: 'linear-gradient(135deg, #faf8f3 60%, #f7efd9 100%)' }}
>
```

Change dot grid `<div>` → `<motion.div>`:
```tsx
{/* Dot grid */}
<motion.div
  className="absolute inset-0 pointer-events-none"
  style={{
    backgroundImage: 'radial-gradient(rgba(14,14,12,0.16) 1.2px, transparent 1.2px)',
    backgroundSize: '24px 24px',
    maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
    WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
    y: dotY,
  }}
  aria-hidden="true"
/>
```

Add `y` to existing glow motion.divs (merge into `style` prop):
```tsx
{/* Ambient glow — top-right (breathing) */}
<motion.div
  className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.18) 0%, transparent 70%)', y: glowTopY }}
  animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
  transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
  aria-hidden="true"
/>
{/* Ambient glow — bottom-left (breathing) */}
<motion.div
  className="absolute -bottom-32 -left-20 w-md h-112 rounded-full pointer-events-none"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.12) 0%, transparent 70%)', y: glowBotY }}
  animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
  transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
  aria-hidden="true"
/>
```

- [ ] **Step 4: Add ref to tagline section + apply line parallax**

Change tagline `<section>` opening tag:
```tsx
<section ref={taglineRef} className="py-section-md relative overflow-hidden" style={{ background: '#0e0e0c' }}>
```

Change tagline vertical line `<div>` → `<motion.div>`:
```tsx
<motion.div
  className="absolute left-0 top-1/4 bottom-1/4 w-px pointer-events-none"
  style={{ background: 'linear-gradient(to bottom, transparent, #cba447, transparent)', y: accentLineY }}
  aria-hidden="true"
/>
```

- [ ] **Step 5: Add ref to "Our Commitment" section + apply ghost number parallax**

Add `ref={commitRef}` to the "Our Commitment" `<section>`:
```tsx
<section ref={commitRef} className="py-section-md bg-paper">
```

Change ghost number `<span>` → `<motion.span>`:
```tsx
<motion.span
  className="font-display font-normal leading-none select-none block"
  style={{ fontSize: 'clamp(5rem, 8vw, 8rem)', color: 'rgba(203,164,71,0.12)', y: ghostNumY }}
>
  02
</motion.span>
```

- [ ] **Step 6: Visual test**

Open http://localhost:3000/about and scroll. Verify:
- Hero dot grid + glows float at different speeds
- "02" ghost number drifts up faster than surrounding content
- Tagline vertical line drifts very slightly

---

### Task 3: ServicesIndexContent.tsx — Hero backdrop

**Files:**
- Modify: `components/sections/ServicesIndexContent.tsx`

- [ ] **Step 1: Update imports**

Replace:
```tsx
import { motion } from 'framer-motion';
```
With:
```tsx
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
```

- [ ] **Step 2: Add hooks inside `export default function ServicesIndexContent`**

After the `const items = ...` line, add:
```tsx
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const dotY     = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%',  '10%']);
```

- [ ] **Step 3: Add ref + apply parallax to hero section**

Add `ref={heroRef}` to hero `<section>`:
```tsx
<section
  ref={heroRef}
  className="pt-12 pb-section-lg relative overflow-hidden"
  style={{ background: 'linear-gradient(135deg, #faf8f3 55%, #f7efd9 100%)' }}
>
```

Change dot grid `<div>` → `<motion.div>`:
```tsx
{/* Dot grid */}
<motion.div
  className="absolute inset-0 pointer-events-none"
  style={{
    backgroundImage: 'radial-gradient(rgba(14,14,12,0.16) 1.2px, transparent 1.2px)',
    backgroundSize: '24px 24px',
    maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
    WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
    y: dotY,
  }}
  aria-hidden="true"
/>
```

Add `y` to existing glow motion.divs:
```tsx
{/* Ambient glow — top-right (breathing) */}
<motion.div
  className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.18) 0%, transparent 70%)', y: glowTopY }}
  animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
  transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
  aria-hidden="true"
/>
{/* Ambient glow — bottom-left (breathing) */}
<motion.div
  className="absolute -bottom-32 -left-20 w-md h-112 rounded-full pointer-events-none"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.12) 0%, transparent 70%)', y: glowBotY }}
  animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
  transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
  aria-hidden="true"
/>
```

- [ ] **Step 4: Visual test**

Open http://localhost:3000/services and scroll. Verify dot grid + glows move at different depths.

---

### Task 4: NewsIndexContent.tsx — Hero backdrop

**Files:**
- Modify: `components/sections/NewsIndexContent.tsx`

- [ ] **Step 1: Update imports**

Replace:
```tsx
import { motion } from 'framer-motion';
```
With:
```tsx
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
```

- [ ] **Step 2: Add hooks inside `export default function NewsIndexContent`**

After `const [featured, ...rest] = articles;`, add:
```tsx
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const dotY     = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%',  '10%']);
```

- [ ] **Step 3: Add ref + apply parallax to hero section**

Add `ref={heroRef}` to hero `<section>`:
```tsx
<section
  ref={heroRef}
  className="pt-12 pb-section-lg relative overflow-hidden"
  style={{ background: 'linear-gradient(135deg, #faf8f3 55%, #f7efd9 100%)' }}
>
```

Change dot grid `<div>` → `<motion.div>`:
```tsx
{/* Dot grid */}
<motion.div
  className="absolute inset-0 pointer-events-none"
  style={{
    backgroundImage: 'radial-gradient(rgba(14,14,12,0.16) 1.2px, transparent 1.2px)',
    backgroundSize: '24px 24px',
    maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
    WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
    y: dotY,
  }}
  aria-hidden="true"
/>
```

Add `y` to existing glow motion.divs:
```tsx
{/* Ambient glow — top-right (breathing) */}
<motion.div
  className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.18) 0%, transparent 70%)', y: glowTopY }}
  animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
  transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
  aria-hidden="true"
/>
{/* Ambient glow — bottom-left (breathing) */}
<motion.div
  className="absolute -bottom-32 -left-20 w-md h-112 rounded-full pointer-events-none"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.12) 0%, transparent 70%)', y: glowBotY }}
  animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
  transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
  aria-hidden="true"
/>
```

- [ ] **Step 4: Visual test**

Open http://localhost:3000/news and scroll.

---

### Task 5: JobsIndexContent.tsx — Hero backdrop

**Files:**
- Modify: `components/sections/JobsIndexContent.tsx`

- [ ] **Step 1: Update imports**

Replace:
```tsx
import { motion } from 'framer-motion';
```
With:
```tsx
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
```

- [ ] **Step 2: Add hooks inside `export default function JobsIndexContent`**

After `const items = jobs.length > 0 ? jobs : FALLBACK_JOBS;`, add:
```tsx
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const dotY     = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%',  '10%']);
```

- [ ] **Step 3: Add ref + apply parallax**

Add `ref={heroRef}` to hero `<section>`:
```tsx
<section
  ref={heroRef}
  className="pt-12 pb-section-lg relative overflow-hidden"
  style={{ background: 'linear-gradient(135deg, #faf8f3 55%, #f7efd9 100%)' }}
>
```

Change dot grid `<div>` → `<motion.div>`:
```tsx
{/* Dot grid */}
<motion.div
  className="absolute inset-0 pointer-events-none"
  style={{
    backgroundImage: 'radial-gradient(rgba(14,14,12,0.16) 1.2px, transparent 1.2px)',
    backgroundSize: '24px 24px',
    maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
    WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
    y: dotY,
  }}
  aria-hidden="true"
/>
```

Add `y` to existing glow motion.divs:
```tsx
{/* Ambient glow — top-right (breathing) */}
<motion.div
  className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.18) 0%, transparent 70%)', y: glowTopY }}
  animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
  transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
  aria-hidden="true"
/>
{/* Ambient glow — bottom-left (breathing) */}
<motion.div
  className="absolute -bottom-32 -left-20 w-md h-112 rounded-full pointer-events-none"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.12) 0%, transparent 70%)', y: glowBotY }}
  animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
  transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
  aria-hidden="true"
/>
```

- [ ] **Step 4: Visual test**

Open http://localhost:3000/jobs and scroll.

---

### Task 6: ContactContent.tsx — Hero backdrop

**Files:**
- Modify: `components/sections/ContactContent.tsx`

- [ ] **Step 1: Update imports**

ContactContent.tsx already imports `useForm` from `react-hook-form`. Add `useRef` from React:
```tsx
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
```
(Replace the existing `import { motion } from 'framer-motion';` line.)

- [ ] **Step 2: Add hooks inside `export default function ContactContent()`**

After the `useForm` setup block (after `} = useForm<ContactFormData>(...)`), add:
```tsx
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const dotY     = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%',  '10%']);
```

- [ ] **Step 3: Add ref + apply parallax**

Add `ref={heroRef}` to hero `<section>`:
```tsx
<section
  ref={heroRef}
  className="pt-12 pb-section-lg relative overflow-hidden"
  style={{ background: 'linear-gradient(135deg, #faf8f3 55%, #f7efd9 100%)' }}
>
```

Change dot grid `<div>` → `<motion.div>`:
```tsx
{/* Dot grid */}
<motion.div
  className="absolute inset-0 pointer-events-none"
  style={{
    backgroundImage: 'radial-gradient(rgba(14,14,12,0.16) 1.2px, transparent 1.2px)',
    backgroundSize: '24px 24px',
    maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
    WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
    y: dotY,
  }}
  aria-hidden="true"
/>
```

Add `y` to existing glow motion.divs:
```tsx
{/* Ambient glow — top-right (breathing) */}
<motion.div
  className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.18) 0%, transparent 70%)', y: glowTopY }}
  animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
  transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
  aria-hidden="true"
/>
{/* Ambient glow — bottom-left (breathing) */}
<motion.div
  className="absolute -bottom-32 -left-20 w-md h-112 rounded-full pointer-events-none"
  style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.12) 0%, transparent 70%)', y: glowBotY }}
  animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
  transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
  aria-hidden="true"
/>
```

- [ ] **Step 4: Visual test**

Open http://localhost:3000/contact and scroll.
