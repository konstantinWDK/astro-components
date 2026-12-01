// builder/src/lib/paths.ts
// Locates the library checkout (the folder that contains src/components/lib).
import fs from 'node:fs';
import path from 'node:path';

function findRoot(): string {
  if (process.env.ACK_ROOT) return path.resolve(process.env.ACK_ROOT);
  let dir = process.cwd();
  for (let i = 0; i < 6; i++) {
    if (fs.existsSync(path.join(dir, 'src/components/lib'))) return dir;
    dir = path.dirname(dir);
  }
  return path.resolve(process.cwd(), '..');
}

export const ROOT = findRoot();
export const LIB_DIR = path.join(ROOT, 'src/components/lib');
export const STYLES_DIR = path.join(ROOT, 'src/styles');
export const IMAGES_DIR = path.join(ROOT, 'public/images');
