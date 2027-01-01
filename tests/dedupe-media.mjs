// Удаляет одинаковые файлы в public/feed и переводит ссылки на одну копию.
import { createHash } from 'node:crypto'
import fs from 'node:fs'
const dir = 'public/feed/'
const canonical = new Map()
const aliases = new Map()
for (const file of fs.readdirSync(dir).sort()) {
  const hash = createHash('sha256')
    .update(fs.readFileSync(dir + file))
    .digest('hex')
  if (canonical.has(hash)) aliases.set(file, canonical.get(hash))
  else canonical.set(hash, file)
}
let catalog = fs.readFileSync('server/data/catalog.json', 'utf8')
const variants = JSON.parse(fs.readFileSync('server/data/variants.json'))
const stem = (file) => file.split('.')[0]
let saved = 0
for (const [copy, original] of aliases) {
  catalog = catalog.replaceAll('/feed/' + copy, '/feed/' + original)
  // Ключ оставляем: по нему сервер узнаёт адрес картинки из API.
  if (variants['/feed/' + original] && variants['/feed/' + copy])
    variants['/feed/' + copy] = variants['/feed/' + original]
  saved += fs.statSync(dir + copy).size
  fs.rmSync(dir + copy)
}
const inUse = new Set(Object.values(variants))
for (const file of fs.readdirSync('public/media/compact'))
  if (/^[a-f0-9]{16}-/.test(file) && !inUse.has(stem(file).split('-')[0])) {
    saved += fs.statSync('public/media/compact/' + file).size
    fs.rmSync('public/media/compact/' + file)
  }
fs.writeFileSync('server/data/catalog.json', catalog)
fs.writeFileSync('server/data/variants.json', JSON.stringify(variants, null, 2) + '\n')
console.log('Удалено копий:', aliases.size, 'освобождено МБ:', (saved / 1e6).toFixed(1))
