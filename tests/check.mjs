import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { readFileSync } from 'node:fs'
import { setTimeout as delay } from 'node:timers/promises'
import { periods, tariffPrice, tariffSpeed } from '../shared/tariffs.js'
import { formatPhone } from '../app/utils/contact.js'
import { legacyRedirect, isProductionHost, postedDate } from '../shared/seo.js'
assert.equal(legacyRedirect('/ru/INTERNET'), '/internet')
assert.equal(legacyRedirect('/ru/article/show/22-a-router-bepul'), '/article')
assert.equal(legacyRedirect('/article/show/30-my-Optikom'), null)
assert.equal(legacyRedirect('/ru//example.com'), null)
assert.equal(postedDate({ created_at: '2026-12-01T09:00:00Z' }), '2026-12-01')
assert.equal(postedDate({ date: '05.11.2026 10:00' }), '2026-11-05')
assert.equal(postedDate({ id: 5 }), '')
assert.equal(isProductionHost('optikom.uz'), true)
assert.equal(isProductionHost('optikom-sable.vercel.app'), false)

assert.deepEqual(
  periods.map((months) => tariffPrice(185000, months)),
  [185000, 175750, 157250, 129500],
)
assert.equal(tariffPrice(185000, 12, true), 1554000)
assert.throws(() => tariffPrice(185000, 2), RangeError)
assert.equal(tariffSpeed({ fulltime: true, speed: 100 }), 100)
assert.equal(tariffSpeed({ night_speed: 200, daytime_speed: 100 }), '200 / 100')
assert.equal(formatPhone('+998(00)-000-00-00'), '+998 00 000 00 00')
assert.equal(formatPhone(''), '')

const db = JSON.parse(readFileSync('server/data/catalog.json', 'utf8'))
const posts = []
const { period, service } = await import('../server/data/editorial.js')
assert.equal(service({ price: "100000 сум сум so'm" }, 'uz').price, '100\u00a0000 so‘m')
assert.equal(service({ price: '30 000 сум сум' }, 'ru').price, '30\u00a0000 сум')
assert.equal(
  period({ text: 'Акция действует до 24 февраля 2025 года' }, Date.UTC(2025, 1, 24, 19)).expired,
  true,
)
assert.equal(period({ text: 'Aksiya 2027 yil 5 maygacha' }, Date.UTC(2027, 4, 5, 18)).expired, false)
assert.equal(period({ end_date: '2030-04-09' }).ends, '09.04.2030')
assert.equal(period({ text: '02.05.2024' }).expired, false)
assert.equal(period({ ends_at: '2030-01-01T09:30:00+05:00' }).ends, '01.01.2030')
assert.equal(period({ end_date: '2030-02-30' }).ends, '')
const plans = JSON.parse(readFileSync('server/data/home.json', 'utf8')).plans
const stub = createServer(async (req, res) => {
  let text = ''
  for await (const chunk of req) text += chunk.toString()
  if (req.method === 'POST') posts.push({ path: req.url, text })
  res.setHeader('content-type', 'application/json')
  if (req.url === '/web/new/tariffs')
    return res.end(JSON.stringify({ code: 200, data: { list: [{ name: 'OptiPrime', tariffs: plans }] } }))
  if (req.method === 'POST' && text.includes('simulate-failure'))
    return res.end(JSON.stringify({ code: 422, success: false }))
  res.end(JSON.stringify({ code: 200, data: null }))
})
stub.listen(0, '127.0.0.1')
await once(stub, 'listening')
const port = process.env.TEST_PORT || 44219,
  base = 'http://127.0.0.1:' + port
const child = spawn(process.execPath, ['.output/server/index.mjs'], {
  windowsHide: true,
  env: {
    ...process.env,
    HOST: '127.0.0.1',
    PORT: String(port),
    NUXT_API_BASE: 'http://127.0.0.1:' + stub.address().port,
    NUXT_PUBLIC_SUBMIT_FORMS: 'true',
    NUXT_LIVE_CATALOG: 'true',
  },
  stdio: 'inherit',
})
let b
try {
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(base)
      break
    } catch {
      await delay(150)
    }
  }
  const invalid = await fetch(base + '/api/request?kind=plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: base },
    body: JSON.stringify({
      name: 'Mock',
      phone: '+998901234567',
      tariff_name: 'OptiPrime 1',
      period: 1,
      price: 1,
      daytime_speed: 100,
    }),
  })
  assert.equal(invalid.status, 409)
  assert.equal(posts.length, 0)
  const ask = (headers = {}, extra = {}) =>
    fetch(base + '/api/request?kind=help', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: base, ...headers },
      body: JSON.stringify({ name: 'Mock', phone: '+998901234567', message: 'x', ...extra }),
    })
  assert.equal((await ask({ Origin: 'https://example.com' })).status, 403)
  assert.equal((await ask({ Origin: '' })).status, 403)
  // Бот заполнил скрытое поле: отвечаем успехом, но оператору не отправляем.
  assert.equal((await ask({}, { contact_topic: 'spam' })).status, 200)
  assert.equal(posts.length, 0)
  const visitor = { 'X-Forwarded-For': '198.51.100.7' }
  for (let i = 0; i < 10; i++) assert.equal((await ask(visitor)).status, 200)
  const blocked = await ask(visitor)
  assert.equal(blocked.status, 429)
  assert(Number(blocked.headers.get('retry-after')) > 0)
  assert.equal((await ask({ 'X-Forwarded-For': '198.51.100.8' })).status, 200)
  const resume = new FormData()
  for (const [k, v] of Object.entries({ name: 'Mock', phone: '+998901234567', vacancy_id: '9' }))
    resume.append(k, v)
  resume.append('files', new Blob(['not a pdf']), 'resume.pdf')
  assert.equal(
    (await fetch(base + '/api/request?kind=job', { method: 'POST', headers: { Origin: base }, body: resume }))
      .status,
    422,
  )
  posts.length = 0
  const front = await fetch(base)
  for (const name of ['content-security-policy', 'x-content-type-options', 'strict-transport-security'])
    assert(front.headers.get(name), name)
  assert.equal(front.headers.get('x-powered-by'), null)
  console.log('Request protection passed')
  for (const [old, target] of [
    ['/ru', '/'],
    ['/ru/INTERNET?from=old', '/internet?from=old'],
    ['/article/show/22-a-router-bepul', '/article'],
    ['/ru/article/show/22-a-router-bepul', '/article'],
    ['/UZ/INTERNET', '/uz/internet'],
  ]) {
    const res = await fetch(base + old, { redirect: 'manual' })
    assert.equal(res.status, 301, old)
    assert.equal(res.headers.get('location'), target, old)
  }
  const frontHtml = await front.text()
  assert.equal(front.headers.get('x-robots-tag'), 'noindex, follow')
  assert(frontHtml.includes('name="robots" content="noindex,follow"'))
  assert(frontHtml.includes('Интернет-провайдер Optikom в Ташкенте'))
  for (const path of ['/', '/internet']) {
    const html = await (await fetch(base + path)).text()
    for (const price of ['185 000', '210 000', '550 000', '1 200 000'])
      assert(html.includes(price), path + ' ' + price)
  }
  const internetHtml = await (await fetch(base + '/internet')).text()
  assert(internetHtml.includes('href="/uz/internet"'))
  const uzHtml = await (await fetch(base + '/uz/internet')).text()
  assert(uzHtml.includes('href="/internet"'))
  const seo = JSON.parse(
    internetHtml.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1],
  )
  assert.equal(seo['@graph'].find((x) => x['@type'] === 'Service').offers.length, 5)
  assert(seo['@graph'].find((x) => Array.isArray(x['@type']) && x['@type'].includes('Organization')).address)
  const coverageHtml = await (await fetch(base + '/coverage')).text()
  assert(!coverageHtml.includes('github.com/akbartus'))
  assert(coverageHtml.includes('/atlas/NOTICE.txt'))
  const notice = await (await fetch(base + '/atlas/NOTICE.txt')).text()
  assert(notice.includes('GeoJSON-Uzbekistan') && notice.includes('GPL-3.0'))
  const corporate = await (await fetch(base + '/corporate')).text()
  assert(corporate.includes('href="https://business.optikom.uz/"'))
  assert(!corporate.includes('href="https://business.optikom.uz/ru"'))
  const about = await (await fetch(base + '/about')).text()
  assert(about.includes('Инженер-проектировщик') && !/Инженер проектировщик|IT отдела/.test(about))
  const role = await (await fetch(base + '/vacancyDetail/5')).text()
  assert(role.includes('6/1, дневная смена') && !role.includes('дневка'))
  console.log('Pre-launch SEO assertions passed')

  const urls = [
    '/',
    '/tv',
    '/coverage',
    '/internet',
    '/about',
    '/article',
    '/services',
    '/service/1',
    '/service/7',
    '/home',
    '/documents',
    '/contact',
    '/vacancy',
    '/corporate',
    '/optimedia',
    '/optimanCabinet',
    '/article/show/51-tapo',
    '/vacancyDetail/9',
  ]
  for (const lang of ['ru', 'uz']) {
    const entries = Object.entries(db)
      .filter(([k]) => /^(news|promo)\d*-/.test(k) && k.endsWith(lang))
      .flatMap(([, v]) => v.list)
    const paths = [
      ...urls,
      ...entries.map((i) => '/article/show/' + i.id + '-' + encodeURIComponent(i.slug || 'optikom')),
      ...db['vacancy-' + lang].list.map((j) => '/vacancyDetail/' + j.id),
    ]
    for (const path of paths) {
      const res = await fetch(base + (lang === 'uz' ? '/uz' : '') + path)
      assert.equal(res.status, 200, path)
      const text = await res.text()
      assert(text.includes('lang="' + lang + '"'), lang + ' ' + path)
      assert(text.includes('<main ') && text.includes('<footer>'), path)
    }
    console.log(lang, paths.length, 'SSR requests passed')
  }
  for (const prefix of ['', '/uz']) {
    const old = await fetch(base + prefix + '/optiman', { redirect: 'manual' })
    assert.equal(old.status, 301)
    assert.equal(old.headers.get('location'), prefix + '/optimedia')
  }
  assert.equal((await fetch(base + '/bad-url')).status, 404)
  assert.equal((await fetch(base + '/ref=mf', { redirect: 'manual' })).status, 302)
  assert.equal((await fetch(base + '/docs/publichnaya-oferta.pdf')).status, 200)
  const map = await (await fetch(base + '/sitemap.xml')).text()
  const urlsInMap = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replaceAll('&amp;', '&'))
  assert(urlsInMap.length >= 120)
  assert.equal(new Set(urlsInMap).size, urlsInMap.length)
  for (const link of urlsInMap) {
    const url = new URL(link)
    const res = await fetch(base + url.pathname + url.search, { redirect: 'manual' })
    assert.equal(res.status, 200, link)
    const html = await res.text()
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, link)
    assert(
      html.includes('rel="canonical" href="' + link.replaceAll('&', '&amp;') + '"') ||
        html.includes('rel="canonical" href="' + link + '"'),
      link,
    )
    for (const key of [
      'name="description"',
      'application/ld+json',
      'hreflang="uz-UZ"',
      'hreflang="ru-UZ"',
      'property="og:image"',
    ])
      assert(html.includes(key), link + key)
  }
  const wrong = await fetch(base + '/article/show/51-example', { redirect: 'manual' })
  assert.equal(wrong.status, 301)
  assert.equal(wrong.headers.get('location'), '/article/show/51-tapo')
  console.log('Sitemap and SEO verified', urlsInMap.length)
  b = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' })
  const issues = []
  const policy = await b.newPage()
  policy.on('console', (m) => {
    if (m.text().includes('Content Security Policy')) issues.push(policy.url() + ' ' + m.text())
  })
  for (const path of ['/', '/documents', '/contact', '/tv', '/coverage'])
    await policy.goto(base + path, { waitUntil: 'load' })
  await policy.close()
  for (const width of [390, 1440]) {
    const p = await b.newPage({ viewport: { width, height: 920 }, reducedMotion: 'reduce' })
    p.setDefaultTimeout(6000)
    p.on('pageerror', (e) => issues.push(e.message))
    p.on('console', (m) => {
      if (m.text().includes('Hydration')) issues.push(p.url() + ' ' + m.text())
    })
    await p.route('https://**/*', (r) =>
      r.request().url().endsWith('/check')
        ? r.fulfill({
            json: { data: { optiMan: false } },
            headers: { 'access-control-allow-origin': '*' },
          })
        : r.abort(),
    )
    const go = async (path) => {
      await p.goto(base + path, { waitUntil: 'domcontentloaded' })
      await p.waitForTimeout(180)
    }
    const click = async (s) => p.locator(s).first().click()
    const fill = async (s, v) => p.locator(s).first().fill(v)
    const personal = async (s) => {
      await fill(s + ' input[name=name], ' + s + ' input[name=person]', 'Test Person')
      await fill(s + ' input[type=tel]', '901234567')
    }
    for (const path of urls) {
      await go(path)
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path)
    }
    await go('/')
    await p.locator('.deck .dot').nth(1).click()
    await p.waitForSelector('.ad h2')
    await click('.deck .dot')
    await click('.service-route button')
    await p.waitForSelector('dialog[open] .serviceInfo')
    await p.keyboard.press('Escape')
    await click('.quiz .btn')
    for (let i = 0; i < 3; i++) await click('dialog .option')
    await click('dialog .step .btn')
    await click('.faq summary')
    assert.equal(await p.locator('.faq details[open]').count(), 1)
    await click('.help .btn')
    await personal('dialog')
    await fill('dialog textarea', 'simulate-failure')
    await click('dialog form .btn')
    await p.waitForSelector('dialog [role=alert]')
    assert.equal(await p.locator('dialog textarea').inputValue(), 'simulate-failure')
    await fill('dialog textarea', 'Help')
    await click('dialog form .btn')
    await p.waitForSelector('dialog [role=status]')
    assert.equal(JSON.parse(posts.at(-1).text).message, 'Help')
    await p.keyboard.press('Escape')
    await click('.districts button')
    await p.locator('dialog select').last().selectOption({ index: 1 })
    await fill('.fields input', '1')
    await p.locator('.fields input').last().fill('23')
    await personal('dialog')
    await click('dialog form .btn')
    await p.waitForSelector('dialog [role=status]')
    assert.equal(JSON.parse(posts.at(-1).text).flat, '23')
    await p.keyboard.press('Escape')
    await p.locator('.duration-picker button').last().click()
    await click('.districts button')
    await p.keyboard.press('Escape')
    await p.waitForTimeout(170)
    assert.equal(await p.locator('.duration-picker button').last().getAttribute('aria-pressed'), 'true')
    await click('.theme')
    await click('.lang')
    await p.waitForFunction(() => document.documentElement.lang === 'uz')
    await p.reload()
    await p.waitForFunction(
      () => document.documentElement.lang === 'uz' && document.documentElement.dataset.theme === 'dark',
    )
    await p.waitForSelector('.duration-picker button:last-child[aria-pressed="true"]:enabled')
    await click('.lang')
    await p.waitForFunction(() => document.documentElement.lang === 'ru')
    await p.waitForSelector('.duration-picker button:last-child[aria-pressed="true"]:enabled')
    await p.locator('.choices button').last().click()
    assert.equal(await p.locator('.choices button').last().getAttribute('aria-pressed'), 'true')
    await click('.order .btn')
    await p.locator('.periods button').last().click()
    await personal('dialog')
    await click('dialog form .btn')
    await p.waitForSelector('dialog [role=status]')
    assert.equal(JSON.parse(posts.at(-1).text).period, 12)
    assert.equal(JSON.parse(posts.at(-1).text).tariff_name, 'OptiPrime 5')
    await go('/coverage')
    await p.waitForSelector('.atlas .available')
    assert.equal(await p.locator('.atlas .available').count(), 8)
    await p.locator('.atlas .available').first().press('Enter')
    await p.waitForFunction(() => document.querySelector('.address-picker select').value === '7')
    await p.locator('.address-picker select').first().selectOption({ index: 1 })
    const street = p.locator('.address-picker select').last()
    await street.selectOption({ index: 1 })
    const chosen = await street.inputValue()
    assert(chosen)
    assert.equal(await p.locator('dialog select').last().inputValue(), chosen)
    assert.equal(await p.locator('.fields input').last().getAttribute('required'), '')
    await p.locator('.fields input').last().fill('23')
    await fill('.fields input', '1')
    await personal('dialog')
    await click('dialog form .btn')
    await p.waitForSelector('dialog [role=status]')
    assert.equal(JSON.parse(posts.at(-1).text).street, chosen)
    assert.equal(JSON.parse(posts.at(-1).text).flat, '23')
    assert.equal(JSON.parse(posts.at(-1).text).phone, '+998(90)-123-45-67')
    await go('/contact')
    await personal('.inquiry')
    await fill('textarea', 'Test message')
    await click('.inquiry button')
    await p.waitForSelector('.inquiry [role=status]')
    assert.equal(JSON.parse(posts.at(-1).text).message, 'Test message')
    await go('/vacancyDetail/9')
    await personal('.inquiry')
    await p.setInputFiles('input[type=file]', [
      { name: 'test.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 test') },
    ])
    await click('.inquiry button')
    await p.waitForSelector('.inquiry [role=status]')
    assert(posts.at(-1).text.includes('name="vacancy_id"'))
    assert(
      posts.at(-1).text.includes('test.pdf') &&
        posts.at(-1).text.includes('name="files"') &&
        posts.at(-1).text.includes('name="file"'),
    )
    for (const url of ['/internet', '/corporate']) {
      await go(url)
      await personal('.inquiry')
      await fill('.inquiry textarea', 'Support')
      await click('.inquiry button')
      await p.waitForSelector('.inquiry [role=status]')
      assert.equal(JSON.parse(posts.at(-1).text).message, 'Support')
      await click('.inquiry [role=status] button')
      assert.equal(await p.locator('.inquiry input[type=tel]').inputValue(), '')
    }
    await go('/internet')
    await p.locator('.choices button').nth(1).click()
    await p.locator('.duration-picker button').nth(2).click()
    await click('.order .btn')
    assert.equal(await p.locator('dialog .periods button').nth(2).getAttribute('aria-pressed'), 'true')
    await personal('dialog')
    await click('dialog form .btn')
    await p.waitForSelector('dialog [role=status]')
    const quote = JSON.parse(posts.at(-1).text)
    assert.equal(quote.period, 6)
    assert.equal(quote.price, 157250)
    assert.equal(quote.daytime_speed, '200 / 100')
    await go('/tv')
    assert.equal(await p.locator('.channels a').first().getAttribute('href'), 'https://optimedia.uz/')
    await p.locator('.station-search input').fill('Дом кино')
    await p.waitForFunction(() => document.querySelectorAll('.channels article').length === 1)
    await p.locator('.station-search input').fill('')
    if (width === 390) {
      await click('.burger')
      await p.keyboard.press('Tab')
      assert(await p.evaluate(() => document.activeElement.closest('#menu') !== null))
      await p.keyboard.press('Escape')
      assert(await p.evaluate(() => document.activeElement.classList.contains('burger')))
    }
    if (width === 390) await click('.burger')
    await click('header nav a[href="/optimedia"]')
    await p.waitForURL('**/optimedia')
    const title = await p.locator('.now-playing').innerText()
    await click('.next-film')
    assert.notEqual(await p.locator('.now-playing').innerText(), title)
    await click('.media-access')
    await p.waitForSelector('.media-feedback')
    await go('/tv')
    for (let i = 0; i < 4; i++) {
      await click('.switch button')
      await p.waitForFunction(
        (n) => document.querySelectorAll('.channels article').length === n,
        Math.min((i + 2) * 18, 78),
      )
    }
    await go('/article')
    await p.locator('.switch a').last().click()
    await p.waitForSelector('.inside>.action')
    for (let i = 0; i < 5; i++) {
      await click('.inside>.action')
      await p.waitForFunction(
        (n) => document.querySelectorAll('.story').length === n,
        Math.min((i + 2) * 6, 35),
      )
    }
    await click('.story')
    await p.waitForURL('**/article/show/**')
    await click('.return-link')
    await p.waitForURL('**/article?type=news#post-*')
    await p.waitForFunction(() => document.querySelectorAll('.story').length === 35)
    await go('/article?type=news&page=2')
    await click('.story')
    await p.waitForURL('**/article/show/**')
    await click('.return-link')
    await p.waitForURL('**/article?type=news&page=2#post-*')
    await go('/article')
    await click('.past .story')
    await p.waitForSelector('.ended')
    await go('/services')
    await p.locator('.extra .service-icon').nth(9).waitFor({ state: 'attached' })
    await click('.chooser button:nth-child(2)')
    await p.waitForURL('**/services?group=tv#service-list')
    await p.waitForFunction(() => document.querySelectorAll('.extra').length === 2)
    assert.equal(await p.locator('.extra').count(), 2)
    await click('.extra h3 a')
    await p.locator('.unit-picker input').press('ArrowRight')
    assert.match(await p.locator('.unit-picker output').innerText(), /120.000/)
    await click('.service-cost .action')
    await p.waitForSelector('#inquiry textarea')
    assert.match(await p.locator('textarea').inputValue(), /IPTV/)
    await go('/services?group=install')
    await click('#item-3 h3 a')
    await p.locator('.unit-picker input').press('End')
    assert.match(await p.locator('.unit-picker output').innerText(), /500.000/)
    await click('.service-page .return-link')
    await p.waitForURL('**/services?group=install#item-3')
    await click('#item-10 h3 a')
    await fill('.move-to input', 'Test Street 17')
    await click('.controls .action')
    await p.waitForSelector('#inquiry textarea')
    assert.match(await p.locator('textarea').inputValue(), /Test Street 17/)
    assert(!p.url().includes('Street'))
    await go('/service/7')
    await click('.gear-selector a:last-child')
    await p.waitForURL('**/service/9')
    await p.locator('.speed-face b').filter({ hasText: '500' }).waitFor()
    await go('/tv?plan=1#packages')
    await p.waitForSelector('#packages')
    assert.match(await p.locator('#packages b').innerText(), /160/)
    await click('.chooser button:nth-child(3)')
    await p.waitForFunction(() => document.querySelectorAll('.channels article').length >= 6)
    assert.match(await p.locator('.channels').innerText(), /Eurosport/)
    await click('.clear-search')
    await p.locator('.clear-search').waitFor({ state: 'detached' })
    assert.equal(await p.locator('.chooser button').first().getAttribute('aria-pressed'), 'true')
    await go('/corporate')
    await click('.office-config .chooser button:nth-child(4)')
    await p.locator('.office-config input[type=range]').press('End')
    await click('.office-config input[type=checkbox]')
    assert.match(await p.locator('.estimate strong').innerText(), /10.800.000/)
    await click('.office-config .action')
    await p.waitForSelector('textarea')
    assert.match(await p.locator('textarea').inputValue(), /резервный/)
    await go('/home')
    await click('.device-notes .switch button:last-child')
    await click('.device-request .action')
    await p.waitForSelector('textarea')
    assert.match(await p.locator('textarea').inputValue(), /Tapo/)
    await go('/uz/bad-url')
    assert.equal(await p.locator('html').getAttribute('lang'), 'uz')
    assert.equal(await p.locator('.action').getAttribute('href'), '/uz')
    await go('/')
    await click('.cab')
    await p.waitForURL('**/optimanCabinet')
    console.log('Browser passed', width)
    await p.close()
  }
  const tab = await b.newPage({ reducedMotion: 'reduce' })
  await tab.clock.install()
  await tab.route('https://**/*', (r) => r.abort())
  await tab.route('**/api/catalog?*', async (r) => {
    const response = await r.fetch()
    const json = await response.json()
    if (json.plans) json.plans[0].price = 187654
    await r.fulfill({ json })
  })
  await tab.goto(base)
  await tab.waitForTimeout(500)
  await tab.clock.fastForward(61000)
  await tab
    .locator('.read-price')
    .filter({ hasText: /187.654/ })
    .waitFor({ state: 'attached', timeout: 5000 })
  console.log('Background price refresh passed')
  await tab.close()
  assert.deepEqual(issues, [])
  // Зависший API не должен задерживать страницы.
  const frozen = createServer(() => {})
  frozen.listen(0, '127.0.0.1')
  await once(frozen, 'listening')
  const slowPort = Number(port) + 1
  const slow = spawn(process.execPath, ['.output/server/index.mjs'], {
    windowsHide: true,
    env: {
      ...process.env,
      HOST: '127.0.0.1',
      PORT: String(slowPort),
      NUXT_API_BASE: 'http://127.0.0.1:' + frozen.address().port,
      NUXT_LIVE_CATALOG: 'true',
    },
    stdio: 'inherit',
  })
  try {
    const slowBase = 'http://127.0.0.1:' + slowPort
    for (let i = 0; i < 50; i++) {
      try {
        await fetch(slowBase + '/robots.txt')
        break
      } catch {
        await delay(150)
      }
    }
    for (const [path, limit] of [
      ['/tv', 4500],
      ['/', 1500],
      ['/article', 1500],
      ['/vacancy', 1500],
    ]) {
      const began = Date.now()
      const response = await fetch(slowBase + path)
      await response.text()
      const spent = Date.now() - began
      assert.equal(response.status, 200, path)
      assert(spent < limit, path + ' ' + spent + ' ms')
      console.log('Frozen API', path, spent, 'ms')
    }
  } finally {
    slow.kill()
    frozen.closeAllConnections()
    frozen.close()
  }
  console.log('Verified', posts.length, 'requests to local mock')
} finally {
  if (b) await b.close()
  child.kill()
  stub.close()
}
