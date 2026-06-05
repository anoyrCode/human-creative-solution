#!/usr/bin/env tsx
/**
 * Seeds initial content into Directus from PRD verbatim.
 *
 * Usage (run from human-creative-solution/):
 *   DIRECTUS_URL=http://localhost:8055 \
 *   DIRECTUS_ADMIN_EMAIL=admin@humancreativesolution.id \
 *   DIRECTUS_ADMIN_PASSWORD=yourpassword \
 *   pnpm seed:cms
 *
 * Safe to re-run: duplicate slugs will log a 400/409 warning but won't crash.
 */

const BASE  = process.env.DIRECTUS_URL            ?? 'http://localhost:8055';
const EMAIL = process.env.DIRECTUS_ADMIN_EMAIL    ?? 'admin@humancreativesolution.id';
const PASS  = process.env.DIRECTUS_ADMIN_PASSWORD ?? '';

// ── primitives ─────────────────────────────────────────────────────────────

async function login(): Promise<string> {
  const r = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASS }),
  });
  if (!r.ok) throw new Error(`Login failed (${r.status}): ${await r.text()}`);
  return ((await r.json()) as { data: { access_token: string } }).data.access_token;
}

async function post(token: string, collection: string, data: Record<string, unknown>): Promise<void> {
  const r = await fetch(`${BASE}/items/${collection}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!r.ok) console.warn(`  ⚠  ${collection}: ${(await r.text()).slice(0, 120)}`);
}

async function patchSingleton(token: string, collection: string, data: Record<string, unknown>): Promise<void> {
  const r = await fetch(`${BASE}/items/${collection}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (r.status === 404) {
    // Singleton not yet initialised — create it
    const r2 = await fetch(`${BASE}/items/${collection}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!r2.ok) console.warn(`  ⚠  ${collection}: ${(await r2.text()).slice(0, 120)}`);
  } else if (!r.ok) {
    console.warn(`  ⚠  ${collection}: ${(await r.text()).slice(0, 120)}`);
  }
}

// ── site_settings ─────────────────────────────────────────────────────────

async function seedSiteSettings(token: string): Promise<void> {
  await patchSingleton(token, 'site_settings', {
    company_name: 'Human Creative Solution',
    legal_name: 'PT Handal Amanah Cipta Sukses',
    tagline: "Smart HAC'S for Smarter Business",
    email: 'support@humancreativesolution.id',
    phone: '+62 878-3321-9823',
    address: '61254 Valencia Garden BB 05/20, Sidoarjo',
    social_links: [],
    seo_default_title: 'Human Creative Solution — Smart Business Consulting',
    seo_default_description:
      'PT Handal Amanah Cipta Sukses — management, finance, IT, and digital marketing consulting services for businesses in Indonesia.',
  });
  console.log('  ✓ site_settings');
}

// ── services ──────────────────────────────────────────────────────────────

async function seedServices(token: string): Promise<void> {
  const services: Record<string, unknown>[] = [
    {
      slug: 'management-license-consultant',
      title: 'Management & License Consultant',
      short_description:
        'From business licensing and permits to operational audits and SOP improvements — we handle the details so you can focus on growth.',
      icon: 'Briefcase',
      order: 1,
      status: 'published',
      items: [
        { title: 'Company establishment (domestic & PMA)' },
        { title: 'Company closure (domestic & PMA)' },
        { title: 'Intellectual property registration' },
        { title: 'General business licensing' },
        { title: 'Sector-specific special permits' },
        { title: 'Creation and amendment of company documents' },
        { title: 'Business process optimization' },
        { title: 'Strategic planning and execution' },
        { title: 'Organizational restructuring' },
        { title: 'Performance monitoring and improvement' },
      ],
      sub_services: [],
    },
    {
      slug: 'finance-tax-planning',
      title: 'Finance & Tax Planning Support',
      short_description:
        'Helping businesses manage finances smarter and optimize tax strategies for maximum savings and compliance.',
      icon: 'Calculator',
      order: 2,
      status: 'published',
      items: [
        { title: 'Financial report review and optimization' },
        { title: 'Tax compliance and reporting' },
        { title: 'Tax planning and efficiency strategies' },
        { title: 'Correction of financial and tax discrepancies' },
        { title: 'Identification of hidden savings opportunities' },
        { title: 'Advisory on accounting and tax regulations' },
      ],
      sub_services: [],
    },
    {
      slug: 'it-services',
      title: 'IT Services',
      short_description:
        'Providing innovative, reliable, and scalable technology solutions to support business growth.',
      icon: 'Laptop',
      order: 3,
      status: 'published',
      items: [
        { title: 'Custom software / ERP development' },
        { title: 'Website and e-commerce development' },
        { title: 'Mobile app development' },
        { title: 'System integration and automation' },
        { title: 'Cloud-based solutions' },
        { title: 'IT support and maintenance' },
      ],
      sub_services: [],
    },
    {
      slug: 'digital-marketing',
      title: 'Digital Marketing',
      short_description:
        'Helping businesses reach the right audience at the right time with the right message.',
      icon: 'Megaphone',
      order: 4,
      status: 'published',
      items: [],
      sub_services: [
        {
          title: 'Ads Planning & Management',
          description:
            'Strategic planning, targeting, and optimization for Google Ads, social media ads, and other digital platforms.',
        },
        {
          title: 'SEO (Search Engine Optimization)',
          description:
            'Improve website ranking and visibility to attract more organic traffic.',
        },
        {
          title: 'Content Management',
          description:
            'Plan, create, and manage engaging content that builds trust and drives conversions.',
        },
      ],
    },
  ];

  for (const s of services) {
    await post(token, 'services', s);
    console.log(`  ✓ Service: ${s.title}`);
  }
}

// ── jobs ──────────────────────────────────────────────────────────────────

async function seedJobs(token: string): Promise<void> {
  await post(token, 'jobs', {
    slug: 'community-manager',
    title: 'Community Manager',
    department: 'Partner — Coway Indonesia',
    location: 'Sidoarjo / Remote',
    employment_type: 'full-time',
    open_positions: 1,
    description:
      '<p>As Community Manager at our partner company Coway Indonesia, you will build and grow the community, collaborate across departments, and drive engagement and growth.</p>',
    requirements: [
      { item: 'Creative and strategic mindset' },
      { item: 'Think outside the box' },
      { item: 'Proactive attitude' },
      { item: '"Get it done" mentality' },
      { item: 'Strong problem-solving skills' },
      { item: 'Communication expertise' },
      { item: 'Relationship building skills' },
    ],
    responsibilities: [
      { item: 'Community Activation & Engagement' },
      { item: 'Monitoring & Reporting Sales' },
      { item: 'Offline Engagement' },
      { item: 'Negotiate and contract' },
      { item: 'Program Development' },
    ],
    must_have: [
      { item: 'Minimum 2 years of experience managing communities (preferably in the sales, education, MLM or volunteer organization industries)' },
      { item: 'Accustomed to leading offline & online community activities' },
      { item: 'Having experience in creating retention/member activation programs' },
      { item: 'Communicative, persuasive, and empathetic' },
      { item: 'Energetic & high initiative' },
      { item: 'Resilient in facing pressure & weekly targets' },
    ],
    nice_to_have: [
      { item: 'Able to use Google Workspace (Docs, Sheets, Form)' },
      { item: 'Able to use WhatsApp Business, Zoom, Canva' },
      { item: 'Able to create light content (captions, posters, simple short videos)' },
      { item: 'Strong analytical skills' },
    ],
    benefits: [],
    posted_at: new Date().toISOString(),
    status: 'open',
  });
  console.log('  ✓ Job: Community Manager');
}

// ── main ───────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  console.log(`\nDirectus CMS Seed`);
  console.log(`URL: ${BASE}\n`);

  const token = await login();
  console.log('✓ Authenticated\n');

  console.log('Seeding content...');
  await seedSiteSettings(token);
  await seedServices(token);
  await seedJobs(token);

  console.log(`\n✅ Seed complete.`);
  console.log(`   Admin UI → ${BASE}/admin`);
  console.log(`   Next: set DIRECTUS_ADMIN_TOKEN in human-creative-solution/.env.local\n`);
}

main().catch((err: Error) => {
  console.error('\n❌ Seed failed:', err.message);
  process.exit(1);
});
