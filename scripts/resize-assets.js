#!/usr/bin/env node
/**
 * Play Store Asset Resizer
 * Usage: node scripts/resize-assets.js <input-image> [--size WxH] [--all] [--fit contain|cover|fill]
 *
 * Examples:
 *   node scripts/resize-assets.js screenshot.png --all
 *   node scripts/resize-assets.js icon.png --size 512x512
 *   node scripts/resize-assets.js screenshot.png --size 1080x1920
 */

const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

// Play Store required sizes
const PLAY_STORE_SIZES = [
  { name: 'icon',            w: 512,  h: 512,  label: 'App Icon (mandatory)' },
  { name: 'feature',         w: 1024, h: 500,  label: 'Feature Graphic (mandatory)' },
  { name: 'phone-1080x1920', w: 1080, h: 1920, label: 'Phone Screenshot 9:16' },
  { name: 'phone-1080x2340', w: 1080, h: 2340, label: 'Phone Screenshot 19.5:9 (tall)' },
  { name: 'tablet7',         w: 1200, h: 1920, label: '7-inch Tablet Portrait' },
  { name: 'tablet10-port',   w: 1600, h: 2560, label: '10-inch Tablet Portrait' },
  { name: 'tablet10-land',   w: 1920, h: 1200, label: '10-inch Tablet Landscape' },
];

function parseArgs() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args[0] === '--help') {
    printHelp();
    process.exit(0);
  }

  const input = args[0];
  let sizeArg = null;
  let all = false;
  let fit = 'contain'; // contain | cover | fill
  let bg = '#0F4C35'; // background color for 'contain' padding

  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--all') all = true;
    if (args[i] === '--size' && args[i + 1]) sizeArg = args[++i];
    if (args[i] === '--fit' && args[i + 1]) fit = args[++i];
    if (args[i] === '--bg' && args[i + 1]) bg = args[++i];
  }

  return { input, sizeArg, all, fit, bg };
}

function parseSize(str) {
  const [w, h] = str.toLowerCase().split('x').map(Number);
  if (!w || !h) throw new Error(`Invalid size format: ${str}. Use WxH, e.g. 1080x1920`);
  return { w, h };
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16), alpha: 1 }
    : { r: 15, g: 76, b: 53, alpha: 1 };
}

async function resizeImage(inputPath, outputPath, w, h, fit, bg) {
  const fitMode = fit === 'fill' ? 'fill' : fit === 'cover' ? 'cover' : 'contain';

  let pipeline = sharp(inputPath)
    .rotate() // auto-rotate based on EXIF
    .resize(w, h, {
      fit: fitMode,
      background: hexToRgb(bg),
      withoutEnlargement: false, // allow upscaling
      kernel: sharp.kernel.lanczos3, // best quality resampling
    });

  if (fitMode === 'contain') {
    // flatten with background color to remove transparency artifacts
    pipeline = pipeline.flatten({ background: hexToRgb(bg) });
  }

  await pipeline
    .png({
      quality: 100,
      compressionLevel: 6,
      adaptiveFiltering: true,
    })
    .toFile(outputPath);

  const stat = fs.statSync(outputPath);
  const kb = (stat.size / 1024).toFixed(0);
  console.log(`  ✓  ${path.basename(outputPath)}  (${w}×${h})  ${kb} KB`);
}

function getOutputDir(inputPath) {
  const dir = path.join(path.dirname(inputPath), 'resized');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function getBaseName(inputPath) {
  return path.basename(inputPath, path.extname(inputPath));
}

function printHelp() {
  console.log(`
Play Store Asset Resizer — lossless PNG output using lanczos3

Usage:
  node scripts/resize-assets.js <input> [options]

Options:
  --all               Resize to all standard Play Store sizes
  --size WxH          Resize to a specific size, e.g. --size 1080x1920
  --fit contain       (default) Fit inside, pad with --bg color
  --fit cover         Crop to fill (center gravity)
  --fit fill          Stretch to fill (distorts aspect ratio)
  --bg #RRGGBB        Background color for contain mode (default: #0F4C35)

Standard Play Store sizes (--all):
${PLAY_STORE_SIZES.map(s => `  ${s.w}×${s.h}  ${s.label}`).join('\n')}

Output:
  Saved to <input-dir>/resized/<name>-WxH.png

Examples:
  node scripts/resize-assets.js assets/home-screen.png --all
  node scripts/resize-assets.js assets/home-screen.png --size 1080x1920
  node scripts/resize-assets.js assets/icon.png --size 512x512 --fit cover
  node scripts/resize-assets.js assets/icon.png --size 512x512 --fit cover --bg #000000
`);
}

async function main() {
  const { input, sizeArg, all, fit, bg } = parseArgs();

  if (!fs.existsSync(input)) {
    console.error(`\n❌ File not found: ${input}\n`);
    process.exit(1);
  }

  const outDir = getOutputDir(input);
  const baseName = getBaseName(input);

  console.log(`\n🎨 Input:  ${input}`);
  console.log(`📁 Output: ${outDir}/`);
  console.log(`⚙️  Fit:    ${fit}  |  Background: ${bg}\n`);

  if (all) {
    for (const size of PLAY_STORE_SIZES) {
      const outFile = path.join(outDir, `${baseName}-${size.name}-${size.w}x${size.h}.png`);
      await resizeImage(input, outFile, size.w, size.h, fit, bg);
    }
    console.log(`\n✅ All ${PLAY_STORE_SIZES.length} sizes saved to: ${outDir}\n`);
  } else if (sizeArg) {
    const { w, h } = parseSize(sizeArg);
    const outFile = path.join(outDir, `${baseName}-${w}x${h}.png`);
    await resizeImage(input, outFile, w, h, fit, bg);
    console.log(`\n✅ Saved to: ${outFile}\n`);
  } else {
    console.error('❌ Provide --size WxH or --all\n');
    printHelp();
    process.exit(1);
  }
}

main().catch(err => {
  console.error('\n❌ Error:', err.message, '\n');
  process.exit(1);
});
