import sharp from 'sharp'
import fs from 'node:fs'
const store = JSON.parse(fs.readFileSync('server/data/catalog.json'))
// Старые ключи нужны для адресов, чьи копии удалил dedupe-media.mjs.
const variants = JSON.parse(fs.readFileSync('server/data/variants.json')),
  dir = 'public/media/compact'
fs.mkdirSync(dir, { recursive: true })
const list = new Set(
  Object.values(store)
    .flatMap((x) => [x, ...(x.list || [])])
    .map((x) => x.poster)
    .filter((x) => x?.startsWith('/feed/')),
)
for (const url of list) {
  const name = url.split('/').at(-1).split('.')[0]
  for (const w of [480, 900]) {
    const out = dir + '/' + name + '-' + w + '.webp'
    await sharp('public' + url)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: w === 480 ? 78 : 84 })
      .toFile(out)
  }
  variants[url] = name
}
for (let i = 0; i <= 10; i++) {
  await sharp('public/media/poster' + i + (i === 10 ? '.jfif' : '.webp'))
    .resize({ width: 192, withoutEnlargement: true })
    .webp({ quality: 74 })
    .toFile(dir + '/film' + i + '.webp')
}
fs.writeFileSync('server/data/variants.json', JSON.stringify(variants, null, 2) + '\n')
console.log(list.size)
