import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import fs from 'fs/promises';

const source = 'src/assets/favicon.png';

const sizes = [16, 32, 48, 180];

for (const size of sizes) {
	await sharp(source).resize(size, size).png().toFile(`public/favicon-${size}x${size}.png`);
}

await sharp(source).resize(192, 192).png().toFile('public/web-app-manifest-192x192.png');
await sharp(source).resize(512, 512).png().toFile('public/web-app-manifest-512x512.png');

const icoBuffer = await pngToIco(['public/favicon-16x16.png', 'public/favicon-32x32.png', 'public/favicon-48x48.png']);

await fs.writeFile('public/favicon.ico', icoBuffer);

await fs.copyFile('public/favicon-180x180.png', 'public/apple-touch-icon.png');

console.log('Favicons and manifest icons generated successfully.');
// node scripts/generate-favicons.mjs
