import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { DOCS_DIR } from './repo.mjs';

// The main repo's docs/ as they are: plain Markdown, no front matter. SUMMARY.md is the outline, not a page.
const docs = defineCollection({
  loader: glob({
    pattern: ['**/*.md', '!SUMMARY.md'],
    base: DOCS_DIR,
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
});

export const collections = { docs };
