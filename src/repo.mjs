// The docs and the logo are copied to the public repo (vajradb/vajradb) from the private source and only read here.
// Locally that is a sibling checkout; CI checks it out and sets VAJRADB_REPO.
import { readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPO_DIR = resolve(process.env.VAJRADB_REPO ?? '../vajradb');
export const DOCS_DIR = resolve(REPO_DIR, 'docs');
export const ASSETS_DIR = resolve(REPO_DIR, 'assets');
export const REPO_URL = 'https://github.com/vajradb/vajradb';

/** "user/install.md" -> "/docs/user/install/"; the introduction is the docs' start page. */
export function docRoute(mdPath) {
  const id = mdPath.replace(/\.md$/, '');
  return id === 'introduction' ? '/docs/' : `/docs/${id}/`;
}

/**
 * The book's outline from docs/SUMMARY.md, as mdBook reads it:
 * "# Part" headings and "[Title](path.md)" entries, in order.
 */
export function readSummary() {
  const parts = [];
  let part = { title: null, pages: [] };
  parts.push(part);
  for (const line of readFileSync(resolve(DOCS_DIR, 'SUMMARY.md'), 'utf8').split('\n')) {
    const heading = line.match(/^#\s+(.+)/);
    const link = line.match(/\[([^\]]+)\]\(([^)]+\.md)\)/);
    if (heading && heading[1].trim() !== 'Summary') parts.push((part = { title: heading[1].trim(), pages: [] }));
    else if (link) part.pages.push({ title: link[1], path: link[2], href: docRoute(link[2]) });
  }
  return parts.filter((p) => p.pages.length);
}

/**
 * The docs link to each other as relative .md files (for GitHub and mdBook).
 * Point those at the site's routes, and anything else in the repo at GitHub.
 */
export function rewriteDocLink(url, filePath) {
  if (/^([a-z]+:|#|\/)/i.test(url)) return url;
  const [path, hash] = url.split('#');
  const abs = resolve(dirname(filePath), path);
  const inDocs = relative(DOCS_DIR, abs);
  const suffix = hash ? `#${hash}` : '';
  return path.endsWith('.md') && !inDocs.startsWith('..')
    ? docRoute(inDocs) + suffix
    : `${REPO_URL}/blob/main/${relative(REPO_DIR, abs)}${suffix}`;
}

/** Sätteri (Astro's Markdown processor) plugin applying rewriteDocLink to the docs' links. */
export const docLinks = ({ fileURL }) => {
  const filePath = fileURL && fileURLToPath(fileURL);
  if (!filePath?.startsWith(DOCS_DIR)) return null;
  return { name: 'doc-links', link: (node, ctx) => ctx.setProperty(node, 'url', rewriteDocLink(node.url, filePath)) };
};
