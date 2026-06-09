@AGENTS.md

---

## Setup Laptop Baru (Lanjutan dari Tahap 1-3)

> Tahap 1-3 (install Node.js, Git, Docker Desktop, clone repo, pnpm install) sudah selesai.

### Tahap 4 — Buat file `.env.local`

Buat file `human-creative-solution/.env.local` (tidak ikut di repo, harus dibuat manual):

```env
NEXT_PUBLIC_DIRECTUS_URL=http://localhost:8055
DIRECTUS_ADMIN_TOKEN=<salin dari laptop lama>
REVALIDATE_SECRET=<salin dari laptop lama>
```

Untuk tahu nilai tepatnya: lihat file `.env.local` di laptop lama (folder `human-creative-solution/`).

### Tahap 5 — Jalankan Directus (CMS lokal)

```bash
# Masuk folder directus (satu level di atas human-creative-solution)
cd directus
docker compose up -d
```

Tunggu ~15 detik. Buka `http://localhost:8055/admin`  
Login: `admin@humancreativesolution.id` / `changeme-use-strong-password`

Jika database kosong (fresh Docker volume), jalankan:

```bash
cd ../human-creative-solution
pnpm setup:cms   # buat semua collections + permissions
pnpm seed:cms    # isi data awal (services, jobs, site_settings)
```

### Tahap 6 — Jalankan dev server

```bash
cd human-creative-solution
pnpm dev
```

Buka `http://localhost:3000` — semua halaman harus berjalan normal.

### Tahap 7 — Setup Claude Code (opsional)

Install Claude Code CLI, jalankan di folder `human-creative-solution/`.  
`CLAUDE.md`, `AGENTS.md`, `PRD.md`, dan `docs/superpowers/` sudah ada di repo — langsung bisa dipakai.

### Setelah semua berjalan

Minta AI untuk menjalankan perintah berikut (re-exclude AI config dari GitHub):

```bash
git rm --cached CLAUDE.md AGENTS.md PRD.md
git rm --cached -r docs/superpowers/
# buka .gitignore, uncomment kembali 5 baris AI config di bagian bawah
git commit -m "chore: re-exclude AI config files from repo"
git push
```

---

# HCS Web Redesign — Progress Log

**Project:** Human Creative Solution (PT Handal Amanah Cipta Sukses) website redesign  
**PRD:** `c:\Users\ASUS\hacs\PRD.md` — source of truth for all content & design  
**Plan:** `c:\Users\ASUS\hacs\docs\superpowers\plans\2026-05-24-hcs-project-setup.md`

---

## Aturan Kerja (WAJIB DIIKUTI)

1. **Urut per section** — kerjakan satu section PRD sekaligus, jangan loncat-loncat.
2. **Laporan sebelum lanjut** — setiap selesai satu section, buat laporan singkat: file apa saja yang dibuat/diubah, apa isinya, dan konfirmasi build OK. Tunggu user sebelum pindah ke section berikutnya.
3. **Design system harga mati** — Section 13 PRD tidak bisa dikompromikan. Cek anti-template checklist (Section 13.8) sebelum menyelesaikan tiap section.
4. **Konten verbatim** — semua copy dari PRD Section 4.x, tidak boleh dikarang sendiri.
5. **Kalau ambigu** — pilih opsi paling sesuai Section 13.7 (anti-template), lanjutkan tanpa tanya.

---

## Stack (aktual terinstall)

| Layer | Versi | Catatan |
|---|---|---|
| Next.js | 16.2.6 | PRD bilang "14+", ini kompatibel |
| Tailwind CSS | 4.3.0 | **TIDAK ada `tailwind.config.ts`** — config via `@theme inline` di `globals.css` |
| React | 19.2.4 | — |
| shadcn/ui | 4.8.0 | Sudah di-init, `components/ui/button.tsx` & `lib/utils.ts` sudah ada |
| lucide-react | 1.16.0 | **Brand social icons (LinkedIn, Instagram, Facebook) TIDAK ADA** — sudah diganti inline SVG di Footer |
| framer-motion | 12.40.0 | — |
| @directus/sdk | 21.3.0 | — |
| pnpm | 10.33.0 | Package manager |

---

## Tailwind v4 — Aturan Penting

- Konfigurasi di `app/globals.css` dalam blok `@theme inline { ... }` — BUKAN `tailwind.config.ts`
- `max-w-[1320px]` → canonical: `max-w-330`
- `h-[72px]` → canonical: `h-18`
- Token `--color-brand-gold` → utility `text-brand-gold`, `bg-brand-gold`, dll.
- Token `--shadow-card` → utility `shadow-card`
- Token `--ease-premium` → utility `ease-premium`
- Token `--spacing-section-sm/md/lg` → utility `py-section-sm`, dll.

---

## Design System (Section 13 PRD — HARGA MATI)

### Font Variables (harus match globals.css)
```
--font-fraunces    → font-display  (Fraunces — headlines, logo, display)
--font-inter-tight → font-sans     (Inter Tight — body, UI, nav)
--font-jetbrains   → font-mono     (JetBrains Mono — eyebrow labels, meta)
```

### Warna utama
- Background page: `bg-paper` (`#faf8f3`) — BUKAN pure white
- Primary text: `text-ink-900` (`#0e0e0c`) — BUKAN pure black
- Gold accent: `text-brand-gold` (`#cba447`) — spice, bukan sauce (≤5% viewport)

### Button rules
- Primary CTA: `rounded-full bg-ink-900 text-paper px-7 py-3.5`, hover → `bg-brand-gold-deep`
- JANGAN `rounded-lg` pada hero CTA
- Font: Inter Tight 500, `text-[0.9375rem]`, NO all-caps

### Section eyebrow pattern (wajib di setiap section)
```
— 01 / SERVICES
What we do
```
- `font-mono text-[0.7rem] tracking-[0.15em] uppercase`

### Anti-template checks (Section 13.8)
- Jangan gradient background (esp. purple/blue)
- Jangan `shadow-xl` Tailwind default → pakai `shadow-card`
- Jangan semua section centered 1-2-3 column → gunakan asymmetric grid
- Jangan hero layout standar (headline + sub + CTA + foto kanan)
- Lucide icon strokeWidth selalu `1.5`
- Fraunces untuk semua headline — BUKAN Inter/system font
- Gold TIDAK boleh jadi background besar

---

## Progress Implementasi

### ✅ Setup Awal (Selesai)
- [x] Next.js project di-init: `human-creative-solution/`
- [x] Semua dependensi Section 2.2 terinstall
- [x] Struktur folder Section 3 dibuat (semua stub pages)
- [x] Design tokens Section 13.10 di `app/globals.css` via `@theme inline`
- [x] Font setup (Fraunces, Inter Tight, JetBrains Mono) di `app/layout.tsx`
- [x] `lib/directus.ts` — semua helper functions
- [x] `lib/types.ts` — semua TypeScript types
- [x] `.env.local` — semua env var dari Section 10

### ✅ Section 4.1 — Global Layout (Selesai)
- [x] `components/layout/Navbar.tsx` — fixed sticky, scroll effect, gold underline hover, CTA rounded-full
- [x] `components/layout/MobileMenu.tsx` — slide-in drawer framer-motion, stagger animation
- [x] `components/layout/Footer.tsx` — dark ink-900, 4-column grid, inline SVG social icons
- [x] `app/(marketing)/layout.tsx` — marketing wrapper (Navbar + Footer)
- Build: ✅ 13 routes, 0 errors

### ✅ Section 4.2 — Home Page (Selesai)
- [x] `components/sections/Hero.tsx` — editorial full-width H1, stagger entrance animation, 7/5 asymmetric grid, geometric placeholder visual
- [x] `components/sections/ValueProposition.tsx` — 4/8 split, oversized numeral "01", whileInView
- [x] `components/sections/Features.tsx` — 3-card grid, icon containers, gold hairline reveal on hover, shadow-card
- [x] `components/sections/Benefits.tsx` — dark bg-ink-900, 7/5 split, check items dengan gold border
- [x] `components/sections/Partners.tsx` — server component, Directus data via props, empty state fallback
- [x] `components/sections/ServicesGrid.tsx` — 2×2 grid dengan hairline separator (gap-px bg-ink-100), "view all" link
- [x] `components/sections/CTASection.tsx` — bordered card, 8/4 split, CTA rounded-full
- [x] `app/(marketing)/page.tsx` — async server component, ISR revalidate=3600, try/catch untuk Directus
- Build: ✅ 13 routes, 0 errors

### ✅ Section 4.3 — About Us (Selesai)
- [x] `components/sections/AboutContent.tsx` — 'use client', 4 sections: hero, tagline pull-quote (dark), commitment list, focus grid
- [x] `app/(marketing)/about/page.tsx` — async server, ISR revalidate=3600, compose AboutContent + Partners
- Build: ✅ 13 routes, 0 errors

### ✅ Section 4.4 — Services (Selesai)
- [x] `components/sections/ServicesIndexContent.tsx` — 'use client', editorial numbered list (5/6/1 split), gold accent bar, ArrowRight hover
- [x] `components/sections/ServiceDetailContent.tsx` — 'use client', hero offset-right desc, numbered items list, sub-services 3-col hairline grid (digital-marketing), dark CTA
- [x] `app/(marketing)/services/page.tsx` — server, ISR revalidate=3600, Directus try/catch fallback
- [x] `app/(marketing)/services/[slug]/page.tsx` — server, generateStaticParams (4 slugs), generateMetadata, async params, Directus try/catch fallback
- Build: ✅ 17 routes, 4 SSG service detail pages, 0 errors

### ✅ Section 4.5 — News (Selesai)
- [x] `components/sections/NewsIndexContent.tsx` — 'use client', featured 7/5 article + 3-col hairline grid, empty state "More stories coming soon"
- [x] `components/sections/NewsDetailContent.tsx` — 'use client', back link, title+meta, cover img, article-body HTML, share (X/LinkedIn/CopyLink)
- [x] `app/globals.css` — tambah `.article-body` class untuk rich text Directus
- [x] `app/(marketing)/news/page.tsx` — server, ISR revalidate=3600, empty state fallback
- [x] `app/(marketing)/news/[slug]/page.tsx` — dynamic (ƒ), async params, generateMetadata, notFound()
- Build: ✅ 17 routes, 0 errors

### ✅ Section 4.6 — Jobs (Selesai)
- [x] `components/sections/JobsIndexContent.tsx` — 'use client', 7/5 hero (H1 verbatim + subheading), editorial list (title/dept/location/open count), fallback seed Community Manager
- [x] `components/sections/JobDetailContent.tsx` — 'use client', back link, title+meta, dark description pull-quote, requirements numbered list, apply form (name/email/phone/cover_letter + success state), contact info
- [x] `app/(marketing)/jobs/page.tsx` — server, ISR revalidate=3600, Directus try/catch
- [x] `app/(marketing)/jobs/[slug]/page.tsx` — server, generateStaticParams (community-manager), async params, generateMetadata, Directus try/catch
- Build: ✅ 18 routes, 1 SSG job detail page, 0 errors

### ✅ Section 4.7 — Contact (Selesai)
- [x] `components/sections/ContactContent.tsx` — 'use client', react-hook-form + zod, 7/5 asymmetric grid, honeypot, sonner toast, 6 fields (name/phone/email/company/subject/question)
- [x] `app/(marketing)/contact/page.tsx` — static server, metadata
- [x] `app/api/contact/route.ts` — server-side zod validation, Directus submission with fallback
- [x] `app/layout.tsx` — tambah `<Toaster richColors position="top-right" />` dari sonner

### ✅ Section 7 — Forms (Selesai)
- [x] `components/sections/ContactContent.tsx` — react-hook-form + zod (sudah ada dari 4.7)
- [x] `components/sections/JobDetailContent.tsx` — upgrade: CV file input (PDF only, max 5MB), FormData submission
- [x] `app/api/apply/route.ts` — multipart FormData handler, CV validation, Directus file upload + job_applications record
- [x] `app/not-found.tsx` — custom 404 page (Navbar + Footer + 404 large editorial headline)
- [x] `app/(marketing)/error.tsx` — error boundary 'use client', Try again + Back to Home
- [x] `app/api/revalidate/route.ts` — ISR revalidation webhook (Directus → Next.js, per collection)
- Build: ✅ 19 routes, 0 errors

### ✅ Section 8 — SEO (Selesai)
- [x] `components/JsonLd.tsx` — generic `<script type="application/ld+json">` renderer
- [x] `app/(marketing)/layout.tsx` — Organization JSON-LD (site-wide)
- [x] Semua static pages — upgrade metadata: `alternates.canonical` + `openGraph` + `twitter`
  - `app/(marketing)/page.tsx`, `about/page.tsx`, `services/page.tsx`, `news/page.tsx`, `jobs/page.tsx`, `contact/page.tsx`
- [x] `app/(marketing)/services/[slug]/page.tsx` — Service JSON-LD + BreadcrumbList + OG/Twitter
- [x] `app/(marketing)/news/[slug]/page.tsx` — Article JSON-LD + BreadcrumbList + OG type `article`
- [x] `app/(marketing)/jobs/[slug]/page.tsx` — JobPosting JSON-LD + BreadcrumbList + OG/Twitter
- [x] `app/(marketing)/contact/page.tsx` — LocalBusiness JSON-LD
- [x] `app/sitemap.ts` — dynamic async sitemap (Directus + fallback slugs)
- [x] `app/robots.ts` — sudah ada dari setup awal ✅
- Build: ✅ 18 routes, 0 errors

### ✅ Section 9.4 — Accessibility (Selesai)
- [x] `app/layout.tsx` — skip-to-content link (`<a href="#main-content">` sr-only, visible on focus)
- [x] `app/(marketing)/layout.tsx` — `id="main-content"` pada `<main>`
- [x] `app/not-found.tsx` — `id="main-content"` pada `<main>`
- Build: ✅ 19 routes, 0 errors

### ✅ Visual Redesign — Semua Pages (Selesai)
**Filosofi redesign:** Gold (#cba447) lebih prominent sebagai brand color utama, bukan sekadar hover accent. Warm gold backgrounds, stat cards kaya, section backgrounds bergantian.

**Perubahan sistematis di semua komponen:**
- Eyebrow lines: `bg-ink-200` → `bg-brand-gold`
- Eyebrow text: `text-ink-500` → `text-brand-gold-deep`
- Oversized numerals: `text-ink-100` → gold watermark `rgba(203,164,71,0.12)`
- Primary CTA hero: `bg-ink-900` → `bg-brand-gold text-ink-900` (hover → `bg-brand-gold-deep text-paper`)
- Navbar "Get in Touch": `bg-ink-900` → `bg-brand-gold text-ink-900`
- Serial numbers di list: `text-ink-300` → `text-brand-gold/40` (hover → `text-brand-gold`)

**Perubahan per komponen:**
- [x] `Hero.tsx` — Stat cards (50+ clients, 4 services, location) gantikan placeholder kosong · Gold CTA · Warm right-panel + ambient glow background · Dot grid decorative
- [x] `ValueProposition.tsx` — Gold-tint gradient bg · Gold numeral watermark · Mini stat row (50+, 4, 3+)
- [x] `Features.tsx` — Eyebrow gold · Icon bg gold-tint default · Gold hairline partial→full on hover · Number badge per card
- [x] `Benefits.tsx` — Tiap benefit punya deskripsi (tidak kosong) · Gold glow + vertical accent line · Decorative numeral watermark · CheckCircle icon
- [x] `ServicesGrid.tsx` — Gold-tint gradient bg · Rounded cards (bukan hairline gap-px grid) · Icon gold-tint default
- [x] `CTASection.tsx` — Gold gradient card `linear-gradient(135deg, #cba447 → #8a6e22)` · Dot grid overlay · Dark ink-900 CTA button di atas gold
- [x] `AboutContent.tsx` — Hero warm gradient · Dark tagline dengan gold glow + vertical line · Focus items jadi rounded cards
- [x] `ServicesIndexContent.tsx` — Hero warm gradient · Title italic gold · List numbers gold-tinted
- [x] `ServiceDetailContent.tsx` — Back link dengan hover gold · Sub-services hairline grid → rounded cards · CTA dark dengan gold glow
- [x] `NewsIndexContent.tsx` — Hero warm gradient · Featured article date gold · Rest articles rounded cards (bukan hairline grid) · Image placeholder gold-tint
- [x] `NewsDetailContent.tsx` — Hero warm gradient · Meta icons gold · Tags border gold/bg gold-tint · Share buttons hover gold
- [x] `JobsIndexContent.tsx` — Hero warm gradient · Title italic "Offers" gold · Numbers gold/40→gold hover · Job meta icons (Users/MapPin) gold · Open badge border-gold
- [x] `JobDetailContent.tsx` — Hero warm gradient · Back link hover gold · Meta icons gold · Dark pull-quote gold glow + border-l-2 gold · Requirements eyebrow gold · Input focus:border-brand-gold · Apply btn gold · Apply section warm gradient
- [x] `ContactContent.tsx` — Hero warm gradient · H1 "Touch" italic gold · Eyebrow gold · Input focus:border-brand-gold · Send btn gold · Contact icons gold · Section header gold bar
- [x] `next.config.ts` — `turbopack.root` untuk silence workspace warning
- Build: ✅ 19 routes, 0 errors

### ✅ Post-Redesign Polish (Selesai)

#### Hero spacing fix
- Semua hero content pages: `py-section-lg` → `pt-12 pb-section-lg` (top padding 192px → 48px)
- Total jarak dari viewport top ke konten: 264px → 120px (72px navbar + 48px hero pt)
- File: AboutContent, ServicesIndexContent, ServiceDetailContent, NewsIndexContent, NewsDetailContent, JobsIndexContent, JobDetailContent, ContactContent
- Homepage Hero.tsx **tidak diubah** (sudah pakai `flex items-center min-h-[92vh]`)

#### Navbar CTA button
- Diubah dari filled gold → **outline gold** (user request)
- Class: `px-5 py-2 rounded-full border border-brand-gold font-sans text-sm font-medium text-brand-gold-deep hover:bg-brand-gold hover:text-ink-900`
- Lebih kecil dan elegan dibanding versi awal `px-7 py-3.5`

#### Hero background enrichment
- Gradient lebih kuat: `#faf8f3 → #faf8f3 30% → #edddb0` (lebih warm di kanan-bawah)
- Dua ambient glow: top-right (0.18 opacity) + bottom-left (0.10 opacity)
- Tiga decorative rings: 560/400/240px outline tipis emas
- Dot grid kanan atas: 320×300px opacity 28%
- Dot grid kiri bawah: 240×220px opacity 16%
- Vertical gold line tepi kiri
- Horizontal rules atas (0.35 opacity) + bawah (0.20 opacity)

#### Icons Lucide di seluruh site
- **ValueProposition** — `Users`, `LayoutGrid`, `CalendarDays` di atas angka stat row
- **AboutContent commitments** — `Star`, `TrendingUp`, `Heart`, `Rocket` icon circle gold di setiap baris (fill gold on hover)
- **AboutContent focus cards** — `Target`, `Lightbulb`, `Award` icon container di header card (style = Features section)
- **ServicesIndexContent** — `Briefcase`, `Calculator`, `Laptop`, `Megaphone` icon circle setelah nomor di list (dipetakan dari `SERVICE_ICONS[slug]`)
- **CTASection** — `Sparkles` dekoratif di sebelah eyebrow
- **NewsIndexContent** — `BookOpen` di tombol "Read Article" featured article
- Build: ✅ 19 routes, 0 errors

### ✅ Animation Enhancements (Selesai)

#### Komponen baru
- **`components/ui/ScrollProgress.tsx`** — Gold gradient bar (2px) fixed di top of page, menggunakan `useScroll` + `useSpring` dari framer-motion. z-index 60 (di atas navbar). Ditambahkan ke `app/(marketing)/layout.tsx`.
- **`components/ui/CountUp.tsx`** — Animated counter: angka count up dari 0 ke target saat masuk viewport. Menggunakan `useInView` framer-motion + `requestAnimationFrame` + cubic ease-out. Props: `end`, `suffix`, `duration`.
- **`components/ui/FadeUp.tsx`** — Reusable scroll-reveal wrapper: `opacity 0→1`, `y 22px→0`, `filter blur(4px)→0`. Dipakai di Footer dan Partners.

#### Hero.tsx
- **H1 word-by-word reveal** — "Unlock your / *business* / potential." dipecah jadi 3 `motion.span` dengan stagger delay 0.15 → 0.28 → 0.41s dan `blur(8px)→0` per kata
- **Floating stat cards** — Tiga stat card dibungkus floating wrapper: `animate={{ y: [0, -8/6/7, 0] }}` dengan duration berbeda (5s / 4.5s / 5.5s) dan delay berbeda agar tidak bergerak sinkron
- **SVG connecting line** — Fade in `opacity 0→0.4` setelah delay 1.2s
- **CountUp** — "50+" dan "4" di stat cards pakai CountUp component
- **Lint fix** — `h-[360px]` → `h-90`, `top-[130px]` → `top-32.5`

#### ValueProposition.tsx
- Stats sekarang pakai **CountUp** (50+, 4, 3+)
- Setiap stat item punya **stagger animation** `whileInView` (delay 0.22/0.32/0.42s)

#### Footer.tsx (layout/Footer.tsx)
- Dikonversi ke `'use client'`
- 4 kolom stagger masuk: delay 0 / 0.1 / 0.2 / 0.3s dengan `blur(4px)→0` + `y 24→0`
- Tiap link di dalam kolom punya micro-stagger dari kiri (`x -8→0`)
- Contact items (Phone/Mail/MapPin) stagger individual
- Copyright bar fade-in

#### Partners.tsx
- Dikonversi ke `'use client'`
- Header fade-up dengan blur
- Setiap logo: `initial opacity 0, y 12, blur(3px)` → `whileInView opacity 0.5, y 0, blur(0)` + `whileHover opacity 1`

#### Features.tsx
- H2 "What sets us apart": tambah `filter: 'blur(5px)'` pada whileInView
- Cards: tambah `filter: 'blur(4px)'` + durasi 0.65s

#### Benefits.tsx
- H2: tambah `filter: 'blur(5px)'` pada whileInView
- List items: tambah `filter: 'blur(3px)'` + `x 16→0`

### ✅ Sub-page Hero Enhancements (Selesai)

#### Dot grid + breathing glow backdrop (About, Services, News, Jobs, Contact)
- **Dot grid** — `radial-gradient(rgba(14,14,12,0.16) 1.2px, transparent 1.2px)` spacing 24px, fade radial mask dari tengah
- **Glow top-right** — `motion.div`, `animate={{ scale:[1,1.06,1], opacity:[0.9,1,0.9] }}`, duration 8s infinite
- **Glow bottom-left** — `motion.div`, `animate={{ scale:[1,1.08,1], opacity:[0.85,1,0.85] }}`, duration 10s delay 1s infinite
- Background gradient: `linear-gradient(135deg, #faf8f3 55%, #f7efd9 100%)`

#### H1 word-by-word blur reveal — semua sub-page hero
- Setiap H1 dipecah jadi `motion.span` per kata/segmen, delay stagger 0.15 → 0.28 → 0.41s
- `initial: { opacity:0, y:18, filter:'blur(8px)' }` → `animate: { opacity:1, y:0, filter:'blur(0px)' }`
- Cocok dengan pola `Hero.tsx` home (delays 0.15/0.28/0.41)
- File: `AboutContent.tsx`, `ServicesIndexContent.tsx`, `NewsIndexContent.tsx`, `JobsIndexContent.tsx`, `ContactContent.tsx`

#### globals.css — Font smoothing
- `text-rendering: optimizeLegibility` di html
- `font-feature-settings: "kern","liga","calt","ss01"` di body
- `font-optical-sizing: auto`
- Fraunces headings: `font-variation-settings: "opsz" 144, "SOFT" 50, "WONK" 0`
- Italic Fraunces: `"SOFT" 80` (lebih lembut untuk kata italic gold)
- `text-rendering: geometricPrecision` untuk h1-h4

### ✅ Parallax Scroll (Selesai — Medium Intensity)

- Pattern: `useRef<HTMLElement>` → `useScroll({target:ref, offset:['start end','end start']})` → `useTransform` per layer
- Intensity (medium): dots -35%, glow top -45%, glow bot +30%, ghost num -25%, accent line -8%
- Home rings staggered: ring1 -15%, ring2 -30%, ring3 -45%
- File: `Hero.tsx`, `AboutContent.tsx`, `ServicesIndexContent.tsx`, `NewsIndexContent.tsx`, `JobsIndexContent.tsx`, `ContactContent.tsx`

### ✅ Layered Maximalism Aesthetic — Option C (Selesai)

#### Filosofi
Oversized typography + dark/light alternating block cards + ghost numbers + dot grid textures + ÷ ornament dividers

#### Komponen baru
- **`components/ui/TiltCard.tsx`** — 3D tilt wrapper, `useMotionValue` + `useSpring`, `transformPerspective:1200`, RAF throttle, `will-change:transform`
- **`components/ui/LetterReveal.tsx`** — per-letter blur+y reveal, `whileInView once:true`, blur `3px→0`, `aria-label` + `aria-hidden`
- **`components/ui/MotionProvider.tsx`** — `<MotionConfig reducedMotion="user">` wrapper, dipakai di `app/(marketing)/layout.tsx`

#### Perubahan per section
- **`Hero.tsx`** — Combo 1 image: right-edge architecture strip (maskImage fade, grayscale+sepia, opacity 45%) + circular hands image inside ring3Y dengan gold multiply overlay
- **`AboutContent.tsx`** — Oversized "WHAT WE / promise." + "THREE / pillars." LetterReveal, 2×2 dark/light commitment TiltCards, 3-col focus TiltCards, ÷ divider
- **`ServicesIndexContent.tsx`** — 2-col blocky service TiltCards (intensity 5), ÷ statement divider
- **`NewsIndexContent.tsx`** — Featured dark editorial block ghost "01", archive cream cards dengan ghost numbers
- **`JobsIndexContent.tsx`** — 2-col blocky job TiltCards, ghost numbers, open badge
- **`ContactContent.tsx`** — "SAY / hello." LetterReveal, form white card (left) + dark sidebar contact info (right)
- **`Features.tsx`** — "WHAT SETS / us apart." LetterReveal, 3 alternating dark/light TiltCards
- **`ServicesGrid.tsx`** — "FOUR / disciplines." LetterReveal, 2×2 alternating TiltCards
- **`ValueProposition.tsx`** — "STRATEGY, / tailor-made." LetterReveal, dark note card, 3-block stat strip

#### Card pattern (alternating dark/light)
```tsx
// isDark = i % 2 === 0
// rounded outer corners only (tl/tr/bl/br per position in grid)
// ghost number absolute -top-8 -right-2, fontSize 14rem, opacity 10-14%
// TiltCard intensity={5} wraps Link
```

### ✅ Performance Optimizations (Selesai)

- **TiltCard**: RAF throttle (`cancelAnimationFrame` + `requestAnimationFrame`), `will-change:'transform'`
- **LetterReveal**: blur `8px → 3px` (GPU load -60%, visual sama)
- **MotionProvider**: `reducedMotion="user"` di layout — skip animasi untuk device/setting accessibility
- **Breathing glows**: `will-change:'transform, opacity'` di semua 6 section files
- **Hero parallax elements**: `will-change:'transform'` di glows + rings
- **Directus data normalization**: `getJobBySlug` + `getServiceBySlug` normalize `[{item:"..."}]` → `string[]`
- **ServiceDetailContent**: `key={item}` → `key={\`item-${i}\`}` (fix duplicate key error)
- **Partners.tsx**: `key={partner.id ?? ...}` → `key={\`${partner.name}-${i}\`}` (fix TS error)
- **tsconfig.json**: `exclude: ["scripts"]` — fix `Cannot redeclare 'BASE'` TS build error
- Build: ✅ 19 routes, 0 errors

### ✅ Directus CMS Backend — Section 5 (Selesai)

#### Status Lokal
- Docker Desktop terinstall dan running ✅
- Directus 11 + PostgreSQL 16 berjalan di `http://localhost:8055` ✅
- Admin token tersimpan di `.env.local` ✅
- `NEXT_PUBLIC_DIRECTUS_URL=http://localhost:8055` di `.env.local` ✅

#### Collections (9 total, semua sudah dibuat)
- `site_settings`, `services`, `news`, `jobs`, `partners`, `contact_submissions`, `job_applications`, `pages` ✅
- Relasi: `job_applications.job_id → jobs` ✅
- Relasi: `partners.logo → directus_files` (dibuat manual via API karena tidak auto-create) ✅
- Public access: read(services/news/jobs/partners/site_settings/pages), create(contact_submissions/job_applications) — dikonfigurasi manual via admin UI ✅

#### Access Control
- **Public policy** — read collections konten + create submissions ✅
- **Editor policy** — CRUD konten, read-only submissions ✅
- **Editor role** — dikaitkan ke Editor policy, App Access enabled ✅

#### Scripts
- `pnpm setup:cms` — buat semua collections + fields + permissions (idempotent) ✅
- `pnpm seed:cms` — seed site_settings, 4 services, 1 job ✅
- tsx 4.22.3 terinstall ✅

#### Cara menjalankan Directus lokal (setelah restart PC):
```bash
cd directus
docker compose up -d    # tunggu ~15 detik
# akses http://localhost:8055/admin
# login: admin@humancreativesolution.id / changeme-use-strong-password
```

#### Directus Flows — Email Notifikasi (SKIP — dikerjakan nanti)
- Butuh SMTP config di `directus/.env`
- Flow 1: `contact_submissions` items.create → Send Email ke `support@humancreativesolution.id`
- Flow 2: `job_applications` items.create → Send Email ke `support@humancreativesolution.id`

#### Yang belum dilakukan:
- **Directus Flows email** — butuh SMTP (Gmail App Password / Resend)
- **Production deployment** (Section 12 PRD): Vercel frontend + self-hosted Directus

#### Partners.tsx — Fix yang sudah dilakukan
- Key diubah ke `\`${partner.name}-${i}\`` (TS tidak kenal `partner.id` di type `Partner`)
- Logo logic diperbaiki: tampil jika `partner.logo` ada, null jika tidak (tidak tampil nama teks)
- Logo size: `h-16` (64px)
- Opacity whileInView: `0.5` → `0.85`
- Relasi `partners.logo → directus_files` dibuat via API (field type uuid + special file tidak auto-create relasi)

---

### ✅ Sesi 2026-06-08 — Fix Partners Logo, ngrok, Footer, Hero (Selesai)

#### Partners logo — 3 akar masalah (akibat Docker volume fresh di laptop baru)
Semua sudah diperbaiki via API **dan** dimasukkan ke `setup-cms.ts` biar otomatis saat fresh install:
1. **Relasi `partners.logo → directus_files` hilang** → file picker di admin bisa pilih gambar tapi tidak ke-bind. Fix: dibuat via API + ditambah ke `setupRelations()`.
2. **`directus_files` tidak punya public read** → `/assets/{uuid}` return 403 → gambar broken di frontend. Fix: ditambah ke `PUBLIC_READ`.
3. **`next/image` tolak `localhost:8055`** → perlu restart dev server + Next.js 16 blokir IP lokal (SSRF). Fix: `dangerouslyAllowLocalIP` di `next.config.ts` (aktif HANYA kalau Directus di localhost/127.0.0.1).
- Field `name` Partners → `required: false` (opsional) di `setup-cms.ts` + admin UI.

#### `scripts/setup-cms.ts` — refactor
- Tambah helper `apiGet<T>()` (baca data, bukan cuma boolean).
- `setupRelations()` → tambah `partners.logo → directus_files` (`on_delete: SET NULL`).
- `setupPublicAccess()` ditulis ulang jadi **Directus 11 policy-based**: cari Public policy lewat `name === '$t:public_label'`, lalu POST permissions dengan `policy` (bukan `role: null` gaya Directus 10). **Idempotent** — skip permission yang sudah ada. `directus_files` masuk `PUBLIC_READ`.

#### `next.config.ts`
- `images.dangerouslyAllowLocalIP: directusIsLocal` — `directusIsLocal` = hostname `localhost`/`127.0.0.1`. Production (domain asli) otomatis mati.
- `allowedDevOrigins: ["**.ngrok-free.dev", "**.ngrok-free.app", "**.ngrok.dev", "**.ngrok.app", "**.ngrok.io"]` — wildcard, tidak perlu update tiap ganti sesi ngrok.

#### Diagnosis ngrok — konten "hilang"
- Gejala: lewat ngrok semua konten foreground lenyap (cuma background dekoratif yang muncul).
- Sebab: **hydration gagal**. Next.js 16 blokir request lintas-origin di mode dev → JS client tidak jalan → elemen framer-motion stuck di `initial opacity:0`. SSR HTML sebenarnya lengkap.
- Domain ngrok free sekarang TLD-nya **`.ngrok-free.dev`** (bukan `.app`).
- Fix: `allowedDevOrigins` (di atas). Catatan: untuk demo stabil idealnya `pnpm build` + `pnpm start`, bukan dev mode lewat tunnel.

#### `components/layout/Footer.tsx`
- Copyright `© 2023` → `© 2026`.
- Ikon **Facebook dihapus**, diganti **WhatsApp** (`https://wa.me/6287833219823` → +62 878-3321-9823). Urutan sosial: LinkedIn · Instagram · WhatsApp.

#### `components/layout/Navbar.tsx`
- Logo dibuat **responsif**: `h-11 md:h-13` (44px mobile / 52px desktop). Inline `style` yang konflik dihapus → warning aspect-ratio `/logo.png` ikut hilang.

#### `lib/directus.ts` — `normalizeArr` (fix `[object Object]`)
- Field `items` service di Directus bentuknya `{title: "..."}`, tapi normalizer lama cuma baca key `item` → `String(object)` → `[object Object]` di halaman detail service ("What we offer").
- Fix: `normalizeArr` sekarang baca key `item`/`title`/`value`/`text`/`name`, atau string pertama di object. Otomatis melindungi field Jobs (requirements/responsibilities/must_have/nice_to_have/benefits) juga.

#### `components/sections/Hero.tsx` — jarak ke navbar
- `min-h-[92vh] flex items-center py-section-lg` → `min-h-[82vh] flex items-start pt-24 pb-section-lg`.
- Konten mulai dari atas (bukan ditengahkan), ~96px dari atas = ~24px di bawah navbar (sebelumnya ada gap besar karena centering).

#### Ruflo (di luar repo)
- Ruflo V3 (meta-harness multi-agent untuk Claude Code) di-install di folder **terpisah** `c:\Users\daiya\ruflo` via `npx ruflo@latest init`. Terisolasi — `CLAUDE.md` HCS tidak tersentuh. Belum dijalankan (`daemon/memory/swarm` masih opsional).

#### Commit sesi ini
- `43b46da` fix partner logo: directus file relation + local image optimization
- `1f8ad02` footer: swap facebook for whatsapp link, bump copyright to 2026
- `2a74ee8` navbar: shrink logo on mobile
- `b5f1f0d` allow ngrok origins for dev server
- **Belum di-commit:** `lib/directus.ts` (normalizeArr) + `Hero.tsx` (spacing).
- Branch `main` ahead beberapa commit dari `origin/main` — **belum di-push**.

---

### ✅ Sesi 2026-06-10 — Redesign exploration: warm terracotta → dark luxury (In Progress)

#### Konteks
- Klien feedback: website terlalu "formal, kaku, corporate". User minta soften.
- Eksplorasi 2 arah: **warm/human (terracotta)** ditolak ("ada pink-pinknya"), pivot ke **dark luxury (hitam + sedikit gold)** — Rolex/Hennessy/luxury-hotel feel.

#### Arah 1 — Warm Terracotta (DITOLAK — kepink-pinkan)
**Hero live sekarang ([components/sections/Hero.tsx](components/sections/Hero.tsx)) masih versi ini — perlu di-revert atau ditimpa dengan HeroLuxe kalau dark luxury di-approve.**

Yang dipasang:
- Hero diganti: skyscraper photo → team collab photo Unsplash `1552664730-d307ca884978`
- Palet: gold + terracotta `#c97b5c` + peach gradient
- Organic blob SVG rotating, hand-drawn squiggle underline di "potential."
- Eyebrow italic Fraunces "hello — we're HCS, glad you're here." (BUKAN PRD verbatim)
- Sticker badges miring (25+ happy clients / made with care in Sidoarjo)
- Microcopy conversational ("Whether you're starting up, scaling up...")
- Token terracotta ditambah ke `app/globals.css`: `--color-terracotta` / `-soft` / `-deep` / `-tint`

#### Arah 2 — Dark Luxury (PREVIEW di `/preview`, BELUM live)
Filosofi: full black `#0a0908` + sparse gold accent. Whispered, exclusive, refined — bukan playful, bukan corporate.

**Design system:**
- BG: `#0a0908` flat (lebih dalam dari ink-900 `#0e0e0c`)
- Accent gold: `#cba447` sparing — thin hairlines, faint radial glows, italic gold pada 1 kata kunci per headline
- Tipografi: Fraunces `font-light` (lebih tipis = lebih luxe), body warm cream `#f0ebde`, muted `#a8a89f`
- Label monospace ALL CAPS tracking `0.4em` (engraved feel)
- Numbering: Roman numerals (I · II · III · IV · V), copyright `© MMXXVI`
- Shapes: thin gold hairlines top/bottom section + warm radial glow + gold corner brackets — TIDAK ADA blob, squiggle, sticker, tape, terracotta
- Motion: slow 0.9–1s, no springs, no bouncy. Hover = expand hairline `w-10` → `w-20`, scale icon halus 1.1
- Copy: restrained & whispered ("We do not hand off decks. *We remain.*" / "We accept a limited number of *new engagements* each year.")

**Files baru di `components/experimental/`:**
- `HeroLuxe.tsx` — portrait dengan gold corner bracket, stat row Roman numerals (25+ / IV / III), caption "Quietly, with great care."
- `NavbarLuxe.tsx` — dark navbar, labels: Practice / Disciplines / Journal / Careers / Contact
- `ValuePropositionX.tsx` — 3 principles (Discretion / Continuity / Precision)
- `FeaturesX.tsx` — 3-col hairline-divided
- `BenefitsX.tsx` — editorial list "We are not the largest firm... *however, the one that picks up the phone.*"
- `ServicesGridX.tsx` — 2×2 hairline grid, "Four disciplines, *one quiet standard*."
- `CTASectionX.tsx` — centered, "We accept a limited number of *new engagements* each year."
- `FooterX.tsx` — full dark dengan sign-off italic gold

**Route preview:**
- `app/preview/page.tsx` — di luar `(marketing)` group biar bisa pakai NavbarLuxe + FooterX tanpa konflik. Floating "Concept · Dark Luxe / ← Live" badge di pojok kanan bawah.

#### Status untuk Lanjutan di Laptop Baru

**State live (`/`):**
- Hero pakai versi terracotta (yang ditolak klien). **Perlu di-revert/ditimpa.**
- Section lain (ValueProposition, Features, Benefits, ServicesGrid, CTASection, Footer) **belum berubah** — masih versi gold+cream editorial dari sesi sebelumnya.

**State preview (`/preview`):**
- Full dark luxury homepage end-to-end (Hero + Value + Features + Benefits + Services + CTA + Footer + NavbarLuxe).

**Belum dilakukan (tunggu approval klien dulu):**
1. Replace `Hero.tsx` live dengan content `HeroLuxe.tsx`
2. Replace 6 section files asli dengan content dari `experimental/*X.tsx`
3. Replace `Navbar.tsx` + `Footer.tsx` dengan versi Luxe
4. Apply pola dark luxury ke subpages (About / Services index+detail / News / Jobs / Contact)
5. Hapus folder `components/experimental/` + `app/preview/` setelah implement
6. Hapus token terracotta di `globals.css` kalau tidak dipakai lagi
7. **Update Hero copy** — verifikasi klien soal microcopy. PRD verbatim ("Our consulting services are designed to elevate...") vs dark luxury whispered ("A private consultancy for businesses that prize precision...").

**Aturan keras yang harus dijaga:**
- Section 13 PRD design system masih harga mati untuk produksi (tidak boleh blue/purple gradient, dll). Dark luxury baru valid kalau tidak melanggar anti-template Section 13.8.
- Konten verbatim PRD masih default. Override microcopy hanya kalau klien explicit approve.

#### Commit sesi ini
- Belum ada (commit dilakukan setelah update CLAUDE.md ini).
- Files yang akan di-commit: `CLAUDE.md`, `app/globals.css`, `components/sections/Hero.tsx` (terracotta live), `lib/directus.ts` (normalizeArr fix dari sesi lalu, belum committed), `app/preview/` (new), `components/experimental/` (new).

---

## Konten Penting (verbatim dari PRD)

### Kontak
- Phone: +62 878-3321-9823
- Email: support@humancreativesolution.id
- Career email: support@humancreative.id
- Address: 61254 Valencia Garden BB 05/20, Sidoarjo

### Hero H1
> Unlock your business potential.

### 4 Services
1. Management & License Consultant (`management-license-consultant`)
2. Finance & Tax Planning Support (`finance-tax-planning`)
3. IT Services (`it-services`)
4. Digital Marketing (`digital-marketing`)

### Job listing (seed)
- Community Manager — Sidoarjo/Remote — Partner: Coway Indonesia

---

## File Structure Saat Ini
```
app/
├── (marketing)/
│   ├── layout.tsx                ← Navbar + Footer + Organization JSON-LD ✅
│   ├── error.tsx                 ← Error boundary 'use client' ✅
│   ├── page.tsx                  ← Home page ✅ (7 sections)
│   ├── about/page.tsx            ← About page ✅
│   ├── services/page.tsx         ← Services index ✅
│   ├── services/[slug]/page.tsx  ← Service detail ✅ (4 SSG + Service/Breadcrumb JSON-LD)
│   ├── news/page.tsx             ← News index ✅
│   ├── news/[slug]/page.tsx      ← News detail ✅ (dynamic + Article/Breadcrumb JSON-LD)
│   ├── jobs/page.tsx             ← Jobs index ✅
│   ├── jobs/[slug]/page.tsx      ← Job detail ✅ (SSG + JobPosting/Breadcrumb JSON-LD)
│   └── contact/page.tsx          ← Contact ✅ (static + LocalBusiness JSON-LD)
├── api/
│   ├── contact/route.ts          ← zod validation, Directus fallback ✅
│   ├── apply/route.ts            ← FormData, CV upload, Directus fallback ✅
│   └── revalidate/route.ts       ← ISR webhook dari Directus ✅
├── not-found.tsx                 ← Custom 404 (Navbar + Footer) ✅
├── layout.tsx                    ← Root layout, fonts, Toaster ✅
├── globals.css                   ← Design tokens, .article-body ✅
├── sitemap.ts                    ← Dynamic async (Directus + fallback) ✅
└── robots.ts                     ✅
components/
├── JsonLd.tsx                    ← JSON-LD script renderer ✅
├── ui/
│   ├── button.tsx                ← shadcn ✅
│   ├── ScrollProgress.tsx        ← gold scroll bar fixed top, framer-motion spring ✅
│   ├── CountUp.tsx               ← animated number counter, useInView trigger ✅
│   └── FadeUp.tsx                ← blur+y+opacity scroll reveal wrapper ✅
├── layout/
│   ├── Navbar.tsx                ✅
│   ├── Footer.tsx                ✅ (converted 'use client', stagger animations)
│   └── MobileMenu.tsx            ✅
├── sections/
│   ├── Hero.tsx                  ✅ (word-by-word h1 blur, floating cards, CountUp)
│   ├── ValueProposition.tsx      ✅ (CountUp stats, stagger per item)
│   ├── Features.tsx              ✅ (blur on h2 + cards)
│   ├── Benefits.tsx              ✅ (blur on h2 + list items)
│   ├── Partners.tsx              ✅ (converted 'use client', stagger logos)
│   ├── ServicesGrid.tsx          ✅
│   ├── CTASection.tsx            ✅
│   ├── AboutContent.tsx          ✅
│   ├── ServicesIndexContent.tsx  ✅
│   ├── ServiceDetailContent.tsx  ✅
│   ├── NewsIndexContent.tsx      ✅
│   ├── NewsDetailContent.tsx     ✅
│   ├── JobsIndexContent.tsx      ✅
│   ├── JobDetailContent.tsx      ✅ (CV upload, FormData)
│   └── ContactContent.tsx        ✅ (react-hook-form + zod + honeypot)
lib/
├── directus.ts                   ✅
├── types.ts                      ✅
└── utils.ts                      ✅ (shadcn)
scripts/
├── setup-cms.ts                  ✅ (buat 8 Directus collections + permissions)
└── seed-cms.ts                   ✅ (seed site_settings, 4 services, 1 job)
```

## File Structure CMS (di luar human-creative-solution/)
```
directus/
├── docker-compose.yml            ← PostgreSQL 16 + Directus 11 ✅
└── .env.example                  ← Template env vars ✅
```
