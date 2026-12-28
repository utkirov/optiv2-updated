import sanitize from 'sanitize-html'
const plain = (text) =>
  sanitize(String(text || '').replace(/<br\s*\/?>|<\/p>|<\/li>/gi, '\n'), { allowedTags: [] })
    .replace(/&nbsp;|\u00a0/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim()
const months = [
  'января|yanvar',
  'февраля|fevral',
  'марта|mart',
  'апреля|aprel',
  'мая|may',
  'июня|iyun',
  'июля|iyul',
  'августа|avgust',
  'сентября|sentyabr|sentabr',
  'октября|oktyabr|oktabr',
  'ноября|noyabr',
  'декабря|dekabr',
]
const month = (m) => months.findIndex((x) => x.split('|').includes(m)) + 1
function valid(y, m, d) {
  const date = new Date(Date.UTC(+y, m - 1, +d))
  return date.getUTCFullYear() === +y && date.getUTCMonth() === m - 1 && date.getUTCDate() === +d
    ? date.toISOString().slice(0, 10)
    : ''
}
function dateIn(text) {
  const iso = text.match(/\b(20\d\d)-(\d\d)-(\d\d)(?=\b|T\d{2}:)/)
  if (iso) return valid(...iso.slice(1))
  const digits = text.match(/\b(\d{1,2})[./](\d{1,2})[./](20\d\d)\b/)
  if (digits) return valid(digits[3], digits[2], digits[1])
  const ru = text.match(/(?:^|\s)(\d{1,2})\s+([а-яё]+)\s+(20\d\d)/i)
  if (ru) return valid(ru[3], month(ru[2]), ru[1])
  const uz = text.match(/(20\d\d)[- ]*yil\s+(\d{1,2})[- ]+([a-z]+?)gacha/i)
  if (uz) return valid(uz[1], month(uz[3]), uz[2])
  return ''
}
export function period(row, now = Date.now()) {
  const explicit = [
    row.end_date,
    row.ends_at,
    row.endDate,
    row.date_end,
    row.validUntil,
    row.expires_at,
  ].find(Boolean)
  const copy = plain(row.text).toLowerCase().replace(/\s+/g, ' ')
  let end = dateIn(String(explicit || ''))
  if (!end && /акци|скидк|aksiya|chegirma/.test(copy)) {
    const last = copy.match(/(?:^|\s)(?:по|до)\s+(\d{1,2}(?:\s+[а-яё]+\s+|[./]\d{1,2}[./])20\d\d)/)
    if (last) end = dateIn(last[1])
    if (!end && /aksiy|chegirma/.test(copy))
      end = dateIn(copy.match(/20\d\d[- ]*yil\s+\d{1,2}[- ]+[a-z]+gacha/)?.[0] || '')
  }
  const cutoff = end ? Date.parse(end + 'T00:00:00+05:00') + 86400000 : Infinity
  return { ends: end.split('-').reverse().join('.'), expired: now >= cutoff }
}
export function service(row, lang) {
  const raw = String(row.price ?? '').trim()
  const value = raw.match(/^([\d \u00a0\u202f]+)(?:\s*(?:сум|so[‘’'ʻ]?m|uzs))*$/i)
  const amount = value ? Number(value[1].replace(/\s/g, '')) : null
  const text = String(row.text || '')
    .replaceAll('Первоночальная', 'Первоначальная')
    .replaceAll('каждое последующие', 'каждое последующее')
    .replace(
      /Ранее 10го дня подключения, замена производится бесплатно/i,
      'До 10-го дня с момента подключения замена бесплатна',
    )
    .replace(/(\d)Мбит\/[сc]/g, '$1 Мбит/с')
  return {
    ...row,
    text,
    amount,
    price: amount === null ? raw : amount.toLocaleString('ru-RU') + (lang === 'ru' ? ' сум' : ' so‘m'),
  }
}
export function summary(row) {
  return plain(row.text)
    .split('\n')
    .map((s) => s.replace(/^[•\s]+/, '').trim())
    .filter(
      (s) =>
        s.length < 100 &&
        /график|сменн|офис находится|доход|jadval|daromad|smena|kunduzgi|ish vaqti|офис расположен/i.test(
          s,
        ),
    )
    .slice(0, 2)
    .join(' · ')
}
