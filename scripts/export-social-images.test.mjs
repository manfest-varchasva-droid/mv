import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { exportSocialImages } from './export-social-images.mjs';

test('static image routes get PNG filenames without modifying generated originals', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'mv-social-'));
  try {
    const png = Buffer.from([137,80,78,71,13,10,26,10,1,2,3]);
    for (const name of ['opengraph-image', 'twitter-image']) await fs.writeFile(path.join(root, name), png);
    await exportSocialImages(root);
    for (const name of ['opengraph-image', 'twitter-image']) {
      assert.deepEqual(await fs.readFile(path.join(root, name + '.png')), png);
      assert.deepEqual(await fs.readFile(path.join(root, name)), png);
    }
    await fs.writeFile(path.join(root, 'opengraph-image'), '<html>404</html>');
    await assert.rejects(exportSocialImages(root), /not a PNG/);
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});
