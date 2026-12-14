// Конвертирует png/jpg в webp на месте и удаляет оригинал.
// Разовый скрипт: node scripts/images-to-webp.js [--dry]
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const DIRS = ['src/assets', 'public/img'];
const DRY = process.argv.includes('--dry');
// Мелкие файлы жать смысла нет — выигрыш меньше накладных расходов на правку ссылок.
const MIN_BYTES = 20 * 1024;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(png|jpe?g)$/i.test(e.name)) out.push(p);
  }
  return out;
}

(async () => {
  let before = 0, after = 0, n = 0;

  for (const src of DIRS.flatMap(d => walk(d))) {
    const size = fs.statSync(src).size;
    if (size < MIN_BYTES) continue;

    const dest = src.replace(/\.(png|jpe?g)$/i, '.webp');
    const buf = await sharp(src).webp({ quality: 82 }).toBuffer();

    // Если webp вышел не меньше — оставляем оригинал.
    if (buf.length >= size) {
      console.log(`skip  ${src} (webp не меньше)`);
      continue;
    }

    before += size;
    after += buf.length;
    n++;
    console.log(`${(size / 1024).toFixed(0)}KB -> ${(buf.length / 1024).toFixed(0)}KB  ${src}`);

    if (!DRY) {
      fs.writeFileSync(dest, buf);
      fs.unlinkSync(src);
    }
  }

  console.log(`\n${n} файлов: ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB (-${((1 - after / before) * 100).toFixed(0)}%)`);
  if (DRY) console.log('(dry run — ничего не записано)');
})();
