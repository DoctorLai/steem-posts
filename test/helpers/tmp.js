import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterAll } from 'vitest';

const created = [];

// Vitest evaluates this module once per test file, so the hook removes the
// directories of the importing file after its last test.
afterAll(() =>
  Promise.all(
    created.splice(0).map((dir) => fs.rm(dir, { recursive: true, force: true }))
  )
);

/**
 * Creates a fresh `steem-posts-<name>-XXXXXX` directory under the OS temp
 * directory that is deleted once the calling test file finishes.
 */
export async function tempDir(name) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), `steem-posts-${name}-`));
  created.push(dir);
  return dir;
}
