import type { CollectionConfig } from 'payload';

import { payloadAccess, payloadAdminHidden, publishedOrProductsView } from '../cms/access';
import { slugField } from '../cms/fields/slug';

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Product', plural: 'Products' },
  admin: {
    group: 'Website',
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'price', 'status', 'featuredOrder'],
    listSearchableFields: ['name', 'shortName', 'slug', 'categoryMeta'],
    description:
      'Calanande coffee and home brewing gear catalog. Supports variants, specifications, and bilingual content.',
    hidden: payloadAdminHidden('products'),
  },
  access: {
    read: publishedOrProductsView,
    create: payloadAccess('products', 'create'),
    update: payloadAccess('products', 'edit', 'createdBy'),
    delete: payloadAccess('products', 'delete', 'createdBy'),
  },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    { name: 'shortName', type: 'text', required: true, localized: true },
    slugField('name', 'URL slug used at /product/<slug>. Leave blank to generate from name.'),
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'published',
      options: [
        { label: 'Published', value: 'published' },
        { label: 'Draft', value: 'draft' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'featuredOrder',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Lower numbers appear first in the catalog.' },
    },
    {
      name: 'isNew',
      type: 'checkbox',
      defaultValue: false,
      label: 'Featured / New badge',
      admin: { position: 'sidebar' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'category',
          type: 'select',
          required: true,
          defaultValue: 'kopi',
          options: [
            { label: 'Kopi (Coffee)', value: 'kopi' },
            { label: 'Drinkware', value: 'drinkware' },
            { label: 'Filter (Brew Gear)', value: 'filter' },
            { label: 'Storage', value: 'storage' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'price',
          type: 'number',
          min: 0,
          admin: {
            width: '50%',
            description: 'Price in IDR (Rp). Leave empty for "Tanya Admin (WA)".',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'categoryMeta', type: 'text', localized: true, admin: { width: '33%' } },
        { name: 'shopMeta', type: 'text', localized: true, admin: { width: '33%' } },
        { name: 'mobileMeta', type: 'text', localized: true, admin: { width: '34%' } },
      ],
    },
    { name: 'availabilityLabel', type: 'text', localized: true },
    { name: 'shortDesc', type: 'textarea', localized: true },
    { name: 'detailSummary', type: 'textarea', localized: true },
    {
      name: 'placeholderIcon',
      type: 'select',
      defaultValue: 'package',
      options: [
        { label: 'Tumbler (Cup Soda)', value: 'cup-soda' },
        { label: 'Coffee / Mug', value: 'coffee' },
        { label: 'V60 Filter', value: 'list-filter' },
        { label: 'Canister / Package', value: 'package' },
      ],
      admin: {
        description: 'Editorial SVG illustration displayed when no product photo is uploaded.',
      },
    },
    {
      name: 'images',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'media', type: 'upload', relationTo: 'media' },
        {
          name: 'fallbackUrl',
          type: 'text',
          admin: { description: 'Optional static path fallback, e.g. /assets/images/...' },
        },
        { name: 'angleLabel', type: 'text', localized: true },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'variantsLabel', type: 'text', localized: true, admin: { width: '50%' } },
        { name: 'variantsHint', type: 'text', localized: true, admin: { width: '50%' } },
      ],
    },
    {
      name: 'variants',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'variantId', type: 'text', required: true },
        { name: 'label', type: 'text', required: true, localized: true },
        { name: 'sublabel', type: 'text', localized: true },
      ],
    },
    {
      name: 'specs',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'label', type: 'text', required: true, localized: true },
        { name: 'value', type: 'text', required: true, localized: true },
      ],
    },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar', readOnly: true },
      hooks: {
        beforeChange: [
          ({ req, operation, value }) => (operation === 'create' && req.user ? req.user.id : value),
        ],
      },
    },
  ],
};
