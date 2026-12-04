import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { generateResponsiveImages } from './generate-responsive-images.mjs';

sharp.cache(false);

test('responsive variants preserve originals, dimensions, encoded paths and content versioning', async () => {
  const fixture = await fs.mkdtemp(path.join(os.tmpdir(), 'mv-responsive-'));
  try {
    const publicRoot = path.join(fixture, 'public');
    await fs.mkdir(path.join(publicRoot, 'gallery'), { recursive: true });
    const source = path.join(publicRoot, 'gallery', 'portrait space.jpg');
    await sharp({ create: { width: 1200, height: 800, channels: 3, background: '#d94f80' } })
      .jpeg().withMetadata({ orientation: 6 }).toFile(source);
    const before = await fs.readFile(source);
    const options = { publicRoot, manifestFile: path.join(fixture, 'manifest.json'), files: ['gallery/portrait space.jpg'] };
    const manifest = await generateResponsiveImages(options);
    const image = manifest['/gallery/portrait space.jpg'];
    assert.equal(image.width, 800);
    assert.equal(image.height, 1200);
    assert.equal(image.src, '/gallery/portrait space.jpg');
    const candidates = image.srcSet.split(', ');
    assert.deepEqual(candidates.map(value => Number(value.split(' ')[1].slice(0, -1))), [320, 480, 640, 800]);
    for (const candidate of candidates) {
      const [url, descriptor] = candidate.split(' ');
      assert.ok(url.includes('portrait%20space.jpg.'));
      const metadata = await sharp(path.join(publicRoot, decodeURIComponent(url))).metadata();
      assert.equal(metadata.width, Number(descriptor.slice(0, -1)));
      assert.equal(metadata.format, 'webp');
    }
    assert.deepEqual(await fs.readFile(source), before);
    assert.deepEqual(await generateResponsiveImages(options), manifest);
    await sharp({ create: { width: 120, height: 80, channels: 3, background: '#5768d6' } }).jpeg().toFile(source);
    const changed = await generateResponsiveImages(options);
    assert.notEqual(changed[image.src].srcSet, image.srcSet);
    assert.match(changed[image.src].srcSet, / 120w$/);
    assert.equal(changed[image.src].srcSet.split(', ').length, 1);
  } finally {
    await fs.rm(fixture, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test('an undecodable legacy image keeps its original fallback without breaking the build', async () => {
  const fixture = await fs.mkdtemp(path.join(os.tmpdir(), 'mv-legacy-image-'));
  try {
    const publicRoot = path.join(fixture, 'public');
    await fs.mkdir(path.join(publicRoot, 'leaders'), { recursive: true });
    await fs.writeFile(path.join(publicRoot, 'leaders', 'legacy.jpg'), 'legacy invalid bytes');
    const result = await generateResponsiveImages({ publicRoot, manifestFile: path.join(fixture, 'manifest.json'), files: ['leaders/legacy.jpg'] });
    assert.deepEqual(result['/leaders/legacy.jpg'], { src: '/leaders/legacy.jpg' });
  } finally {
    await fs.rm(fixture, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});
