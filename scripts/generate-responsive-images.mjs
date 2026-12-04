import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const widths = [320, 480, 640, 960, 1280, 1600];
const supported = /\.(jpe?g|png)$/i;

async function listImages(root, directory) {
  const entries = await fs.readdir(path.join(root, directory), { withFileTypes: true });
  const groups = await Promise.all(entries.map(async entry => {
    const relative = `${directory}/${entry.name}`;
    if (entry.isDirectory()) return listImages(root, relative);
    return supported.test(entry.name) ? [relative] : [];
  }));
  return groups.flat();
}

/** Generate deployable assets only; never re-encode the source photography. */
export async function generateResponsiveImages({
  publicRoot = path.resolve('public'),
  manifestFile = path.resolve('.generated/responsive-images.json'),
  files,
} = {}) {
  const sources = files ?? [
    ...(await listImages(publicRoot, 'gallery')),
    ...(await listImages(publicRoot, 'headliners')),
    ...(await listImages(publicRoot, 'leaders')),
    'events/events hero.png',
  ];
  const manifest = {};
  for (const relative of sources.sort()) {
    try {
    const input = await fs.readFile(path.join(publicRoot, relative));
    const metadata = await sharp(input).metadata();
    const rotated = metadata.orientation >= 5 && metadata.orientation <= 8;
    const width = rotated ? metadata.height : metadata.width;
    const height = rotated ? metadata.width : metadata.height;
    if (!width || !height) throw new Error(`Missing image dimensions: ${relative}`);
    // Version the encoder settings as well as the source to avoid stale variants.
    const hash = createHash('sha256').update(input).update('mv-responsive-v1-webp82').digest('hex').slice(0, 12);
    const candidates = [...new Set([...widths.filter(size => size < width), Math.min(width, 1600)])].sort((a, b) => a - b);
    const srcSet = [];
    for (const candidate of candidates) {
      const output = `_responsive/${relative}.${hash}.${candidate}.webp`;
      const destination = path.join(publicRoot, output);
      await fs.mkdir(path.dirname(destination), { recursive: true });
      try {
        await fs.access(destination);
      } catch {
        const encoded = await sharp(input).rotate().resize({ width: candidate, withoutEnlargement: true })
          .webp({ quality: 82, effort: 5 }).toBuffer();
        await fs.writeFile(destination, encoded);
      }
      const url = `/${output.split('/').map(encodeURIComponent).join('/')}`;
      srcSet.push(`${url} ${candidate}w`);
    }
    manifest[`/${relative}`] = { src: `/${relative}`, width, height, srcSet: srcSet.join(', ') };
    } catch (error) {
      if (error.code) throw error;
      // Some inherited, mostly unused assets are malformed. Preserve their
      // existing URL instead of deploying a partially encoded replacement.
      manifest[`/${relative}`] = { src: `/${relative}` };
      console.warn(`Responsive fallback retained for ${relative}: ${error.message}`);
    }
  }
  await fs.mkdir(path.dirname(manifestFile), { recursive: true });
  await fs.writeFile(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
  return manifest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifest = await generateResponsiveImages();
  console.log(`Prepared responsive images for ${Object.keys(manifest).length} photographs.`);
}
