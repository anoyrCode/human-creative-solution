#!/usr/bin/env tsx
/**
 * Creates all Directus collections, fields, relations, and public access.
 *
 * Usage (run from human-creative-solution/):
 *   DIRECTUS_URL=http://localhost:8055 \
 *   DIRECTUS_ADMIN_EMAIL=admin@humancreativesolution.id \
 *   DIRECTUS_ADMIN_PASSWORD=yourpassword \
 *   pnpm setup:cms
 *
 * Idempotent: HTTP 409 (already exists) is treated as success.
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

async function api(token: string, method: string, path: string, body?: unknown): Promise<boolean> {
  const r = await fetch(`${BASE}${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  if (r.status === 409) return true;  // already exists
  if (!r.ok) {
    console.warn(`    ⚠  ${method} ${path} → ${r.status}: ${(await r.text()).slice(0, 160)}`);
    return false;
  }
  return true;
}

async function apiGet<T>(token: string, path: string): Promise<T | null> {
  const r = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!r.ok) return null;
  return ((await r.json()) as { data: T }).data;
}

// ── types ──────────────────────────────────────────────────────────────────

type Field = {
  field: string;
  type: string;
  schema?: Record<string, unknown>;
  meta?: Record<string, unknown>;
};

type CollDef = {
  collection: string;
  singleton?: boolean;
  icon?: string;
  note?: string;
  fields: Field[];
};

// ── collection builder ─────────────────────────────────────────────────────

async function createCollection(token: string, def: CollDef): Promise<void> {
  process.stdout.write(`  ${def.collection} ...`);

  await api(token, 'POST', '/collections', {
    collection: def.collection,
    schema: {},
    meta: {
      singleton: def.singleton ?? false,
      icon: def.icon ?? 'box',
      ...(def.note ? { note: def.note } : {}),
    },
  });

  for (const f of def.fields) {
    await api(token, 'POST', `/fields/${def.collection}`, f);
  }

  console.log(' ✓');
}

// ── schema ─────────────────────────────────────────────────────────────────

const SCHEMA: CollDef[] = [
  // ── site_settings (singleton) ─────────────────────────────────────────
  {
    collection: 'site_settings',
    singleton: true,
    icon: 'settings',
    note: 'Global site configuration (company info, SEO defaults).',
    fields: [
      { field: 'company_name',            type: 'string',    meta: { interface: 'input' } },
      { field: 'legal_name',              type: 'string',    meta: { interface: 'input' } },
      { field: 'tagline',                 type: 'string',    meta: { interface: 'input' } },
      { field: 'logo',                    type: 'uuid',      meta: { interface: 'file-image', special: ['file'] } },
      { field: 'email',                   type: 'string',    meta: { interface: 'input' } },
      { field: 'phone',                   type: 'string',    meta: { interface: 'input' } },
      { field: 'address',                 type: 'text',      meta: { interface: 'input-multiline' } },
      { field: 'social_links',            type: 'json',      meta: { interface: 'list', special: ['cast-json'] } },
      { field: 'seo_default_title',       type: 'string',    meta: { interface: 'input' } },
      { field: 'seo_default_description', type: 'text',      meta: { interface: 'input-multiline' } },
      { field: 'seo_default_og_image',    type: 'uuid',      meta: { interface: 'file-image', special: ['file'] } },
    ],
  },

  // ── services ──────────────────────────────────────────────────────────
  {
    collection: 'services',
    icon: 'dns',
    fields: [
      { field: 'slug',              type: 'string',    schema: { is_unique: true, is_nullable: false }, meta: { interface: 'input', required: true } },
      { field: 'title',             type: 'string',    meta: { interface: 'input', required: true } },
      { field: 'short_description', type: 'text',      meta: { interface: 'input-multiline' } },
      { field: 'description',       type: 'text',      meta: { interface: 'input-rich-text-html' } },
      { field: 'icon',              type: 'string',    meta: { interface: 'input', note: 'lucide-react icon name, e.g. Briefcase' } },
      { field: 'cover_image',       type: 'uuid',      meta: { interface: 'file-image', special: ['file'] } },
      {
        field: 'items',
        type: 'json',
        meta: {
          interface: 'list',
          special: ['cast-json'],
          options: { fields: [{ field: 'title', name: 'Item', type: 'string', meta: { interface: 'input' } }] },
        },
      },
      {
        field: 'sub_services',
        type: 'json',
        meta: {
          interface: 'list',
          special: ['cast-json'],
          options: {
            fields: [
              { field: 'title',       name: 'Title',       type: 'string', meta: { interface: 'input' } },
              { field: 'description', name: 'Description', type: 'string', meta: { interface: 'input-multiline' } },
            ],
          },
        },
      },
      { field: 'order',  type: 'integer', schema: { default_value: 0 },        meta: { interface: 'input' } },
      { field: 'status', type: 'string',  schema: { default_value: 'draft' },   meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Published', value: 'published' }, { text: 'Draft', value: 'draft' }] } } },
    ],
  },

  // ── news ──────────────────────────────────────────────────────────────
  {
    collection: 'news',
    icon: 'article',
    fields: [
      { field: 'slug',            type: 'string',    schema: { is_unique: true, is_nullable: false }, meta: { interface: 'input', required: true } },
      { field: 'title',           type: 'string',    meta: { interface: 'input', required: true } },
      { field: 'excerpt',         type: 'text',      meta: { interface: 'input-multiline' } },
      { field: 'cover_image',     type: 'uuid',      meta: { interface: 'file-image', special: ['file'] } },
      { field: 'content',         type: 'text',      meta: { interface: 'input-rich-text-html' } },
      { field: 'author',          type: 'string',    meta: { interface: 'input' } },
      { field: 'published_at',    type: 'timestamp', meta: { interface: 'datetime' } },
      { field: 'tags',            type: 'json',      meta: { interface: 'tags', special: ['cast-json'] } },
      { field: 'status',          type: 'string',    schema: { default_value: 'draft' },  meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Published', value: 'published' }, { text: 'Draft', value: 'draft' }] } } },
      { field: 'seo_title',       type: 'string',    meta: { interface: 'input' } },
      { field: 'seo_description', type: 'text',      meta: { interface: 'input-multiline' } },
    ],
  },

  // ── jobs ──────────────────────────────────────────────────────────────
  {
    collection: 'jobs',
    icon: 'work',
    fields: [
      { field: 'slug',            type: 'string',    schema: { is_unique: true, is_nullable: false }, meta: { interface: 'input', required: true } },
      { field: 'title',           type: 'string',    meta: { interface: 'input', required: true } },
      { field: 'department',      type: 'string',    meta: { interface: 'input' } },
      { field: 'location',        type: 'string',    meta: { interface: 'input' } },
      {
        field: 'employment_type',
        type: 'string',
        meta: {
          interface: 'select-dropdown',
          options: { choices: [{ text: 'Full-time', value: 'full-time' }, { text: 'Part-time', value: 'part-time' }, { text: 'Contract', value: 'contract' }, { text: 'Internship', value: 'internship' }] },
        },
      },
      { field: 'open_positions', type: 'integer',   schema: { default_value: 1 },        meta: { interface: 'input' } },
      { field: 'description',    type: 'text',      meta: { interface: 'input-rich-text-html' } },
      {
        field: 'requirements',
        type: 'json',
        meta: {
          interface: 'list',
          special: ['cast-json'],
          options: { fields: [{ field: 'item', name: 'Requirement', type: 'string', meta: { interface: 'input' } }] },
        },
      },
      {
        field: 'benefits',
        type: 'json',
        meta: {
          interface: 'list',
          special: ['cast-json'],
          options: { fields: [{ field: 'item', name: 'Benefit', type: 'string', meta: { interface: 'input' } }] },
        },
      },
      { field: 'posted_at', type: 'timestamp', meta: { interface: 'datetime' } },
      { field: 'status',    type: 'string',    schema: { default_value: 'open' },  meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Open', value: 'open' }, { text: 'Closed', value: 'closed' }] } } },
    ],
  },

  // ── pages ─────────────────────────────────────────────────────────────
  {
    collection: 'pages',
    icon: 'article',
    note: 'Static page content blocks managed by editors.',
    fields: [
      { field: 'slug',            type: 'string', schema: { is_unique: true, is_nullable: false }, meta: { interface: 'input', required: true, note: 'e.g. home, about' } },
      { field: 'title',           type: 'string', meta: { interface: 'input', required: true } },
      { field: 'sections',        type: 'json',   meta: { interface: 'list', special: ['cast-json'], note: 'Flexible content blocks' } },
      { field: 'seo_title',       type: 'string', meta: { interface: 'input' } },
      { field: 'seo_description', type: 'text',   meta: { interface: 'input-multiline' } },
      { field: 'seo_og_image',    type: 'uuid',   meta: { interface: 'file-image', special: ['file'] } },
    ],
  },

  // ── partners ──────────────────────────────────────────────────────────
  {
    collection: 'partners',
    icon: 'handshake',
    fields: [
      { field: 'name',        type: 'string',  meta: { interface: 'input', required: false } },
      { field: 'logo',        type: 'uuid',    meta: { interface: 'file-image', special: ['file'] } },
      { field: 'logo_bg',     type: 'string',  schema: { default_value: 'light' }, meta: { interface: 'select-dropdown', note: 'Pilih Dark kalau logo punya background putih/transparan agar tetap terlihat', options: { choices: [{ text: 'Light (card putih)', value: 'light' }, { text: 'Dark (card gelap)', value: 'dark' }] } } },
      { field: 'website_url', type: 'string',  meta: { interface: 'input' } },
      { field: 'order',       type: 'integer', schema: { default_value: 0 },       meta: { interface: 'input' } },
      { field: 'status',      type: 'string',  schema: { default_value: 'active' }, meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Active', value: 'active' }, { text: 'Inactive', value: 'inactive' }] } } },
    ],
  },

  // ── contact_submissions ───────────────────────────────────────────────
  {
    collection: 'contact_submissions',
    icon: 'mail',
    note: 'Read-only inbox — do not edit raw values; only update status.',
    fields: [
      { field: 'name',         type: 'string',    meta: { interface: 'input', readonly: true } },
      { field: 'email',        type: 'string',    meta: { interface: 'input', readonly: true } },
      { field: 'phone',        type: 'string',    meta: { interface: 'input', readonly: true } },
      { field: 'company',      type: 'string',    meta: { interface: 'input', readonly: true } },
      { field: 'subject',      type: 'string',    meta: { interface: 'input', readonly: true } },
      { field: 'message',      type: 'text',      meta: { interface: 'input-multiline', readonly: true } },
      { field: 'submitted_at', type: 'timestamp', schema: { default_value: 'now()' }, meta: { interface: 'datetime', readonly: true } },
      { field: 'status',       type: 'string',    schema: { default_value: 'new' }, meta: { interface: 'select-dropdown', options: { choices: [{ text: 'New', value: 'new' }, { text: 'Read', value: 'read' }, { text: 'Responded', value: 'responded' }] } } },
    ],
  },

  // ── job_applications ──────────────────────────────────────────────────
  {
    collection: 'job_applications',
    icon: 'person',
    note: 'Read-only inbox — only update status field.',
    fields: [
      { field: 'job_id',       type: 'integer',   meta: { interface: 'select-dropdown-m2o', hidden: false } },
      { field: 'name',         type: 'string',    meta: { interface: 'input', readonly: true } },
      { field: 'email',        type: 'string',    meta: { interface: 'input', readonly: true } },
      { field: 'phone',        type: 'string',    meta: { interface: 'input', readonly: true } },
      { field: 'cv_file',      type: 'uuid',      meta: { interface: 'file', special: ['file'], readonly: true } },
      { field: 'cover_letter', type: 'text',      meta: { interface: 'input-multiline', readonly: true } },
      { field: 'submitted_at', type: 'timestamp', schema: { default_value: 'now()' }, meta: { interface: 'datetime', readonly: true } },
      { field: 'status',       type: 'string',    schema: { default_value: 'new' }, meta: { interface: 'select-dropdown', options: { choices: [{ text: 'New', value: 'new' }, { text: 'Reviewed', value: 'reviewed' }, { text: 'Contacted', value: 'contacted' }, { text: 'Rejected', value: 'rejected' }] } } },
    ],
  },
];

// ── relations ──────────────────────────────────────────────────────────────

async function setupRelations(token: string): Promise<void> {
  console.log('\nRelations:');
  // job_applications.job_id → jobs
  await api(token, 'POST', '/relations', {
    collection: 'job_applications',
    field: 'job_id',
    related_collection: 'jobs',
    meta: { junction_field: null },
  });
  console.log('  job_applications.job_id → jobs ✓');

  // File/image fields → directus_files
  // A uuid field with special:['file'] does NOT auto-create the FK relation,
  // so the admin file picker selects an image but never binds it. Create it explicitly.
  const fileFields: Array<{ collection: string; field: string }> = [
    { collection: 'partners', field: 'logo' },
    { collection: 'site_settings', field: 'logo' },
    { collection: 'site_settings', field: 'seo_default_og_image' },
    { collection: 'services', field: 'cover_image' },
    { collection: 'news', field: 'cover_image' },
    { collection: 'pages', field: 'seo_og_image' },
    { collection: 'job_applications', field: 'cv_file' },
  ];
  for (const { collection, field } of fileFields) {
    await api(token, 'POST', '/relations', {
      collection,
      field,
      related_collection: 'directus_files',
      schema: { on_delete: 'SET NULL' },
      meta: { sort_field: null },
    });
    console.log(`  ${collection}.${field} → directus_files ✓`);
  }
}

// ── public access ──────────────────────────────────────────────────────────
// Directus 11 uses Policies (not roles) for access control. Public permissions
// must be attached to the built-in Public policy ($t:public_label), otherwise
// the frontend gets 403 on collections AND on /assets (image URLs).
// directus_files read is required so partner logos / news covers render.

const PUBLIC_READ   = ['services', 'news', 'jobs', 'partners', 'site_settings', 'pages', 'directus_files'] as const;
const PUBLIC_CREATE = ['contact_submissions', 'job_applications'] as const;

async function getPublicPolicyId(token: string): Promise<string | null> {
  const policies = await apiGet<{ id: string; name: string }[]>(
    token,
    '/policies?fields=id,name&limit=-1',
  );
  return policies?.find((p) => p.name === '$t:public_label')?.id ?? null;
}

async function setupPublicAccess(token: string): Promise<void> {
  console.log('\nPublic access:');

  const policy = await getPublicPolicyId(token);
  if (!policy) {
    console.warn('  ⚠  Public policy not found — configure via Settings → Access Control → Public.');
    return;
  }

  // Skip permissions that already exist (Directus does not dedupe permission rows).
  const existing = (await apiGet<{ collection: string; action: string }[]>(
    token,
    `/permissions?fields=collection,action&filter[policy][_eq]=${policy}&limit=-1`,
  )) ?? [];
  const has = (coll: string, action: string) =>
    existing.some((p) => p.collection === coll && p.action === action);

  for (const coll of PUBLIC_READ) {
    if (has(coll, 'read')) { console.log(`  read  ${coll} (exists)`); continue; }
    const ok = await api(token, 'POST', '/permissions', { policy, collection: coll, action: 'read', fields: ['*'], permissions: {}, validation: {} });
    console.log(`  read  ${coll} ${ok ? '✓' : '(see admin UI)'}`);
  }
  for (const coll of PUBLIC_CREATE) {
    if (has(coll, 'create')) { console.log(`  create ${coll} (exists)`); continue; }
    const ok = await api(token, 'POST', '/permissions', { policy, collection: coll, action: 'create', fields: ['*'], permissions: {}, validation: {} });
    console.log(`  create ${coll} ${ok ? '✓' : '(see admin UI)'}`);
  }
}

// ── main ───────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  console.log(`\nDirectus CMS Setup`);
  console.log(`URL: ${BASE}\n`);

  const token = await login();
  console.log('✓ Authenticated\n');

  console.log('Collections:');
  for (const def of SCHEMA) {
    await createCollection(token, def);
  }

  await setupRelations(token);
  await setupPublicAccess(token);

  console.log(`\n✅ Schema setup complete.`);
  console.log(`   Admin UI → ${BASE}/admin`);
  console.log(`   Next: run  pnpm seed:cms  to insert initial content.\n`);
}

main().catch((err: Error) => {
  console.error('\n❌ Setup failed:', err.message);
  process.exit(1);
});
