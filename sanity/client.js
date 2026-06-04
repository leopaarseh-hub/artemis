// ═══════════════════════════════════════════════════════════════
// sanity/client.js
// Sanity client + GROQ queries for the Artworks and Portfolio pages.
// ONLY these two pages use Sanity. Everything else is static.
//
// Works without configuration: if the env vars below are missing, the
// query functions return an empty array and the site falls back to the
// embedded sample data in app/ArtemisApp.jsx. Configure Sanity later to
// go live with real, editable content.
// ═══════════════════════════════════════════════════════════════

import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

// Only create a real client when a projectId is provided.
export const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2024-01-01",
      useCdn: true,
    })
  : null;

const builder = client ? imageUrlBuilder(client) : null;
export const urlFor = (source) => (builder ? builder.image(source) : null);

// ── Artworks — for the Artworks page ──────────────────────────
export async function getArtworks() {
  if (!client) return [];
  try {
    return await client.fetch(`
      *[_type == "artwork"] | order(featured desc, coalesce(order, 999) asc, _createdAt desc) {
        _id, _type, title, title_de, title_fa,
        "image": { "asset": { "url": image.asset->url } },
        medium, medium_de, medium_fa,
        size, year, price, availability, featured,
        description, description_de, description_fa
      }
    `);
  } catch (e) {
    console.error("Sanity getArtworks failed:", e);
    return [];
  }
}

// ── Portfolio projects — for the Portfolio page ───────────────
export async function getPortfolioProjects() {
  if (!client) return [];
  try {
    return await client.fetch(`
      *[_type == "portfolioProject"] | order(featured desc, coalesce(order, 999) asc, _createdAt desc) {
        _id, _type, title, category,
        "image": { "asset": { "url": image.asset->url } },
        description, year, featured, order
      }
    `);
  } catch (e) {
    console.error("Sanity getPortfolioProjects failed:", e);
    return [];
  }
}
