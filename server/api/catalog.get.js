import { createHash } from 'node:crypto'
import variants from '../data/variants.json'
import { period, service, summary } from '../data/editorial'
import store from '../data/catalog.json'
import home from '../data/home.json'
import sanitize from 'sanitize-html'

// Editorial fallbacks are scoped to known archive records. Never replace a supplied Uzbek translation.
const archiveUz = {
  24: '<p>Hurmatli abonentlar!</p><p>Sergeli 8 hududida magistral kabel uzilgani sababli Sergeli 8, Sergeli 8a va Yangi Sergeli mavzelarida internet va IPTV xizmatlari ishlamayapti. Avariya brigadasi kabelni tiklamoqda. Barcha xizmatlar kun davomida tiklanadi.</p><p>Noqulaylik uchun uzr so‘raymiz va tushunganingiz uchun rahmat. Optikom ma’muriyati.</p>',
  25: '<p>Hurmatli Optikom abonentlari!</p><p>Tarmoqni modernizatsiya qilish ishlari tufayli 2024-yil 12-yanvar kuni soat 01:00 dan 06:00 gacha internet va IPTV xizmatlari qisqa muddatga yoki to‘liq uzilishi mumkin.</p><p>Tushunganingiz uchun rahmat!</p>',
}
const rolesUz = {
  5: [
    'Aloqa liniyasi ustasi',
    '<p><strong>Vazifalar</strong></p><p>Abonentlarni internetga ulash, ularga xizmat ko‘rsatish va nosozliklarni bartaraf etish.</p><p><strong>Talablar</strong></p><p>Router va boshqa qurilmalarni sozlash, elektr asboblari bilan ishlash, rus va o‘zbek tillarini bilish. Sohada tajriba ma’qul.</p><p>Kunduzgi ish jadvali 6/1. Ofis Sergeli tumanida.</p>',
  ],
  6: [
    'Texnik yordam operatori',
    '<p>Texnik yordam markazida tungi smena.</p><p><strong>Vazifalar</strong></p><p>Kiruvchi qo‘ng‘iroqlarga javob berish va abonentlarga texnik maslahat berish.</p><p><strong>Majburiy talablar</strong></p><p>Rus va o‘zbek tillarida ravon va savodli so‘zlashish, tarmoq texnologiyalari va internet aloqasi asoslarini bilish, kamida bir yillik tajriba va kompyuterda ishlash ko‘nikmalari.</p><p>Smenali ish vaqti 19:00 dan 09:00 gacha.</p>',
  ],
}
const html = (s) =>
  sanitize(String(s || ''), {
    allowedTags: [
      'p',
      'b',
      'strong',
      'em',
      'i',
      'u',
      'br',
      'ul',
      'ol',
      'li',
      'h2',
      'h3',
      'h4',
      'span',
      'a',
      'blockquote',
      'table',
      'thead',
      'tbody',
      'tr',
      'td',
      'th',
    ],
    allowedAttributes: { a: ['href', 'title'] },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  })
const secure = (s) =>
  String(s || '')
    .replace(/^media\//, '/media/')
    .replace(/^http:\/\/admin\.optikom\.uz\/+/, 'https://admin.optikom.uz/')
function normalize(row) {
  if (!row) return row
  const result = { ...row }
  for (const field of ['poster', 'icon', 'image']) if (row[field]) result[field] = secure(row[field])
  if (row.poster) {
    // Static thumbnails are only used for matching content-addressed CMS URLs.
    const url = result.poster.replace(/^https:\/\//, 'http://')
    const hash = createHash('sha1').update(url).digest('hex').slice(0, 16)
    const local =
      variants[url] ||
      (/\/Articles\/[a-f0-9]{20,}\./i.test(url) &&
        variants['/feed/' + hash + '.' + url.split('.').pop().toLowerCase()])
    if (local) {
      result.thumb = '/media/compact/' + local + '-480.webp'
      result.cover = '/media/compact/' + local + '-900.webp'
    }
  }
  if (row.text) result.text = html(row.text)
  if (row.name === null && row.text)
    result.name = sanitize(row.text.split('</p>')[0], { allowedTags: [] }).slice(0, 145)
  return result
}
// Only public GET responses are shared, never forms or network access checks.
const slugs = new Map()
for (const [key, group] of Object.entries(store))
  if (/^(promo|news)\d*-ru$/.test(key))
    for (const item of group.list) slugs.set(item.id, item.slug || 'optikom')
function archiveTitle(row, lang) {
  if (
    !/^(Уважаемые абоненты|Hurmatli abonentlar|Внимание[! .]*тех|Технические работы|Texnik ishlar)/i.test(
      row.name || '',
    )
  )
    return row.name
  const body = (row.text || '').replace(/<[^>]+>/g, ' ')
  const uz = lang === 'uz'
  if (/авари|обрыв|uzilish|avariya/i.test(body))
    return uz ? 'Tarmoqdagi uzilish haqida xabar' : 'Перебои в работе сети Optikom'
  if (/модерниз|moderniz|технически[ех]|texnik ish|обновляем сеть/i.test(body))
    return uz ? 'Optikom tarmog‘ida texnik ishlar' : 'Технические работы в сети Optikom'
  return row.name
}
const cache = new Map()
const pending = new Map()
async function readPublic(base, path, query, headers) {
  const id = JSON.stringify([base, path, query, headers])
  const old = cache.get(id)
  if (old && Date.now() - old.time < 45000) return { data: old.data, source: 'cache' }
  if (!pending.has(id)) {
    const request = $fetch(base + '/web/' + path, { query, headers, timeout: 6000, retry: 0 })
      .then((res) => {
        if (Number(res?.code) === 404) throw createError({ statusCode: 404 })
        if (res?.data == null || Number(res.code) >= 400) throw Error()
        cache.delete(id)
        if (cache.size >= 256) cache.delete(cache.keys().next().value)
        cache.set(id, { data: res.data, time: Date.now() })
        return { data: res.data, source: 'live' }
      })
      .catch((err) => {
        if (err.statusCode === 404 || err.response?.status === 404) {
          cache.delete(id)
          return { data: null, source: 'missing' }
        }
        if (old && Date.now() - old.time < 3600000) return { data: old.data, source: 'stale' }
        return { data: null, source: 'fallback' }
      })
      .finally(() => pending.delete(id))
    pending.set(id, request)
  }
  // Refresh slow public listings in the background. Revalidate prices, details and addresses before use.
  if (
    old &&
    Date.now() - old.time < 120000 &&
    ['getEmployeeList', 'getBanners', 'tv/getList', 'getArticleList'].includes(path)
  )
    return { data: old.data, source: 'cache' }
  return pending.get(id)
}
export default defineEventHandler(async (event) => {
  const q = getQuery(event),
    lang = q.lang === 'uz' ? 'uz' : 'ru',
    key = String(q.kind || '')
  const config = useRuntimeConfig(event)
  const match = key.match(/^(story|job|tv|promo|news|street)([1-9]\d{0,7})?$/)
  const kind = match?.[1] || key,
    n = Number(match?.[2] || 1)
  const routes = {
    team: 'getEmployeeList',
    services: 'getAdditionalService',
    tv: 'tv/getList',
    news: 'getArticleList',
    promo: 'getArticleList',
    vacancy: 'getVacancyList',
    job: 'getVacancyDetail',
    story: 'getArticleDetail/id=' + n,
    street: 'addresses/getStreets',
    home: 'new/tariffs',
    packages: 'new/tariffs',
    bannernewsDetail: 'getBanners',
    bannernews: 'getBanners',
    bannerinternet: 'getBanners',
    bannerabout: 'getBanners',
    bannercorporates: 'getBanners',
    bannerservice: 'getBanners',
    bannertv: 'getBanners',
  }
  if (!Object.hasOwn(routes, kind)) throw createError({ statusCode: 404 })
  const live = String(config.liveCatalog) === 'true'
  const sources = new Set()
  setResponseHeader(event, 'Cache-Control', 'no-store')
  async function read(path, query = {}, headers = {}) {
    const { data, source } = live
      ? await readPublic(config.apiBase, path, query, { lang, ...headers })
      : { data: null, source: 'fallback' }
    sources.add(source)
    setResponseHeader(event, 'X-Optikom-Source', [...sources].sort().join(', '))
    if (source === 'missing' && ['job', 'story'].includes(kind)) throw createError({ statusCode: 404 })
    return data
  }
  if (kind === 'packages') {
    const data = await read(routes.packages)
    const plans = data?.list?.find((x) => x.name === 'OptiPrime')?.tariffs
    return { plans: (Array.isArray(plans) ? plans : home.plans).map(({ name, tv }) => ({ name, tv })) }
  }
  if (kind === 'home') {
    const [prices, films, ads, areas] = await Promise.all([
      read(routes.home),
      read('getOptimedia'),
      read('getBanners', { lang }, { page: 'home' }),
      read('addresses/getDistricts', { city_id: 1 }),
    ])
    const plans = prices?.list?.find((p) => p.name === 'OptiPrime')?.tariffs
    return {
      plans: Array.isArray(plans) ? plans : home.plans,
      backup: sources.has('fallback') || sources.has('stale'),
      films: (Array.isArray(films) ? films : home.films).map(normalize),
      ads: (Array.isArray(ads) ? ads : home.ads).map((a) => ({
        ...normalize(a),
        url: (a.url || '#coverage').replace(/^https?:\/\/optikom\.uz\//, '/'),
      })),
      districts: Array.isArray(areas?.[0])
        ? areas[0].map((d) => ({ ...d, uz: home.districts.find((v) => v.id === d.id)?.uz || d.name }))
        : home.districts,
    }
  }
  if (kind === 'street') {
    const streets = await read(routes.street, { district_id: n })
    return streets?.[0]?.map((x) => x.name) || home.streets[n] || []
  }
  const headers = {},
    query = { lang }
  if (kind === 'news' || kind === 'promo') headers.type = kind
  if (['tv', 'news', 'promo'].includes(kind)) query.page = n
  if (kind === 'job') headers['vacancy-id'] = String(n)
  if (kind.startsWith('banner')) headers.page = kind.slice(6)
  const fetched = await read(routes[kind], query, headers)
  const result = fetched || store[key + '-' + lang] || store[key + '-ru']
  if (kind.startsWith('banner') && !result) return []
  if (!result) throw createError({ statusCode: 404, statusMessage: 'Not found' })
  if (kind === 'services') return { ...result, list: result.list.map((x) => service(normalize(x), lang)) }
  if (['job', 'vacancy'].includes(kind)) {
    const localize = (job) => {
      const role = lang === 'uz' && rolesUz[job.id]
      const ref = store['job' + job.id + '-uz']
      if (!role || job.name !== ref?.name) return normalize(job)
      return normalize({
        ...job,
        name: role[0],
        text: job.text && job.text === ref.text ? role[1] : job.text,
      })
    }
    if (kind === 'job') return localize(result)
    return {
      ...result,
      list: await Promise.all(
        result.list.map(async (x) => {
          const job = localize(x)
          const details = x.text
            ? x
            : fetched
              ? await read(routes.job, { lang }, { 'vacancy-id': String(x.id) })
              : store['job' + x.id + '-' + lang]
          return { ...job, note: details?.id === x.id ? summary(localize(details)) : '' }
        }),
      ),
    }
  }
  if (kind === 'story') {
    if (!result.id) throw createError({ statusCode: 404 })
    if (!slugs.has(n) && !result.slug) {
      const groups = await Promise.all(
        ['promo', 'news'].map((type) => read(routes[type], { lang: 'ru', page: 1 }, { type })),
      )
      for (const group of groups)
        for (const item of group?.list || []) slugs.set(item.id, item.slug || 'optikom')
    }
    const detail = normalize(result)
    if (lang === 'uz' && archiveUz[n] && !detail.text?.replace(/<[^>]+>|&nbsp;/g, '').trim())
      detail.text = archiveUz[n]
    const group = store['promo-' + lang]?.list.some((x) => x.id === n) ? 'promo' : 'news'
    const related = (store[group + '-' + lang]?.list || [])
      .filter((x) => x.id !== n && x.id !== 23)
      .slice(0, 2)
      .map((x) => ({
        id: x.id,
        slug: x.slug,
        name: sanitize(x.text.split('</p>')[0], { allowedTags: [] }).trim(),
        date: x.date,
      }))
    const { expired, ends } = period(detail)
    return {
      ...detail,
      name: (expired ? (lang === 'ru' ? 'Архив · ' : 'Arxiv · ') : '') + archiveTitle(detail, lang),
      expired,
      ends,
      related,
      group,
      slug: result.slug || slugs.get(n) || 'optikom',
    }
  }
  if (kind === 'news' || kind === 'promo')
    for (const item of result?.list || []) slugs.set(item.id, item.slug || 'optikom')
  if (kind === 'promo' && result?.list)
    return {
      ...result,
      list: await Promise.all(
        result.list.map(async (x) => {
          const known = period(x)
          const extra = known.ends
            ? null
            : fetched
              ? await read('getArticleDetail/id=' + x.id, { lang })
              : store['story' + x.id + '-' + lang]
          const range = known.ends ? known : period({ ...x, ...extra })
          const parts = sanitize((x.text || '').replace(/<\/p>|<br\s*\/?>/gi, '\n'), { allowedTags: [] })
            .replace(/&nbsp;/gi, ' ')
            .replace(/&amp;/gi, '&')
            .replace(/&quot;/gi, '"')
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean)
          const headline = x.name || parts.shift()
          const summary = parts.filter((s) => s !== headline).join(' ')
          return {
            ...normalize(x),
            ...range,
            headline,
            summary: summary.length > 154 ? summary.slice(0, 151).replace(/\s+\S*$/, '') + '…' : summary,
          }
        }),
      ),
    }
  if (Array.isArray(result)) return result.map(normalize)
  if (result.list) return { ...result, list: result.list.map(normalize) }
  return normalize(result)
})
