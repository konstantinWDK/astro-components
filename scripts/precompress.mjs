#!/usr/bin/env node
// scripts/precompress.mjs
//
// Pre-compresses static text assets in dist/ into .gz siblings using Node's native
// libuv threadpool (zlib.gzip), so Nginx can serve them via `gzip_static on` with
// zero request-time CPU cost and builds finish in seconds across all CPU cores.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { gzip } from 'node:zlib';

const gzipAsync = promisify(gzip);
const DIST = path.resolve(process.argv[2] || 'dist');
const EXTENSIONS = new Set(['.html', '.css', '.js', '.svg', '.json', '.xml']);
const MIN_BYTES = 256;
const GZIP_LEVEL = 6;
const CONCURRENCY = Math.max(8, os.cpus().length * 4);

async function collectFiles(dir, out = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  await Promise.all(
    entries.map(async (entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await collectFiles(full, out);
      } else if (EXTENSIONS.has(path.extname(entry.name))) {
        out.push(full);
      }
    }),
  );
  return out;
}

const start = Date.now();
const files = await collectFiles(DIST);
let compressed = 0;

for (let i = 0; i < files.length; i += CONCURRENCY) {
  const batch = files.slice(i, i + CONCURRENCY);
  await Promise.all(
    batch.map(async (file) => {
      const buf = await readFile(file);
      if (buf.byteLength <= MIN_BYTES) return;
      const gz = await gzipAsync(buf, { level: GZIP_LEVEL });
      await writeFile(`${file}.gz`, gz);
      compressed++;
    }),
  );
}

const elapsed = ((Date.now() - start) / 1000).toFixed(1);
console.log(`[precompress] Compressed ${compressed} files in ${elapsed}s.`);
