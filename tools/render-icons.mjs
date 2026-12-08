// Make the browser-tab and home-screen icons from the single emblem, src/assets/shield.png.
// Runs automatically before every build and dev server (the "prebuild" and "predev" scripts in package.json).
import sharp from 'sharp';

const source = 'src/assets/shield.png';
await sharp(source).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(source).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('icons made from', source);
