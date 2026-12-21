// Serve the docs' screenshots (the main repo's docs/images/) at /images/, for the home page.
import type { APIRoute } from 'astro';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DOCS_DIR } from '../../repo.mjs';

const DIR = resolve(DOCS_DIR, 'images');

export function getStaticPaths() {
  return readdirSync(DIR).filter((f) => f.endsWith('.png')).map((file) => ({ params: { file } }));
}

export const GET: APIRoute = ({ params }) =>
  new Response(readFileSync(resolve(DIR, params.file!)), { headers: { 'Content-Type': 'image/png' } });
