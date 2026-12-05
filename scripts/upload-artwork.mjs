#!/usr/bin/env node
/**
 * Uploads the Codex artwork to the Vercel Blob store.
 * Usage: node scripts/upload-artwork.mjs
 * Requires BLOB_READ_WRITE_TOKEN in .env.
 */
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { Buffer } from 'node:buffer';
import path from 'node:path';
import { put } from '@vercel/blob';

const ARTWORK = [
  ['hero-nexus', 'https://www.codebuff.com/api/v1/generate-image/a496d2df-9782-4d75-8516-d92c459f2730.jpg'],
  ['solari-sunspire', 'https://www.codebuff.com/api/v1/generate-image/4a1b3579-3465-4fc4-8ddd-ef50738225ae.jpg'],
  ['umbri-duskveil', 'https://www.codebuff.com/api/v1/generate-image/525a6016-2a71-4560-be6b-2b72b172c1dd.jpg'],
  ['terra-rootdeep', 'https://www.codebuff.com/api/v1/generate-image/91a2df33-fde5-45e9-8e62-12a667aa9c3d.jpg'],
  ['aether-mirrorgate', 'https://www.codebuff.com/api/v1/generate-image/52904531-14af-4267-980f-a7cf614739e6.jpg'],
  ['fractured-nexus', 'https://www.codebuff.com/api/v1/generate-image/eca097c2-e695-4d97-9545-fdc78d7cf67a.jpg'],
];

async function loadEnv() {
  if (process.env.BLOB_READ_WRITE_TOKEN) return;
  const envPath = path.resolve('.env');
  if (!existsSync(envPath)) throw new Error('Missing .env with BLOB_READ_WRITE_TOKEN');
  const raw = await readFile(envPath, 'utf8');
  for (const line of raw.split('\n')) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?(.*?)"?\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2];
  }
}

async function upload(name, sourceUrl, token) {
  const image = await fetch(sourceUrl);
  if (!image.ok) throw new Error(`Download failed for ${name}: ${image.status}`);
  const buffer = Buffer.from(await image.arrayBuffer());
  const result = await put(`glimmerfall/art/${name}.jpg`, buffer, {
    access: 'public',
    token,
    addRandomSuffix: false,
    contentType: 'image/jpeg',
  });
  console.log(`${name}\t${result.url}\t${(buffer.length / 1024).toFixed(0)}KB`);
  return result.url;
}

await loadEnv();
const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token) throw new Error('BLOB_READ_WRITE_TOKEN is not set');

for (const [name, source] of ARTWORK) {
  await upload(name, source, token);
}
