# Product Requirements Document (PRD)
## Website Redesign — Human Creative Solution

---

**Document Version:** 1.0
**Project Codename:** HCS Web Redesign
**Last Updated:** 24 May 2026
**Document Owner:** Internal Team
**Target Audience:** AI Coding Agent (Claude Code) + Development Team

---

## 1. Executive Summary

### 1.1 Project Overview
Redesign the existing **Human Creative Solution** (PT Handal Amanah Cipta Sukses) corporate website into a modern, performant, and maintainable web application. The new site must preserve all existing content while elevating the visual presentation, improving SEO, and introducing a headless CMS so non-technical staff can update content without developer intervention.

### 1.2 Project Goals
1. Deliver a modern, fast, and responsive corporate website.
2. Decouple content from code via a headless CMS (Directus).
3. Improve SEO, accessibility, and Core Web Vitals scores.
4. Provide a scalable foundation for future features (blog, multi-language, careers portal).
5. Maintain 100% of existing business content during migration.

### 1.3 Success Metrics
| Metric | Target |
|---|---|
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse SEO | ≥ 95 |
| Largest Contentful Paint (LCP) | < 2.5s |
| First Input Delay (FID) | < 100ms |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Mobile Responsiveness | 100% (320px → 2560px) |
| Time-to-edit content (non-dev) | < 5 minutes |

---

## 2. Tech Stack

### 2.1 Required Stack
| Layer | Technology | Purpose |
|---|---|---|
| Framework | **Next.js 14+ (App Router)** | React framework with SSR/SSG/ISR |
| Language | **TypeScript** | Type safety |
| Styling | **Tailwind CSS** | Utility-first styling |
| CMS | **Directus** | Headless CMS for all dynamic content |
| Database/Auth (optional) | **Supabase** | Form submissions & auth (if needed) |
| Deployment | Vercel (recommended) | Hosting + Edge functions |
| Package Manager | pnpm (recommended) or npm | Dependency management |

### 2.2 Recommended Libraries
- **shadcn/ui** — accessible component primitives
- **lucide-react** — icon set
- **framer-motion** — animations
- **react-hook-form** + **zod** — form handling & validation
- **next-seo** — SEO meta management
- **@directus/sdk** — Directus client
- **@supabase/supabase-js** — Supabase client (if used)
- **sonner** or **react-hot-toast** — toast notifications

### 2.3 Architecture Decision
- **Directus** handles all editable content: pages copy, services, partners, job listings, news/blog posts.
- **Supabase** is OPTIONAL and used only for:
  - Storing contact form submissions (if Directus form handling is insufficient)
  - Job application submissions (if file uploads needed)
  - If not strictly necessary, skip Supabase and use Directus collections for submissions.
- **Default recommendation:** Start with Directus-only. Add Supabase only when a clear need arises.

---

## 3. Project Structure

```
human-creative-solution/
├── app/
│   ├── (marketing)/
│   │   ├── page.tsx                 # Home
│   │   ├── about/page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx             # Services index
│   │   │   └── [slug]/page.tsx      # Service detail
│   │   ├── news/
│   │   │   ├── page.tsx             # News list
│   │   │   └── [slug]/page.tsx      # News detail
│   │   ├── jobs/
│   │   │   ├── page.tsx             # Jobs list
│   │   │   └── [slug]/page.tsx      # Job detail
│   │   └── contact/page.tsx
│   ├── api/
│   │   ├── contact/route.ts         # Contact form handler
│   │   └── apply/route.ts           # Job application handler
│   ├── layout.tsx
│   ├── globals.css
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── ui/                          # shadcn primitives
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── MobileMenu.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── ValueProposition.tsx
│   │   ├── Features.tsx
│   │   ├── Benefits.tsx
│   │   ├── Partners.tsx
│   │   ├── ServicesGrid.tsx
│   │   └── CTASection.tsx
│   └── forms/
│       ├── ContactForm.tsx
│       └── JobApplicationForm.tsx
├── lib/
│   ├── directus.ts                  # Directus client + helpers
│   ├── supabase.ts                  # (optional)
│   ├── utils.ts
│   └── types.ts                     # Shared TS types
├── public/
│   ├── images/
│   └── icons/
├── .env.local
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 4. Page Specifications

> **All textual content below is the source of truth.** AI agent must use this content verbatim during initial build. Final values are managed in Directus and fetched at build/request time.

### 4.1 Global / Layout

#### Navigation (Navbar)
- **Logo:** "Human Creative Solution" (left aligned)
- **Menu items (right aligned):**
  - Home
  - About Us
  - Services
  - News
  - Jobs
  - Contact Us
- **CTA Button:** "Get in Touch" → links to `/contact`
- **Mobile:** Hamburger menu with slide-in drawer
- **Behavior:** Sticky top, becomes opaque/shadowed on scroll

#### Footer
- **Brand block:** Logo + short tagline ("Smart HAC'S for Smarter Business")
- **Menu columns:**
  - **Company:** Home, About us, Services, Career
  - **Legal:** Privacy Policy, Help
- **Contact column:**
  - Phone: +62 878-3321-9823
  - Email: support@humancreativesolution.id
  - Address: 61254 Valencia Garden BB 05/20, Sidoarjo
- **Social icons:** (placeholders for LinkedIn, Instagram, Facebook — confirm with client)
- **Copyright bar:** `© 2023 by Human Creative Solution. All rights reserved.`

---

### 4.2 Home Page (`/`)

#### Section 1: Hero
- **Headline (H1):** `Unlock your business potential.`
- **Subheadline:** `Our consulting services are designed to elevate your business strategy and operational efficiency.`
- **Body copy:** `We help businesses grow by streamlining processes, strengthening online presence, ensuring legal and tax compliance, and providing technology and strategy-driven solutions. Our services span digital strategy, tax planning, licensing assistance, and management consulting.`
- **Primary CTA:** "Explore Our Services" → `/services`
- **Secondary CTA:** "Contact Us" → `/contact`
- **Visual:** Hero illustration / image / animation (placeholder; final asset TBD)

#### Section 2: Value Proposition
- **Eyebrow:** `WHY CHOOSE US`
- **Heading (H2):** `We design the ideal customized strategy for your needs`
- **Subheading:** `Everything you need, at your fingertips.`
- **Body:** `Optimize your processes, boost sales channels, and stay in control — anytime, anywhere. All powered by ERP and marketplace solutions tailored for your business.`

#### Section 3: Key Advantages (3-column grid)
Each card contains: icon, title, description.

| Card | Title | Description |
|---|---|---|
| 1 | **Discover New Strategies** | Optimize your digital strategy, uncover new growth opportunities, and strengthen your online presence. Our focus is on you — we listen to your needs and provide tailored solutions. |
| 2 | **Everything Made Simple & Fast** | Simplify your licensing process, avoid delays, and focus on growing your business. Expert guidance is just a call away — and it's hassle-free. |
| 3 | **Optimize Your Finances, Unlock Hidden Savings** | Unlock the full potential of your finances — fix hidden gaps, reclaim missed savings, and make every tax report work for you. Expert guidance, zero hassle — so you keep more of what you earn. |

#### Section 4: Benefits
- **Heading (H2):** `Many businesses trust our consulting services to enhance their operations and drive growth.`
- **Subheading:** `What you will gain from our services`
- **Benefit list (3 items with check icons):**
  - Exceptional service
  - Responsive support
  - Comprehensive resources

#### Section 5: Partners
- **Heading (H2):** `Partners in Growth and Innovation`
- **Subheading:** `Trusted by leading companies`
- **Content:** Horizontal logo grid (sourced from Directus `partners` collection)

#### Section 6: Services Preview
- **Heading (H2):** `Our Services`
- 4 cards previewing the 4 service categories (linking to `/services/[slug]`)

#### Section 7: Final CTA
- **Heading:** `Ready to unlock your business potential?`
- **Body:** Short copy inviting users to start a conversation.
- **CTA:** "Get in Touch" → `/contact`

---

### 4.3 About Us (`/about`)

- **Page Heading (H1):** `About Human Creative Solution`
- **Intro:** `A company dedicated to providing innovative solutions to meet your business needs. Founded as PT Handal Amanah Cipta Sukses, we specialize in services designed to streamline operations, enhance efficiency, and propel your brand to new heights.`

#### Our Commitment
- Delivering superior service
- Exceeding expectations
- Humanistic approach
- Empowering business growth

#### Our Focus
- Expert guidance
- Innovative thinking
- Dedication to client success

#### Sections to include
- Company story / mission / vision block
- Values grid
- Team section (optional, content TBD)
- Partners showcase

---

### 4.4 Services (`/services`)

#### Index Page
List all 4 service categories with brief descriptions and "Learn more" link. Pulled from Directus `services` collection.

#### Service Detail Page (`/services/[slug]`)
Each service has its own page with full description and item list.

##### 1. Management & License Consultant
- **Slug:** `management-license-consultant`
- **Description:** `From business licensing and permits to operational audits and SOP improvements — we handle the details so you can focus on growth.`
- **Service items:**
  - Company establishment (domestic & PMA)
  - Company closure (domestic & PMA)
  - Intellectual property registration
  - General business licensing
  - Sector-specific special permits
  - Creation and amendment of company documents
  - Business process optimization
  - Strategic planning and execution
  - Organizational restructuring
  - Performance monitoring and improvement

##### 2. Finance & Tax Planning Support
- **Slug:** `finance-tax-planning`
- **Description:** `Helping businesses manage finances smarter and optimize tax strategies for maximum savings and compliance.`
- **Service items:**
  - Financial report review and optimization
  - Tax compliance and reporting
  - Tax planning and efficiency strategies
  - Correction of financial and tax discrepancies
  - Identification of hidden savings opportunities
  - Advisory on accounting and tax regulations

##### 3. IT Services
- **Slug:** `it-services`
- **Description:** `Providing innovative, reliable, and scalable technology solutions to support business growth.`
- **Service items:**
  - Custom software / ERP development
  - Website and e-commerce development
  - Mobile app development
  - System integration and automation
  - Cloud-based solutions
  - IT support and maintenance

##### 4. Digital Marketing
- **Slug:** `digital-marketing`
- **Description:** `Helping businesses reach the right audience at the right time with the right message.`
- **Sub-services:**
  - **Ads Planning & Management** — Strategic planning, targeting, and optimization for Google Ads, social media ads, and other digital platforms.
  - **SEO (Search Engine Optimization)** — Improve website ranking and visibility to attract more organic traffic.
  - **Content Management** — Plan, create, and manage engaging content that builds trust and drives conversions.

---

### 4.5 News (`/news`)

- **Index page:** Card grid of news articles, paginated (9 per page).
- **Detail page (`/news/[slug]`):** Full article with title, cover image, author, published date, body content (rich text from Directus), and "share" buttons.
- **Content source:** Directus `news` collection.
- **Empty state:** If no articles exist, display "More stories coming soon" message.

---

### 4.6 Jobs (`/jobs`)

#### Index Page
- **Page Heading (H1):** `Our Job Offers`
- **Subheading:** `Join a team of passionate people whose goal is to improve everyone's life through disruptive products.`
- List all open positions from Directus `jobs` collection.

#### Initial Job Listing
- **Title:** Community Manager
- **Slug:** `community-manager`
- **Location:** Sidoarjo / Remote (TBD)
- **Department:** Partner — Coway Indonesia
- **Open positions:** 1
- **Description:**
  > As Community Manager at our partner company Coway Indonesia, you will build and grow the community, collaborate across departments, and drive engagement and growth.
- **Requirements:**
  - Creative and strategic mindset
  - Think outside the box
  - Proactive attitude
  - "Get it done" mentality
  - Strong problem-solving skills
  - Communication expertise
  - Relationship building skills
- **Apply CTA:** "Apply Now" → opens job application form

#### Job Detail Page (`/jobs/[slug]`)
- Full job description
- Apply form (name, email, phone, CV upload, cover letter)
- Contact info: support@humancreative.id | +62 878-3321-9823

---

### 4.7 Contact Us (`/contact`)

#### Layout
Two-column layout: form (left) + contact information & map (right).

#### Contact Form Fields
| Field | Type | Required | Validation |
|---|---|---|---|
| Name | text | ✅ | min 2 chars |
| Phone Number | tel | ❌ | valid phone format |
| Email | email | ✅ | valid email |
| Company | text | ❌ | — |
| Subject | text | ✅ | min 3 chars |
| Question | textarea | ✅ | min 10 chars |

- **Submit button:** "Send Message"
- **On success:** Show toast + reset form
- **On error:** Show inline error message + toast
- **Anti-spam:** honeypot field + optional reCAPTCHA v3

#### Contact Information Block
- **Company:** Human Creative Solution
- **Address:** 61254 Valencia Garden BB 05/20, Sidoarjo
- **Phone:** +62 878-3321-9823
- **Email:** support@humancreativesolution.id
- **Map:** Google Maps embed of address (lazy loaded)

---

## 5. Directus CMS Schema

### 5.1 Collections

#### `site_settings` (Singleton)
| Field | Type | Description |
|---|---|---|
| company_name | string | "Human Creative Solution" |
| legal_name | string | "PT Handal Amanah Cipta Sukses" |
| tagline | string | "Smart HAC'S for Smarter Business" |
| logo | file (image) | Brand logo |
| email | string | Primary contact email |
| phone | string | Primary contact phone |
| address | text | Full address |
| social_links | json | Array of `{platform, url}` |
| seo_default_title | string | — |
| seo_default_description | string | — |
| seo_default_og_image | file (image) | — |

#### `pages` (Collection — for static page content)
| Field | Type | Description |
|---|---|---|
| slug | string (unique) | e.g., `home`, `about` |
| title | string | — |
| sections | repeater (JSON) | Flexible content blocks |
| seo_title | string | — |
| seo_description | string | — |
| seo_og_image | file | — |

#### `services`
| Field | Type | Description |
|---|---|---|
| slug | string (unique) | URL slug |
| title | string | Service name |
| short_description | text | For cards/previews |
| description | rich text | Full description |
| icon | string | lucide-react icon name |
| cover_image | file | Hero image |
| items | json (array) | List of service items |
| sub_services | json (array) | Optional, for nested services |
| order | integer | Display order |
| status | enum | published / draft |

#### `news`
| Field | Type | Description |
|---|---|---|
| slug | string (unique) | — |
| title | string | — |
| excerpt | text | Card preview |
| cover_image | file | — |
| content | rich text (HTML) | — |
| author | string | — |
| published_at | datetime | — |
| tags | json | — |
| status | enum | published / draft |
| seo_title | string | — |
| seo_description | string | — |

#### `jobs`
| Field | Type | Description |
|---|---|---|
| slug | string (unique) | — |
| title | string | — |
| department | string | — |
| location | string | — |
| employment_type | enum | full-time / part-time / contract / internship |
| open_positions | integer | — |
| description | rich text | — |
| requirements | json (array) | — |
| benefits | json (array) | — |
| posted_at | datetime | — |
| status | enum | open / closed |

#### `partners`
| Field | Type | Description |
|---|---|---|
| name | string | — |
| logo | file (image) | — |
| website_url | string | — |
| order | integer | — |
| status | enum | active / inactive |

#### `contact_submissions` (form receiver)
| Field | Type | Description |
|---|---|---|
| name | string | — |
| email | string | — |
| phone | string (nullable) | — |
| company | string (nullable) | — |
| subject | string | — |
| message | text | — |
| submitted_at | datetime | auto |
| status | enum | new / read / responded |

#### `job_applications`
| Field | Type | Description |
|---|---|---|
| job_id | relation → jobs | — |
| name | string | — |
| email | string | — |
| phone | string | — |
| cv_file | file (PDF) | — |
| cover_letter | text | — |
| submitted_at | datetime | auto |
| status | enum | new / reviewed / contacted / rejected |

### 5.2 Access & Permissions
- **Public role:** Read access to `services`, `news`, `jobs`, `partners`, `pages`, `site_settings`. Create access to `contact_submissions`, `job_applications`.
- **Editor role:** Full CRUD on content collections; read-only on submissions.
- **Admin role:** Full access to everything.

---

## 6. API Integration

### 6.1 Directus Client (`lib/directus.ts`)
```ts
import { createDirectus, rest, readItems, readSingleton, createItem } from '@directus/sdk';

export const directus = createDirectus(process.env.NEXT_PUBLIC_DIRECTUS_URL!).with(rest());

export async function getServices() { /* ... */ }
export async function getServiceBySlug(slug: string) { /* ... */ }
export async function getNews(limit?: number) { /* ... */ }
export async function getNewsBySlug(slug: string) { /* ... */ }
export async function getJobs() { /* ... */ }
export async function getJobBySlug(slug: string) { /* ... */ }
export async function getPartners() { /* ... */ }
export async function getSiteSettings() { /* ... */ }
export async function submitContact(data: ContactPayload) { /* ... */ }
export async function submitJobApplication(data: ApplicationPayload) { /* ... */ }
```

### 6.2 Data Fetching Strategy
| Page | Strategy | Reason |
|---|---|---|
| Home | ISR (revalidate: 3600) | Mostly static, occasional updates |
| About | ISR (revalidate: 3600) | Same |
| Services index/detail | ISR (revalidate: 3600) | Updated occasionally |
| News index | ISR (revalidate: 600) | More frequent updates |
| News detail | ISR (revalidate: 3600) + on-demand revalidation webhook | Editorial updates |
| Jobs | ISR (revalidate: 600) | Listings change |
| Contact | Static | No dynamic content beyond form |

Use Next.js `revalidate` and `unstable_cache` patterns. Add a `/api/revalidate` webhook endpoint hit by Directus on publish.

---

## 7. Forms & Server Actions

### 7.1 Contact Form Flow
1. Client validates with **zod** schema via **react-hook-form**.
2. Submit → Next.js Server Action OR `/api/contact` route.
3. Server validates again (defense in depth).
4. POST to Directus `contact_submissions`.
5. Trigger Directus Flow → email notification to `support@humancreativesolution.id`.
6. Return success → client shows toast + resets form.

### 7.2 Job Application Form Flow
1. Same validation pattern.
2. CV file uploaded to Directus assets endpoint (multipart form).
3. Create `job_applications` record with file reference.
4. Trigger Directus Flow → email notification.

### 7.3 Validation Schema Example (zod)
```ts
export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  subject: z.string().min(3),
  message: z.string().min(10),
  honeypot: z.string().max(0), // anti-spam
});
```

---

## 8. SEO & Metadata Requirements

### 8.1 Per-Page Metadata
- Every page MUST export `generateMetadata` (App Router) with title, description, OG image, canonical URL.
- Fallback to `site_settings` defaults from Directus.

### 8.2 Structured Data (JSON-LD)
- **Organization** schema on every page (from `site_settings`).
- **BreadcrumbList** on detail pages.
- **Article** schema on news detail.
- **JobPosting** schema on job detail.
- **Service** schema on service detail.
- **LocalBusiness** schema on contact page.

### 8.3 Sitemap & Robots
- `app/sitemap.ts` — dynamic, includes all published content.
- `app/robots.ts` — allow all, reference sitemap.

### 8.4 Open Graph & Twitter
- All pages must have OG and Twitter card metadata.
- Default OG image fallback from Directus `site_settings`.

---

## 9. Performance & Quality Requirements

### 9.1 Images
- Use `next/image` everywhere.
- Directus assets should be requested with transform params (`?width=...&format=webp`).
- Specify `priority` for above-the-fold images.
- All images require `alt` text from Directus.

### 9.2 Fonts
- Use `next/font` with `display: 'swap'`.
- Preload critical fonts only.
- Subset to Latin (extended if needed).

### 9.3 Bundle Optimization
- Dynamic imports for heavy components (e.g., maps, animations).
- Tree-shake icon imports (`lucide-react` per-icon imports).
- Avoid client components when server components suffice.

### 9.4 Accessibility (WCAG 2.1 AA)
- All interactive elements keyboard accessible.
- Visible focus rings.
- Semantic HTML (`<nav>`, `<main>`, `<article>`, etc.).
- Form labels associated with inputs.
- Color contrast ≥ 4.5:1 for body, ≥ 3:1 for large text.
- ARIA only when semantic HTML insufficient.
- Skip-to-content link at top of every page.

### 9.5 Responsive Breakpoints (Tailwind defaults)
| Breakpoint | Width | Target |
|---|---|---|
| `sm` | 640px | Large phone |
| `md` | 768px | Tablet portrait |
| `lg` | 1024px | Tablet landscape / small laptop |
| `xl` | 1280px | Desktop |
| `2xl` | 1536px | Large desktop |

Mobile-first approach required.

---

## 10. Environment Variables

```env
# Directus
NEXT_PUBLIC_DIRECTUS_URL=https://cms.humancreativesolution.id
DIRECTUS_ADMIN_TOKEN=...                 # server-only, for protected mutations
DIRECTUS_WEBHOOK_SECRET=...              # for revalidation webhook

# Supabase (optional)
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...            # server-only

# Site
NEXT_PUBLIC_SITE_URL=https://humancreativesolution.id
NEXT_PUBLIC_SITE_NAME=Human Creative Solution

# Email notifications (if not via Directus Flows)
RESEND_API_KEY=...                       # or SMTP credentials
NOTIFICATION_EMAIL=support@humancreativesolution.id

# Analytics (optional)
NEXT_PUBLIC_GA_ID=...
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=...
```

---

## 11. Development Workflow

### 11.1 Setup Steps (for AI Agent)
1. Initialize Next.js project: `pnpm create next-app@latest --typescript --tailwind --app --src-dir=false`.
2. Install dependencies (see section 2.2).
3. Set up Directus locally via Docker:
   ```bash
   docker run -p 8055:8055 -e KEY=... -e SECRET=... directus/directus
   ```
4. Configure Directus collections per Section 5.
5. Seed initial content from this PRD (Sections 4.1–4.7).
6. Build pages following the project structure (Section 3).
7. Implement forms (Section 7).
8. Implement SEO (Section 8).
9. Run Lighthouse audit; iterate until targets met.

### 11.2 Code Conventions
- **TypeScript strict mode** enabled.
- **ESLint** + **Prettier** with Tailwind plugin.
- Components in PascalCase, utilities in camelCase.
- One component per file.
- Prefer Server Components; mark `'use client'` only when needed (state, effects, browser APIs).
- Co-locate types with the feature that owns them; shared types go in `lib/types.ts`.
- All copy that appears in the UI comes from Directus when possible; hardcoded fallback strings only as safety net.

### 11.3 Git Workflow
- Branches: `main` (production), `develop` (staging), feature branches off `develop`.
- Conventional commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `style:`.
- PRs require: passing CI (lint + typecheck + build), Lighthouse score check.

---

## 12. Deployment

### 12.1 Recommended Setup
- **Frontend:** Vercel (auto-deploy on push to `main`).
- **Directus:** Self-hosted (VPS / Coolify / Railway) OR Directus Cloud.
- **Storage:** Directus → S3-compatible bucket (Cloudflare R2 or AWS S3).
- **Domain:** `humancreativesolution.id` → Vercel; `cms.humancreativesolution.id` → Directus.

### 12.2 Pre-launch Checklist
- [ ] All content migrated to Directus
- [ ] Forms tested end-to-end (including email notifications)
- [ ] Lighthouse audit passes all targets
- [ ] All pages have unique SEO metadata
- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] robots.txt accessible
- [ ] 404 page implemented
- [ ] Error boundaries in place
- [ ] Analytics installed (if required)
- [ ] SSL valid on both apex and CMS subdomain
- [ ] Webhook from Directus → Next.js revalidation tested
- [ ] Cross-browser tested (Chrome, Safari, Firefox, Edge)
- [ ] Mobile tested on real devices (iOS Safari, Android Chrome)

---

## 13. Design System & Visual Direction

> **Aesthetic North Star:** Smooth, modern, professional, elegant. Must NOT look templated, generic, or AI-generated. Every choice should feel intentional and crafted.

### 13.1 Design Principles

1. **Editorial elegance over corporate stiffness** — Think high-end consulting firm meets premium editorial magazine (e.g., Bessemer, Stripe Press, Linear, Vercel, Mubadala, Mckinsey Quarterly), not generic SaaS template.
2. **Restraint with intention** — Generous whitespace, refined typography, subtle motion. Where the eye rests is as important as where it looks.
3. **Quiet luxury via the gold accent** — The brand gold (`#cba447`) is a *spice*, not a *sauce*. Used sparingly on critical accents: CTAs, underlines on key headlines, dividers, icon strokes, hover states. Never as large background fills.
4. **Depth through layering, not gradients** — Use subtle shadows, fine borders (1px hairlines), and overlapping elements to create depth. Avoid garish gradients.
5. **Typography does the heavy lifting** — Dramatic type contrast (large editorial display headlines paired with refined body text) carries the visual identity.
6. **Motion is felt, not seen** — Easing curves and timing should feel premium. Avoid bouncy, springy, or overly playful animations.
7. **Anti-template signals** — Asymmetric grids, oversized numerals as section markers, unexpected text alignment, hairline rules, custom cursors on key interactions, real photography over stock illustrations.

### 13.2 Color Palette

#### Primary Brand
| Token | Hex | Usage |
|---|---|---|
| `--brand-gold` | `#cba447` | Primary brand accent. CTAs, key underlines, focus rings, hover states. |
| `--brand-gold-soft` | `#e3c97a` | Hover state on gold elements, soft highlights. |
| `--brand-gold-deep` | `#a8862f` | Active/pressed state, text on light gold backgrounds. |
| `--brand-gold-tint` | `#f7efd9` | Subtle background tints (use sparingly, e.g., quote blocks, badges). |

#### Neutrals (the workhorses — 90% of the surface area)
| Token | Hex | Usage |
|---|---|---|
| `--ink-900` | `#0e0e0c` | Primary text, headlines. Warm near-black (NOT pure `#000`). |
| `--ink-700` | `#2a2a26` | Secondary text, dense paragraphs. |
| `--ink-500` | `#5c5c55` | Tertiary text, captions, meta info. |
| `--ink-300` | `#a8a89f` | Disabled state, subtle UI. |
| `--ink-200` | `#d4d3c9` | Hairline borders, dividers. |
| `--ink-100` | `#ebeae3` | Card borders on warm backgrounds. |
| `--paper` | `#faf8f3` | Primary page background. Warm off-white that pairs with gold. |
| `--paper-pure` | `#ffffff` | Card surfaces, modal backgrounds. |

#### Semantic
| Token | Hex | Usage |
|---|---|---|
| `--success` | `#3f6b4a` | Form success states. Muted forest, not bright green. |
| `--error` | `#a8392a` | Form errors. Muted oxblood. |
| `--info` | `#2f4f6b` | Info notices. Muted slate. |

#### Rules
- The dominant background is `--paper` (warm off-white), NOT pure white. This is critical — pure white with gold reads cheap. Warm off-white reads editorial.
- Pure white (`--paper-pure`) is reserved for elevated surfaces like cards on top of `--paper`.
- Use `--ink-900` for all body text, never `#000`. The slight warmth matters.
- Gold is for ACCENTS only. If more than ~5% of a viewport is gold, reduce it.

### 13.3 Typography

#### Font Pairing (must be loaded via `next/font/google` for performance)

| Role | Font | Weights | Notes |
|---|---|---|---|
| **Display / Headlines** | **Fraunces** | 300, 400, 500, 600 | Modern serif with soft optical sizing. Conveys editorial elegance. Use with `font-optical-sizing: auto` and slight negative tracking on large sizes. |
| **Body / UI** | **Inter Tight** | 400, 500, 600 | Refined neo-grotesque. Slightly more characterful than plain Inter. Used for everything that isn't a display headline. |
| **Mono / Accent** | **JetBrains Mono** | 400, 500 | For section eyebrow labels, numerals, code, and meta info. Adds editorial structure. |

> **Why NOT Inter/Roboto/Arial alone:** Those scream "default Tailwind starter." Pairing a serif display with a refined sans body is what gives the brand the elegant, anti-template feel.

#### Type Scale
Use a fluid scale via `clamp()`. All sizes in `rem`.

| Token | Size | Weight | Line Height | Tracking | Usage |
|---|---|---|---|---|---|
| `display-2xl` | `clamp(3.5rem, 7vw, 6rem)` | 400 (Fraunces) | 0.95 | -0.03em | Hero headline only |
| `display-xl` | `clamp(2.75rem, 5vw, 4.5rem)` | 400 (Fraunces) | 1.0 | -0.025em | Section openers |
| `display-lg` | `clamp(2.25rem, 4vw, 3.5rem)` | 400 (Fraunces) | 1.05 | -0.02em | Page headlines |
| `display-md` | `clamp(1.75rem, 3vw, 2.5rem)` | 500 (Fraunces) | 1.15 | -0.015em | Subsection titles |
| `display-sm` | `clamp(1.375rem, 2vw, 1.75rem)` | 500 (Fraunces) | 1.25 | -0.01em | Card titles |
| `body-xl` | `1.25rem` | 400 (Inter Tight) | 1.55 | -0.005em | Hero subheadlines, lead paragraphs |
| `body-lg` | `1.125rem` | 400 (Inter Tight) | 1.6 | 0 | Important body |
| `body-md` | `1rem` | 400 (Inter Tight) | 1.65 | 0 | Default body |
| `body-sm` | `0.875rem` | 400 (Inter Tight) | 1.55 | 0 | Captions, helper text |
| `eyebrow` | `0.75rem` | 500 (JetBrains Mono) | 1.4 | 0.15em uppercase | Section labels |
| `mono-sm` | `0.8125rem` | 400 (JetBrains Mono) | 1.5 | 0 | Numerals, meta info |

#### Typography Rules
- Display headlines use a mix of regular weight Fraunces with **occasional italic emphasis** on one or two words for editorial feel. Example: `Unlock your *business* potential.` — the word "business" italicized.
- Body line length capped at 65–75 characters (`max-w-prose` or `max-w-[68ch]`).
- Eyebrow labels (uppercase mono, gold or ink-500) introduce every major section. Format: `— 01 / SERVICES` or `WHAT WE DO`.
- Drop the period at the end of headlines when used in marketing copy (e.g., "Unlock your business potential" — but the original copy keeps the period, so respect that).

### 13.4 Spacing & Layout

#### Spacing Scale (Tailwind extended)
Use the existing Tailwind scale + add these for sections:
| Token | Value | Usage |
|---|---|---|
| `space-section-sm` | `5rem` (80px) | Section vertical padding mobile |
| `space-section-md` | `8rem` (128px) | Section vertical padding tablet |
| `space-section-lg` | `12rem` (192px) | Section vertical padding desktop |

Generous vertical rhythm is non-negotiable. Sections should breathe.

#### Grid
- Base container: `max-w-[1320px]` with `px-6 md:px-10 lg:px-16` for outer padding.
- **Asymmetric 12-column grid** is the default. Avoid centered 6-6 splits.
- Common patterns:
  - **5/7 split** — small label/eyebrow on left, content block on right.
  - **4/8 split** — section meta on left, large content on right.
  - **Off-axis 7/5** — content right of center, image/visual breaking left margin.
- Break the grid intentionally: pull-quotes, oversized numerals, or images that bleed past the container edge create memorable moments.

### 13.5 Components — Visual Treatment

#### Buttons
- **Primary:** Solid `--ink-900` background, `--paper` text. On hover: background shifts to `--brand-gold-deep`. Subtle scale (1.0 → 1.02). 200ms ease-out.
- **Secondary:** Transparent background, 1px `--ink-200` border. On hover: border → `--brand-gold`, text → `--brand-gold-deep`.
- **Ghost / Link button:** Underline with gold (1px, offset 4px). On hover, underline thickens to 2px.
- **Padding:** `px-7 py-3.5` for primary, `px-6 py-3` for secondary.
- **Radius:** `rounded-full` for primary CTAs (modern, premium feel), `rounded-md` for utility buttons. NEVER `rounded-lg` on hero CTAs — it looks templated.
- **Typography:** Inter Tight, 500 weight, 0.9375rem, no all-caps.

#### Cards
- Background: `--paper-pure` on `--paper` page background.
- Border: 1px `--ink-100` hairline.
- Radius: `rounded-2xl` (16px). Avoid `rounded-xl` defaults.
- Padding: generous, `p-8 md:p-10`.
- Shadow: extremely subtle, custom — `shadow: 0 1px 2px rgba(14,14,12,0.04), 0 8px 24px -12px rgba(14,14,12,0.08)`. NOT Tailwind's default shadows (too heavy/templated).
- Hover: lift by `translate-y-[-2px]`, deepen shadow, gold hairline appears at top edge. 300ms ease.

#### Forms
- Inputs: transparent background, bottom border only (1px `--ink-200`), no full box border. On focus, border becomes 2px `--brand-gold`. Floating labels in Inter Tight, 400 weight.
- This "magazine subscription form" style is more elegant than boxed inputs.
- Submit buttons follow Primary button spec above.

#### Section Markers (the editorial signature)
Every major section starts with a small composition:
```
— 01 / SERVICES
What we do
```
- A horizontal rule (1px, `--ink-200`, length ~32px)
- Mono numeral + slash + uppercase label (`eyebrow` token)
- Display headline beneath
This pattern repeats consistently and is a key anti-template signal.

#### Dividers
- 1px `--ink-200` hairlines, full-bleed.
- Occasionally accented with a small `--brand-gold` square (8px × 8px) overlapping the line at a meaningful break point.

#### Icons
- Library: **lucide-react** with stroke-width `1.5` (NOT the default 2 — feels lighter and more refined).
- Size defaults: 20px UI, 24px features, 32px hero accents.
- On feature cards, icons sit in a small `rounded-full` `--ink-100` background container (40px diameter), with `--brand-gold` icon stroke.

### 13.6 Motion & Interaction

#### Easing Curves
- **Default ease:** `cubic-bezier(0.22, 1, 0.36, 1)` (smooth ease-out, premium feel).
- **Entrance:** `cubic-bezier(0.16, 1, 0.3, 1)` (more decisive landing).
- **Exit:** `cubic-bezier(0.7, 0, 0.84, 0)`.
- Default durations: 200ms (micro), 400ms (transitions), 600–800ms (entrances).

#### Page Load Choreography
- Staggered reveal on first-fold elements: eyebrow (50ms) → headline (150ms) → subheadline (300ms) → CTA (450ms). Each element: opacity 0 → 1, translateY 12px → 0, 600ms ease-out.
- Use **framer-motion** for orchestration.

#### Scroll-triggered Reveals
- Use Intersection Observer (or framer-motion's `whileInView`).
- Elements fade up subtly (12px translateY, 500ms). Threshold: 15% in viewport.
- AVOID: heavy parallax, particle effects, full-page slide animations. They scream template.

#### Hover Microinteractions
- Links: underline animates in from left (200ms, gold color).
- Cards: lift + hairline reveal (see Cards spec).
- Service items in lists: subtle indent on hover (translateX 4px), gold marker fades in to the left.

#### Cursor
- Custom cursor optional, but if used: small dot follows pointer with subtle lag (Lerp factor ~0.15), expands to a hollow ring on hover over interactive elements. Implement via Motion library. Disable on touch devices.

### 13.7 Imagery & Visual Treatment

- **Photography style:** Documentary-realistic, warm-toned, slight film grain. Office and professional environments, real people interactions. AVOID glossy corporate stock photography.
- **Image treatment:** Apply a subtle warm filter (slight increase in saturation of yellow/orange channels) for visual consistency. Implement via CSS `filter: saturate(1.05) contrast(1.02)`.
- **Aspect ratios:** Lean into editorial ratios — `4:5` portrait, `3:2` landscape, `1:1` square. Avoid the generic `16:9` widescreen for every image.
- **Image borders:** None. Images sit raw against the warm background. No drop shadows on hero photography.
- **Decorative graphics:** If used, opt for **geometric line art** in gold or ink, or **subtle abstract editorial shapes**. Never use 3D blobs or generic vector illustrations.

### 13.8 Anti-Template Checklist

Before shipping ANY section, verify it doesn't trip any of these red flags:

- [ ] Headline uses default Inter/system font ❌ → Use Fraunces
- [ ] CTA is `rounded-lg` blue button ❌ → Use `rounded-full`, ink-900 background, gold accent
- [ ] Section uses gradient background (especially purple/blue) ❌ → Use `--paper` or subtle ink-100
- [ ] All sections are perfectly centered 1-2-3 column grids ❌ → Use asymmetric layouts in at least 50% of sections
- [ ] Cards have heavy `shadow-xl` Tailwind defaults ❌ → Use the custom subtle shadow recipe
- [ ] Hero is "headline + subheadline + CTA + stock photo right" ❌ → Use editorial layout with eyebrow marker, mixed type weights, asymmetric image placement
- [ ] Body text in pure black on pure white ❌ → Use `--ink-900` on `--paper`
- [ ] Gold (#cba447) covers large background areas ❌ → Gold is accent only, ≤5% of viewport area
- [ ] Icons stroke-width 2 (Lucide default) ❌ → Set to 1.5
- [ ] No eyebrow labels on sections ❌ → Every major section gets the `— 01 / LABEL` marker
- [ ] Animations are bouncy/springy ❌ → Use the specified premium ease curves

### 13.9 Reference Aesthetics (for inspiration, not imitation)

- **Stripe Press** — typography, editorial layout, restraint
- **Linear.app** — refined motion, hairline borders, premium feel
- **Vercel.com** — dark/light balance, asymmetric grids
- **Mubadala** — corporate elegance with warmth
- **Hermès / Aesop** — luxury restraint, gold accent usage, off-white backgrounds
- **The New York Times Magazine** — editorial typography pairing
- **Mschf / Off-White** — anti-template grid breaks (use sparingly)

**Do NOT reference:** generic Tailwind UI templates, ThemeForest corporate templates, default shadcn-only sites, typical SaaS landing pages (Notion clones, Vercel template clones).

### 13.10 Tailwind Config Implementation Hint

The AI agent should extend Tailwind config to expose the design tokens:

```ts
// tailwind.config.ts (snippet)
theme: {
  extend: {
    colors: {
      brand: {
        gold: '#cba447',
        'gold-soft': '#e3c97a',
        'gold-deep': '#a8862f',
        'gold-tint': '#f7efd9',
      },
      ink: {
        900: '#0e0e0c', 700: '#2a2a26', 500: '#5c5c55',
        300: '#a8a89f', 200: '#d4d3c9', 100: '#ebeae3',
      },
      paper: { DEFAULT: '#faf8f3', pure: '#ffffff' },
    },
    fontFamily: {
      display: ['var(--font-fraunces)', 'serif'],
      sans: ['var(--font-inter-tight)', 'system-ui', 'sans-serif'],
      mono: ['var(--font-jetbrains)', 'monospace'],
    },
    boxShadow: {
      'card': '0 1px 2px rgba(14,14,12,0.04), 0 8px 24px -12px rgba(14,14,12,0.08)',
      'card-hover': '0 2px 4px rgba(14,14,12,0.06), 0 16px 40px -16px rgba(14,14,12,0.12)',
    },
    transitionTimingFunction: {
      'premium': 'cubic-bezier(0.22, 1, 0.36, 1)',
      'entrance': 'cubic-bezier(0.16, 1, 0.3, 1)',
    },
  },
}
```

---

## 14. Out of Scope (Phase 1)

The following are intentionally NOT included in this redesign and may be added in future phases:

- Multi-language (ID/EN) support
- Dark mode toggle
- User accounts / authentication
- Live chat / WhatsApp Business integration
- Admin analytics dashboard
- E-commerce / payment integration
- Client portal
- Newsletter subscription
- Advanced search

These should be considered when planning v2.

---

## 15. Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Directus downtime | Site can't fetch fresh content | Use ISR + cached fallback; show last known good content |
| Form spam | Inbox flooded | Honeypot + rate limiting + optional reCAPTCHA |
| CV upload abuse | Storage costs | File type whitelist + size limit (max 5MB, PDF only) |
| SEO regression during migration | Traffic loss | Set up 301 redirects from old URLs; submit new sitemap to Google Search Console |
| Slow Directus queries | Poor performance | Use field selection (`?fields=...`); cache aggressively |

---

## 16. Open Questions / TBD

1. Brand assets: high-resolution logo files (SVG preferred), brand guidelines document, professional photography.
2. List of partner logos and permission to display them.
3. Privacy Policy and Help/Terms content — needs to be drafted.
4. Social media URLs to display in footer.
5. Hosting decision: Directus self-hosted vs Directus Cloud.
6. Email service: Directus Flows + SMTP vs Resend vs other.
7. Need for reCAPTCHA — depends on initial spam volume.
8. Analytics platform of choice (GA4, Plausible, Umami, etc.).
9. News section: launch with seed articles or empty state?
10. Confirm font licensing (Fraunces, Inter Tight, JetBrains Mono are all open-source — no licensing issues, but worth confirming as project record).

---

## 17. Reference: Original Content Source

All textual content in this PRD is sourced from the existing Human Creative Solution website content document. The AI agent should treat Sections 4.1–4.7 as the **canonical source** for initial Directus seed data.

### Quick Contact Reference
- **Company:** Human Creative Solution (PT Handal Amanah Cipta Sukses)
- **Tagline:** Smart HAC'S for Smarter Business
- **Phone:** +62 878-3321-9823
- **Email:** support@humancreativesolution.id
- **Career Email:** support@humancreative.id
- **Address:** 61254 Valencia Garden BB 05/20, Sidoarjo

---

**End of PRD**