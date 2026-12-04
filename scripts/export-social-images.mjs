import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

/** Apache can serve correctly typed PNGs at the URLs used by site metadata. */
export async function exportSocialImages(exportRoot = path.resolve('out')) {
  const names = ['opengraph-image', 'twitter-image'];
  const images = await Promise.all(names.map(async name => {
    const bytes = await fs.readFile(path.join(exportRoot, name));
    if (!bytes.subarray(0, 8).equals(pngSignature)) throw new Error(`${name} is not a PNG`);
    return { name, bytes };
  }));
  for (const { name, bytes } of images) {
    await fs.writeFile(path.join(exportRoot, `${name}.png`), bytes);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
    && process.env.STATIC_EXPORT === '1') {
  await exportSocialImages();
  console.log('Exported PNG social previews for static hosting.');
}
