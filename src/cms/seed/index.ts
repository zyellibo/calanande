import { timingSafeEqual } from 'node:crypto';
import type { Endpoint, Payload, PayloadRequest } from 'payload';

import { FALLBACK_PRODUCTS } from '../../config/calanande';
import { resolveActorFromRequest } from '../../lib/authz/actor';
import { ensureDefaultRoles } from '../../lib/authz/invariants';
import { canAccess } from '../../lib/authz/resolve';
import type { UserStatus } from '../../lib/authz/types';

export interface SeedOptions {
  /** Seed dev/testing accounts for every RBAC role (`admin`, `editor`, `viewer`, `suspended`). */
  includeTestUsers?: boolean;
}

export interface SeedAccountSpec {
  name: string;
  email: string;
  password: string;
  roleSlug: 'super-admin' | 'admin' | 'editor' | 'viewer';
  status: UserStatus;
}

export interface SeedResult {
  rolesEnsured: number;
  createdUsers: string[];
  existingUsers: string[];
  productsSeeded: number;
  homePageId: number;
  createdHomePage: boolean;
}

function shouldSeedTestUsers(options?: SeedOptions): boolean {
  if (typeof options?.includeTestUsers === 'boolean') return options.includeTestUsers;
  if (process.env['SEED_TEST_USERS'] === 'true') return true;
  if (process.env['SEED_TEST_USERS'] === 'false') return false;
  return process.env['NODE_ENV'] !== 'production';
}

function resolveSeedAccounts(includeTestUsers: boolean): SeedAccountSpec[] {
  const adminEmail = process.env['SEED_ADMIN_EMAIL']?.trim() || 'admin@calanande.id';
  const adminPassword = process.env['SEED_ADMIN_PASSWORD'] || (includeTestUsers ? 'Admin123!' : '');
  const adminName = process.env['SEED_ADMIN_NAME']?.trim() || 'Calanande Admin';
  const testPassword = process.env['SEED_TEST_PASSWORD'] || 'TestPass123!';

  const accounts: SeedAccountSpec[] = [];
  if (adminEmail && adminPassword) {
    accounts.push({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      roleSlug: 'super-admin',
      status: 'active',
    });
  }

  if (includeTestUsers) {
    accounts.push(
      {
        name: 'Admin Calanande',
        email: 'admin-user@calanande.id',
        password: testPassword,
        roleSlug: 'admin',
        status: 'active',
      },
      {
        name: 'Editor Calanande',
        email: 'editor@calanande.id',
        password: testPassword,
        roleSlug: 'editor',
        status: 'active',
      },
      {
        name: 'Viewer Calanande',
        email: 'viewer@calanande.id',
        password: testPassword,
        roleSlug: 'viewer',
        status: 'active',
      },
      {
        name: 'Suspended User',
        email: 'suspended@calanande.id',
        password: testPassword,
        roleSlug: 'viewer',
        status: 'suspended',
      },
    );
  }

  return accounts;
}

export async function seed(
  payload: Payload,
  req: PayloadRequest,
  options?: SeedOptions,
): Promise<SeedResult> {
  // Pin the locale on every call: the Local API writes `locale` back onto the shared `req`.
  const base = {
    req,
    locale: 'id',
    overrideAccess: true,
    context: { disableRevalidate: true },
  } as const;

  // ─── Roles ───────────────────────────────────────────────────────────────
  const superAdminRoleId = await ensureDefaultRoles(payload, req);
  const allRoles = await payload.find({
    ...base,
    collection: 'roles',
    depth: 0,
    limit: 100,
  });
  const roleIdBySlug = new Map(allRoles.docs.map((r) => [r.slug, r.id]));

  // ─── Users ───────────────────────────────────────────────────────────────
  const includeTestUsers = shouldSeedTestUsers(options);
  const accounts = resolveSeedAccounts(includeTestUsers);
  const createdUsers: string[] = [];
  const existingUsers: string[] = [];

  for (const account of accounts) {
    const existing = await payload.find({
      ...base,
      collection: 'users',
      where: { email: { equals: account.email } },
      depth: 0,
      limit: 1,
    });
    if (existing.docs.length > 0) {
      existingUsers.push(account.email);
      continue;
    }

    const roleId = roleIdBySlug.get(account.roleSlug) ?? superAdminRoleId;
    await payload.create({
      ...base,
      collection: 'users',
      data: {
        name: account.name,
        email: account.email,
        password: account.password,
        role: roleId,
        status: account.status,
        tokenVersion: 1,
      },
    });
    createdUsers.push(account.email);
  }

  const roleless = await payload.find({
    ...base,
    collection: 'users',
    where: { role: { exists: false } },
    limit: 100,
  });
  for (const u of roleless.docs) {
    await payload.update({
      ...base,
      collection: 'users',
      id: u.id,
      data: { role: superAdminRoleId, status: 'active' },
    });
  }

  // ─── Products ────────────────────────────────────────────────────────────
  let productsSeeded = 0;
  for (const item of FALLBACK_PRODUCTS) {
    const existingProduct = await payload.find({
      ...base,
      collection: 'products',
      where: { slug: { equals: item.slug } },
      depth: 0,
      limit: 1,
    });
    if (existingProduct.docs.length > 0) continue;

    await payload.create({
      ...base,
      collection: 'products',
      data: {
        name: item.name,
        shortName: item.shortName,
        slug: item.slug,
        status: 'published',
        featuredOrder: item.featuredOrder,
        isNew: item.isNew,
        category: item.category,
        price: item.price,
        categoryMeta: item.categoryMeta,
        shopMeta: item.shopMeta,
        mobileMeta: item.mobileMeta,
        availabilityLabel: item.availabilityLabel,
        shortDesc: item.shortDesc,
        detailSummary: item.detailSummary,
        placeholderIcon: item.placeholderIcon,
        images: item.images.map((img) => ({
          fallbackUrl: img.url,
          angleLabel: img.angleLabel ?? img.alt,
        })),
        variantsLabel: item.variantsLabel,
        variantsHint: item.variantsHint,
        variants: item.variants.map((v) => ({
          variantId: v.id,
          label: v.label,
          sublabel: v.sublabel,
        })),
        specs: item.specs.map((s) => ({
          label: s.label,
          value: s.value,
        })),
      },
    });
    productsSeeded += 1;
  }

  // ─── Pages ───────────────────────────────────────────────────────────────
  const existingHome = await payload.find({
    ...base,
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    depth: 0,
    limit: 1,
  });

  let createdHomePage = false;
  const home =
    existingHome.docs[0] ??
    ((createdHomePage = true),
    await payload.create({
      ...base,
      collection: 'pages',
      data: {
        title: 'Calanande Specialty Coffee',
        slug: 'home',
        _status: 'published',
        layout: [
          {
            blockType: 'hero',
            variant: 'minimal',
            eyebrow: 'Halal Indonesia ID004100074114 · Urban Sanctuary',
            heading: 'Dari biji ke cangkir, penuh cerita.',
            subheading:
              'Kopi 100% Robusta (200g) berkarakter Smooth, Balanced, Rich Aroma serta perlengkapan seduh rumahan.',
            links: [
              {
                link: {
                  type: 'custom',
                  url: '/shop',
                  label: 'Lihat Koleksi',
                  appearance: 'primary',
                },
              },
              {
                link: {
                  type: 'custom',
                  url: '/guide',
                  label: 'Panduan Seduh',
                  appearance: 'outline',
                },
              },
            ],
          },
          {
            blockType: 'faq',
            heading: 'Pertanyaan Umum',
            items: [
              {
                question: 'Apakah kopi Calanande sudah bersertifikat Halal?',
                answer:
                  'Ya, seluruh produk kopi kemasan Calanande 100% Robusta (200g) bersertifikat Halal Indonesia ID004100074114.',
              },
              {
                question: 'Bagaimana cara memesan via WhatsApp?',
                answer:
                  'Pilih produk atau tambahkan ke keranjang, lalu klik Pesan via WhatsApp untuk konfirmasi stok dan ongkir langsung dengan admin.',
              },
            ],
          },
        ],
      },
    }));

  // ─── Globals ─────────────────────────────────────────────────────────────
  await payload.updateGlobal({
    ...base,
    slug: 'site-settings',
    data: {
      siteName: process.env['NEXT_PUBLIC_APP_NAME'] || 'CALANANDE',
      tagline: 'Specialty Coffee · Urban Sanctuary',
      contactEmail: 'hello@calanande.id',
      phone: '+62 812-3456-7890',
      address: 'Jakarta, Indonesia (Studio & Pengiriman)',
      socialLinks: [
        { platform: 'instagram', url: 'https://www.instagram.com/calanande.cff/' },
        { platform: 'tiktok', url: 'https://www.tiktok.com/@calanande.coffee' },
      ],
      announcementEnabled: false,
    },
  });

  await payload.updateGlobal({
    ...base,
    slug: 'header',
    data: {
      navItems: [
        { link: { type: 'reference', reference: home.id, label: 'Home' } },
        { link: { type: 'custom', url: '/shop', label: 'Shop' } },
        { link: { type: 'custom', url: '/story', label: 'Our Story' } },
        { link: { type: 'custom', url: '/guide', label: 'Coffee Guide' } },
        { link: { type: 'custom', url: '/contact', label: 'Contact' } },
      ],
      cta: {
        type: 'custom',
        url: '/shop',
        label: 'Belanja',
        appearance: 'primary',
      },
    },
  });

  await payload.updateGlobal({
    ...base,
    slug: 'footer',
    data: {
      blurb:
        'Dari biji ke cangkir, penuh cerita. Edukasi kopi, tips seduh rumahan, dan rasa otentik untuk penikmat kopi Indonesia.',
      columns: [
        {
          heading: 'Produk & Harga',
          links: [
            {
              link: {
                type: 'custom',
                url: '/product/calanande-100-robusta-200g',
                label: '100% Robusta (200g)',
              },
            },
            {
              link: {
                type: 'custom',
                url: '/product/tumbler-calanande-500ml',
                label: 'Tumbler 500ml · Rp 47.000',
              },
            },
            {
              link: {
                type: 'custom',
                url: '/product/paper-filter-v60-01',
                label: 'Paper Filter V60 01 · Rp 22.500',
              },
            },
            {
              link: {
                type: 'custom',
                url: '/product/toples-calanande-680ml',
                label: 'Toples 680ml · Rp 60.000',
              },
            },
          ],
        },
        {
          heading: 'Informasi',
          links: [
            { link: { type: 'custom', url: '/story', label: 'Halal ID004100074114' } },
            { link: { type: 'custom', url: '/guide', label: 'Edukasi & Tips Seduh' } },
            { link: { type: 'custom', url: '/contact', label: 'Bisnis @calanandeforbusiness' } },
          ],
        },
        {
          heading: 'Belanja & Akun',
          links: [
            { link: { type: 'custom', url: '/shop', label: 'Katalog Produk' } },
            { link: { type: 'custom', url: '/cart', label: 'Keranjang Belanja' } },
            { link: { type: 'custom', url: '/login', label: 'Masuk Akun' } },
          ],
        },
      ],
      copyright: 'Calanande Specialty Coffee · Halal ID004100074114',
      showSocials: true,
    },
  });

  return {
    rolesEnsured: allRoles.docs.length,
    createdUsers,
    existingUsers,
    productsSeeded,
    homePageId: home.id,
    createdHomePage,
  };
}

async function isAuthenticatedAdmin(req: PayloadRequest): Promise<boolean> {
  const actor = await resolveActorFromRequest(req);
  if (!actor) return false;
  return Boolean(actor.role?.isSuperAdmin || canAccess(actor, 'pages', 'create'));
}

// `POST /api/seed` authenticates with SEED_SECRET (or an authenticated admin session).
function hasSeedSecret(req: PayloadRequest): boolean {
  const secret = process.env['SEED_SECRET'];
  const given = req.headers.get('authorization')?.replace(/^Bearer /, '');
  if (!secret || secret.length < 32 || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const seedEndpoint: Endpoint = {
  path: '/seed',
  method: 'post',
  handler: async (req) => {
    if (!(await isAuthenticatedAdmin(req)) && !hasSeedSecret(req)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const existing = await req.payload.count({ collection: 'products', overrideAccess: true });
    if (existing.totalDocs > 0) {
      return Response.json(
        { error: 'Content already exists — seeding only runs on an empty site.' },
        { status: 409 },
      );
    }

    try {
      await seed(req.payload, req);
      return Response.json({ ok: true });
    } catch (error) {
      req.payload.logger.error({ err: error, msg: 'Seeding failed' });
      return Response.json({ error: 'Seeding failed — see server logs.' }, { status: 500 });
    }
  },
};
