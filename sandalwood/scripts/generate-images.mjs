// Generates web-ready images from the original photos.
// Run with: npm run images
//
// - Gallery: public/images/gallery/<name>-400/-800.webp (tiles) and <name>-1600.webp (lightbox)
// - Hero:    public/images/hero-800.webp and hero-1350.webp
// - Logo:    src/Assets/Icons/logo.webp (128px) and public/topLogo.png (192px, compressed)
//
// Originals in src/Assets/Images/GalleryImages are never modified.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const GALLERY_SRC = path.resolve("src/Assets/Images/GalleryImages");
const GALLERY_OUT = path.resolve("public/images/gallery");
const IMAGES_OUT = path.resolve("public/images");
const LOGO_SRC = path.resolve("src/Assets/Icons/logo.png");

const GALLERY_WIDTHS = [400, 800, 1600];
const HERO_SOURCE = "living3.JPG";
const HERO_WIDTHS = [800, 1350];
const WEBP = { quality: 75, effort: 5 };

let totalBytes = 0;

async function writeWebp(input, width, outPath) {
  const info = await sharp(input, { failOn: "none" })
    .rotate() // respect EXIF orientation
    .resize({ width, withoutEnlargement: true })
    .webp(WEBP)
    .toFile(outPath);
  totalBytes += info.size;
}

async function run() {
  await fs.mkdir(GALLERY_OUT, { recursive: true });

  const files = (await fs.readdir(GALLERY_SRC)).filter((f) => /\.(jpe?g)$/i.test(f));
  for (const file of files) {
    const name = path.parse(file).name;
    const input = path.join(GALLERY_SRC, file);
    for (const width of GALLERY_WIDTHS) {
      await writeWebp(input, width, path.join(GALLERY_OUT, `${name}-${width}.webp`));
    }
  }
  console.log(`Gallery: ${files.length} photos x ${GALLERY_WIDTHS.length} sizes`);

  for (const width of HERO_WIDTHS) {
    await writeWebp(path.join(GALLERY_SRC, HERO_SOURCE), width, path.join(IMAGES_OUT, `hero-${width}.webp`));
  }
  console.log(`Hero: ${HERO_WIDTHS.join(", ")}px`);

  const logo = await fs.readFile(LOGO_SRC);
  await sharp(logo).resize({ width: 128 }).webp({ quality: 85 }).toFile(path.resolve("src/Assets/Icons/logo.webp"));
  await sharp(logo)
    .resize({ width: 192 })
    .png({ compressionLevel: 9, palette: true, quality: 85 })
    .toFile(path.resolve("public/topLogo.png"));
  console.log("Logo: logo.webp (128px), topLogo.png (192px)");

  console.log(`Total WebP output: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);
}

run().catch((error) => {
  console.error("Image generation failed:", error);
  process.exitCode = 1;
});
