// Serve the main repo's assets/ (logo, social preview) at /assets/, so the logo has one home.
import type { APIRoute } from 'astro';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ASSETS_DIR } from '../../repo.mjs';

export function getStaticPaths() {
  return readdirSync(ASSETS_DIR)
    .filter((f) => /\.(svg|png)$/.test(f))
    .map((file) => ({ params: { file } }));
}

export const GET: APIRoute = ({ params }) => {
  const type = params.file!.endsWith('.svg') ? 'image/svg+xml' : 'image/png';
  return new Response(readFileSync(resolve(ASSETS_DIR, params.file!)), { headers: { 'Content-Type': type } });
};
