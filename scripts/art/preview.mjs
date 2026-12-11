// Fait une planche-contact PNG pour relire les illustrations.
import sharp from "sharp";
export async function sheet(items, out, cols = 3, cell = 400) {
  const rows = Math.ceil(items.length / cols);
  const comps = [];
  for (const [i, svg] of items.entries()) {
    const buf = await sharp(Buffer.from(svg)).resize(cell, cell).png().toBuffer();
    comps.push({ input: buf, left: (i % cols) * cell, top: Math.floor(i / cols) * cell });
  }
  await sharp({ create: { width: cols * cell, height: rows * cell, channels: 3, background: "#fff" } }).composite(comps).png().toFile(out);
}
