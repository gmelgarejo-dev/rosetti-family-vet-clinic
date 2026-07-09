import sharp from "sharp";
import fs from "fs/promises";
import path from "path";

const ROOT = path.join(process.cwd(), "public");

const TARGETS = [
  { folder: "vet", maxWidth: 1400, quality: 82 },
  { folder: "reviews", maxWidth: 320, quality: 80 },
];

async function optimizeFolder(folder, maxWidth, quality) {
  const dir = path.join(ROOT, folder);
  const entries = await fs.readdir(dir);
  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of entries) {
    if (!/\.jpe?g$/i.test(file)) continue;

    const filePath = path.join(dir, file);
    const before = (await fs.stat(filePath)).size;
    totalBefore += before;

    const buffer = await sharp(filePath)
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true })
      .jpeg({ quality, mozjpeg: true })
      .toBuffer();

    const tempPath = `${filePath}.tmp`;
    await fs.writeFile(tempPath, buffer);
    await fs.rename(tempPath, filePath);
    totalAfter += buffer.length;
    console.log(
      `${folder}/${file}: ${(before / 1024).toFixed(0)}KB -> ${(buffer.length / 1024).toFixed(0)}KB`,
    );
  }

  console.log(
    `${folder} total: ${(totalBefore / 1024 / 1024).toFixed(1)}MB -> ${(totalAfter / 1024 / 1024).toFixed(1)}MB`,
  );
}

for (const target of TARGETS) {
  await optimizeFolder(target.folder, target.maxWidth, target.quality);
}
