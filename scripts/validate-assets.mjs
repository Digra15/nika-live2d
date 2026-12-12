import fs from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";

const root = process.cwd();
const config = JSON.parse(fs.readFileSync(path.join(root, "asset.config.json"), "utf8"));
const strict = process.argv.includes("--strict");
const errors = [];
const warnings = [];

function readPngMetadata(filePath) {
  const bytes = fs.readFileSync(filePath);
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (bytes.length < 33 || !bytes.subarray(0, 8).equals(signature)) {
    throw new Error("Invalid PNG signature (JPEG renamed to .png is not accepted)");
  }

  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  const bitDepth = bytes[24];
  const colorType = bytes[25];
  let hasTRNS = false;
  let offset = 8;

  while (offset + 12 <= bytes.length) {
    const length = bytes.readUInt32BE(offset);
    const type = bytes.toString("ascii", offset + 4, offset + 8);
    if (type === "tRNS") hasTRNS = true;
    offset += 12 + length;
    if (type === "IEND") break;
  }

  const hasAlphaChannel = colorType === 4 || colorType === 6 || hasTRNS;
  return { bytes, width, height, bitDepth, colorType, hasAlphaChannel };
}

async function inspect(filePath, kind) {
  const rel = path.relative(root, filePath).split(path.sep).join("/");
  try {
    const meta = readPngMetadata(filePath);
    const png = PNG.sync.read(meta.bytes);
    const { width, height, data } = png;

    if (width !== config.masterCanvas.width || height !== config.masterCanvas.height) {
      errors.push(`${rel}: expected ${config.masterCanvas.width}x${config.masterCanvas.height}, got ${width}x${height}`);
    }

    if (config.requireNativeAlpha && !meta.hasAlphaChannel) {
      errors.push(`${rel}: missing native PNG alpha channel`);
    }

    let transparent = 0;
    let semiTransparent = 0;
    let opaque = 0;
    let transparentBorder = 0;
    let borderPixels = 0;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const alpha = data[(y * width + x) * 4 + 3];
        if (alpha === 0) transparent++;
        else if (alpha < 255) semiTransparent++;
        else opaque++;

        if (x === 0 || y === 0 || x === width - 1 || y === height - 1) {
          borderPixels++;
          if (alpha === 0) transparentBorder++;
        }
      }
    }

    if (meta.hasAlphaChannel && transparent === 0) {
      warnings.push(`${rel}: alpha channel exists but contains no fully transparent pixels`);
    }

    if (opaque === 0) {
      errors.push(`${rel}: image is fully transparent`);
    }

    if (borderPixels > 0 && transparentBorder === 0) {
      warnings.push(`${rel}: all canvas edges are opaque; check for a painted background or incorrect crop`);
    }

    console.log(`[OK] ${rel} | ${width}x${height} | alpha=${meta.hasAlphaChannel ? "yes" : "no"} | transparent=${transparent} | semi=${semiTransparent} | opaque=${opaque}`);
  } catch (error) {
    errors.push(`${rel}: ${error.message}`);
  }
}

function collectPngs(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectPngs(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".png")) out.push(full);
  }
  return out;
}

const targets = config.layerDirectories.flatMap((dir) => collectPngs(path.join(root, dir)));
if (targets.length === 0) {
  const message = "No PNG assets found yet. Add full-canvas transparent PNG layers under the configured asset directories.";
  (strict ? errors : warnings).push(message);
}

for (const file of targets) {
  await inspect(file);
}

if (warnings.length) {
  console.log("\nWarnings:");
  for (const warning of warnings) console.warn(`[WARN] ${warning}`);
}
if (errors.length) {
  console.error("\nValidation failed:");
  for (const error of errors) console.error(`[ERROR] ${error}`);
  process.exitCode = 1;
} else {
  console.log(`\nAsset validation completed. ${targets.length} PNG file(s) inspected.`);
}
