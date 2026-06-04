// ═══════════════════════════════════════════════════════════════
// Sanity CMS Schema — artwork
// File location in your Next.js project: /sanity/schemas/artwork.js
//
// Artemis can use Sanity Studio to:
//   • Add / edit / delete artworks
//   • Upload artwork images
//   • Set all fields below
//   • Mark artworks as featured
//   • Control availability status
// ═══════════════════════════════════════════════════════════════

export default {
  name: 'artwork',
  title: 'Artwork',
  type: 'document',

  // ── Studio UI: group fields into logical tabs ────────────────
  groups: [
    { name: 'content',       title: 'Content',          default: true },
    { name: 'translations',  title: 'Translations (DE / FA)' },
    { name: 'details',       title: 'Details & Pricing' },
    { name: 'settings',      title: 'Settings' },
  ],

  fields: [

    // ── Image ────────────────────────────────────────────────────
    {
      name: 'image',
      title: 'Artwork Image',
      type: 'image',
      group: 'content',
      options: {
        hotspot: true,   // enables focal-point cropping in Studio
      },
      validation: Rule => Rule.required().error('Every artwork must have an image.'),
    },

    // ── Title ────────────────────────────────────────────────────
    {
      name: 'title',
      title: 'Title (English)',
      type: 'string',
      group: 'content',
      validation: Rule => Rule.required().min(2).max(80),
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      group: 'settings',
      options: { source: 'title', maxLength: 96 },
      validation: Rule => Rule.required(),
    },

    // ── Description ──────────────────────────────────────────────
    {
      name: 'description',
      title: 'Description (English)',
      type: 'text',
      rows: 4,
      group: 'content',
      description: 'A short artist statement or notes about this work.',
    },

    // ── Medium ───────────────────────────────────────────────────
    {
      name: 'medium',
      title: 'Medium (English)',
      type: 'string',
      group: 'details',
      description: 'e.g. Oil on canvas, Watercolour, Mixed media',
      validation: Rule => Rule.required(),
    },

    // ── Size, Year, Price ────────────────────────────────────────
    {
      name: 'size',
      title: 'Size',
      type: 'string',
      group: 'details',
      description: 'e.g. 80 × 100 cm',
      validation: Rule => Rule.required(),
    },
    {
      name: 'year',
      title: 'Year',
      type: 'number',
      group: 'details',
      validation: Rule => Rule.required().min(1900).max(new Date().getFullYear() + 1),
    },
    {
      name: 'price',
      title: 'Price',
      type: 'string',
      group: 'details',
      description: 'e.g. € 1.200 — leave empty if "On Request"',
    },

    // ── Availability ─────────────────────────────────────────────
    {
      name: 'availability',
      title: 'Availability',
      type: 'string',
      group: 'details',
      options: {
        list: [
          { title: '🟢  Available',   value: 'available'  },
          { title: '🔴  Sold',        value: 'sold'       },
          { title: '🟡  Reserved',    value: 'reserved'   },
          { title: '💬  On Request',  value: 'on_request' },
        ],
        layout: 'radio',
      },
      initialValue: 'available',
      validation: Rule => Rule.required(),
    },

    // ── Featured ─────────────────────────────────────────────────
    {
      name: 'featured',
      title: 'Featured artwork',
      type: 'boolean',
      group: 'settings',
      description: 'Featured artworks appear first and may be highlighted on the homepage.',
      initialValue: false,
    },

    // ── Sort order ───────────────────────────────────────────────
    {
      name: 'order',
      title: 'Display order',
      type: 'number',
      group: 'settings',
      description: 'Lower numbers appear first. Leave blank for date-based ordering.',
    },

    // ── TRANSLATIONS — German ────────────────────────────────────
    {
      name: 'title_de',
      title: 'Title — German (Deutsch)',
      type: 'string',
      group: 'translations',
    },
    {
      name: 'medium_de',
      title: 'Medium — German',
      type: 'string',
      group: 'translations',
      description: 'e.g. Öl auf Leinwand',
    },
    {
      name: 'description_de',
      title: 'Description — German',
      type: 'text',
      rows: 4,
      group: 'translations',
    },

    // ── TRANSLATIONS — Persian / Farsi ───────────────────────────
    {
      name: 'title_fa',
      title: 'Title — Persian (فارسی)',
      type: 'string',
      group: 'translations',
    },
    {
      name: 'medium_fa',
      title: 'Medium — Persian',
      type: 'string',
      group: 'translations',
      description: 'e.g. رنگ روغن روی بوم',
    },
    {
      name: 'description_fa',
      title: 'Description — Persian',
      type: 'text',
      rows: 4,
      group: 'translations',
    },
  ],

  // ── Studio list preview ──────────────────────────────────────
  preview: {
    select: {
      title:        'title',
      availability: 'availability',
      year:         'year',
      medium:       'medium',
      media:        'image',
    },
    prepare({ title, availability, year, medium, media }) {
      const badge = {
        available:  '🟢',
        sold:       '🔴',
        reserved:   '🟡',
        on_request: '💬',
      }[availability] ?? '';
      return {
        title:    `${badge}  ${title ?? 'Untitled'}`,
        subtitle: `${medium ?? ''} — ${year ?? ''}`,
        media,
      };
    },
  },

  // ── Default ordering in Studio ───────────────────────────────
  orderings: [
    {
      title: 'Featured first, then newest',
      name:  'featuredDesc',
      by: [
        { field: 'featured', direction: 'desc' },
        { field: 'year',     direction: 'desc' },
      ],
    },
    {
      title: 'Year — newest first',
      name:  'yearDesc',
      by: [{ field: 'year', direction: 'desc' }],
    },
    {
      title: 'Available first',
      name:  'availableFirst',
      by: [
        { field: 'availability', direction: 'asc' },
        { field: 'year',         direction: 'desc' },
      ],
    },
  ],
};
