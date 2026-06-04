// ═══════════════════════════════════════════════════════════════
// /sanity/schemas/index.js
// Exports all schemas. Only artwork + portfolioProject.
// The rest of the website is static — no CMS needed.
// ═══════════════════════════════════════════════════════════════

import artwork          from './artwork';
import portfolioProject from './portfolioProject';

export const schemaTypes = [artwork, portfolioProject];
