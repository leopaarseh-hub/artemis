// ═══════════════════════════════════════════════════════════════
// Sanity CMS Schema — portfolioProject
// File location in your Next.js project: /sanity/schemas/portfolioProject.js
//
// Artemis can use Sanity Studio to:
//   • Add / edit / delete portfolio projects
//   • Upload project images
//   • Select category from the predefined list
//   • Set all fields below
//   • Mark projects as featured
//   • Control display order
// ═══════════════════════════════════════════════════════════════

export default {
  name: 'portfolioProject',
  title: 'Portfolio Project',
  type: 'document',

  groups: [
    { name: 'content',   title: 'Content',   default: true },
    { name: 'settings',  title: 'Settings' },
  ],

  fields: [

    // ── Image ────────────────────────────────────────────────────
    {
      name: 'image',
      title: 'Project Image',
      type: 'image',
      group: 'content',
      options: {
        hotspot: true,
      },
      validation: Rule => Rule.required().error('Every project must have an image.'),
    },

    // ── Title ────────────────────────────────────────────────────
    {
      name: 'title',
      title: 'Project Title',
      type: 'string',
      group: 'content',
      validation: Rule => Rule.required().min(2).max(100),
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      group: 'settings',
      options: { source: 'title', maxLength: 96 },
      validation: Rule => Rule.required(),
    },

    // ── Category ─────────────────────────────────────────────────
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: '🎨  Paintings',           value: 'Paintings'           },
          { title: '◐   Graphic Design',      value: 'Graphic Design'      },
          { title: '◈   Logo & Brand',        value: 'Logo & Brand'        },
          { title: '◉   Web Design',          value: 'Web Design'          },
          { title: '◎   Branding',            value: 'Branding'            },
          { title: '☕  Cafe Artist',          value: 'Cafe Artist'         },
          { title: '🖌️  Classes & Workshops', value: 'Classes & Workshops' },
        ],
        layout: 'radio',
      },
      validation: Rule => Rule.required(),
    },

    // ── Description ──────────────────────────────────────────────
    {
      name: 'description',
      title: 'Project Description',
      type: 'text',
      rows: 4,
      group: 'content',
      description: 'Brief notes about this project — client, technique, context.',
    },

    // ── Year ─────────────────────────────────────────────────────
    {
      name: 'year',
      title: 'Year',
      type: 'number',
      group: 'content',
      validation: Rule => Rule.required().min(1990).max(new Date().getFullYear() + 1),
    },

    // ── Featured ─────────────────────────────────────────────────
    {
      name: 'featured',
      title: 'Featured project',
      type: 'boolean',
      group: 'settings',
      description: 'Featured projects appear first in the gallery.',
      initialValue: false,
    },

    // ── Display order ────────────────────────────────────────────
    {
      name: 'order',
      title: 'Display order',
      type: 'number',
      group: 'settings',
      description: 'Lower numbers appear first within their category.',
    },

    // ── Client (optional) ────────────────────────────────────────
    {
      name: 'client',
      title: 'Client name (optional)',
      type: 'string',
      group: 'content',
      description: 'Leave blank if this is personal work.',
    },

    // ── Tags (optional) ──────────────────────────────────────────
    {
      name: 'tags',
      title: 'Tags (optional)',
      type: 'array',
      group: 'settings',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      description: 'e.g. identity, print, digital, packaging',
    },
  ],

  // ── Studio list preview ──────────────────────────────────────
  preview: {
    select: {
      title:    'title',
      category: 'category',
      year:     'year',
      featured: 'featured',
      media:    'image',
    },
    prepare({ title, category, year, featured, media }) {
      const star = featured ? '⭐  ' : '';
      return {
        title:    `${star}${title ?? 'Untitled'}`,
        subtitle: `${category ?? '—'} · ${year ?? ''}`,
        media,
      };
    },
  },

  // ── Default ordering in Studio ───────────────────────────────
  orderings: [
    {
      title: 'Featured first, then by order',
      name:  'featuredFirst',
      by: [
        { field: 'featured', direction: 'desc' },
        { field: 'order',    direction: 'asc'  },
      ],
    },
    {
      title: 'By category A–Z',
      name:  'categoryAZ',
      by: [
        { field: 'category', direction: 'asc' },
        { field: 'year',     direction: 'desc' },
      ],
    },
    {
      title: 'Year — newest first',
      name:  'yearDesc',
      by: [{ field: 'year', direction: 'desc' }],
    },
  ],
};
