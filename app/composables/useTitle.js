import { isProductionHost, postedDate } from '#shared/seo.js'
import { tariffName } from '#shared/tariffs.js'
const summaries = {
  '/': [
    'Тарифы OptiPrime, подбор скорости и проверка адреса подключения в Ташкенте. Телевидение, видеоклуб и поддержка абонентов.',
    'Toshkentda OptiPrime tariflari, tezlik tanlash, ulanish manzilini tekshirish, televideniye va yordam.',
  ],
  '/internet': [
    'Сравните скорость интернета, стоимость и сроки оплаты OptiPrime в Ташкенте. Узнайте условия подключения и оставьте заявку.',
    'Toshkentdagi OptiPrime tezliklari, narxlari va to‘lov muddatlarini solishtiring. Ulanish shartlari va ariza.',
  ],
  '/coverage': [
    'Проверка подключения Optikom в Ташкенте по району и улице. Возможность подключения дома уточнит оператор.',
    'Toshkentda tuman va ko‘cha bo‘yicha Optikom qamrovini tekshiring. Operator uyingizga ulanish imkonini aniqlaydi.',
  ],
  '/tv': [
    'Каталог телеканалов Optikom и переход к просмотру на портале Optimedia.',
    'Optikom telekanallari ro‘yxati va Optimedia portalida tomosha qilish.',
  ],
  '/services': [
    'Цены и условия установки IPTV, прокладки кабеля, переноса оборудования и других услуг Optikom.',
    'IPTV o‘rnatish, kabel tortish, uskunani ko‘chirish va boshqa xizmatlar narxlari.',
  ],
  '/home': [
    'Умный дом в Ташкенте — Wi-Fi камеры TP-Link Tapo, розетки и голосовое управление. Уточните совместимость и запросите цену у Optikom.',
    'Aqlli uy qurilmalari va Optikom uy xizmatlari.',
  ],
  '/about': [
    'Компания Optikom, технологии оптической сети и команда провайдера.',
    'Optikom kompaniyasi, optik tarmoq texnologiyalari va jamoa.',
  ],
  '/contact': [
    'Адрес офиса Optikom в Ташкенте, телефон поддержки, электронная почта, форма обращения и карта.',
    'Optikom Toshkent ofisining manzili, telefon, elektron pochta, murojaat shakli va xarita.',
  ],
  '/corporate': [
    'Интернет для бизнеса в Ташкенте от 100 Мбит/с до 1 Гбит/с. Сравните конфигурации, выберите резервный канал и запросите расчёт для офиса.',
    'Tashkilotlar uchun internet, IP telefoniya, videokuzatuv va ofis tariflari.',
  ],
  '/article': [
    'Условия действующих предложений, публикации и уведомления провайдера Optikom.',
    'Optikom takliflari shartlari, yangiliklar va abonentlar uchun e’lonlar.',
  ],
  '/vacancy': [
    'Открытые вакансии Optikom, обязанности, требования и отправка резюме.',
    'Optikom bo‘sh ish o‘rinlari, vazifalar, talablar va rezyume yuborish.',
  ],
  '/documents': [
    'Просмотр и скачивание публичной оферты Optikom в формате PDF.',
    'Optikom ommaviy ofertasini PDF formatida ko‘rish va yuklab olish.',
  ],
  '/optimedia': [
    'Выберите фильм на вечер, откройте видеоклуб Optimedia из сети Optikom или сравните тарифы с телевидением в Ташкенте.',
    'Kechki tomosha uchun film tanlang, Optikom tarmog‘idan Optimedia videoklubini oching yoki TV bilan tariflarni solishtiring.',
  ],
  '/optimanCabinet': [
    'Проверка доступа в личный кабинет и ссылки на приложение My Optikom.',
    'Shaxsiy kabinetga kirishni tekshirish va My Optikom ilovasini yuklash.',
  ],
}
export function useTitle(ru, uz, detail = null, catalog = null) {
  const route = useRoute(),
    { t, locale } = useSite()
  const root = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
  const preview = useState('is-preview-host', () => !isProductionHost(useRequestURL().hostname))
  useHead(() => {
    const row = detail?.value
    const path =
      row?.slug && route.path.includes('/article/show/')
        ? '/article/show/' + row.id + '-' + encodeURIComponent(row.slug)
        : route.path.replace(/^\/uz(?=\/|$)/, '').replace(/\/$/, '') || '/'
    const isStory = path.startsWith('/article/show/')
    const isService = path.startsWith('/service/')
    const isJob = path.startsWith('/vacancyDetail/')
    const news = path === '/article' && route.query.type === 'news'
    const query = new URLSearchParams()
    if (news) query.set('type', 'news')
    const page = ['/article', '/tv'].includes(path) ? Number(route.query.page || 1) : 1
    if (page > 1) query.set('page', String(page))
    const suffix = query.size ? '?' + query : ''
    const url = (lang) =>
      root + (lang === 'uz' ? '/uz' : '') + (lang === 'uz' && path === '/' ? '' : path) + suffix
    const canonical = url(locale.value)
    const label = row?.name || (news ? t('Новости', 'Yangiliklar') : t(ru, uz))
    const stamp = isStory ? row?.date?.split(' ')[0] : ''
    const pageLabel = page > 1 ? t('Страница ', 'Sahifa ') + page : ''
    const subject = isService
      ? label + t(' в Ташкенте', ' · Toshkent')
      : isStory && /^TP-Link XC220-G3v$/i.test(label)
        ? t('Роутер ', 'Router ') + label
        : isJob
          ? t('Вакансия — ', 'Vakansiya — ') + label
          : label
    const suffixTitle = [stamp, pageLabel, 'Optikom'].filter(Boolean).join(' · ')
    const budget = 66 - suffixTitle.length
    const concise =
      subject.length > budget
        ? subject
            .slice(0, budget - 1)
            .replace(/\s+\S*$/, '')
            .replace(/[,.:–— -]+$/, '') + '…'
        : subject
    const title = concise + ' · ' + suffixTitle
    const plain = String(row?.text || '')
      .replace(/<[^>]*>|&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
    const summary =
      plain.replace(/^(Уважаемые абоненты|Hurmatli abonentlar)[!.]?\s*/iu, '') ||
      summaries[path]?.[+(locale.value === 'uz')] ||
      title
    const context = [isService ? label : '', stamp, news ? t('Новости', 'Yangiliklar') : '', pageLabel]
      .filter(Boolean)
      .join(' · ')
    const excerpt = context ? context + ' — ' + summary : summary
    const detailText =
      excerpt.length < 65
        ? excerpt +
          t(
            ' Узнайте условия и обратитесь за консультацией в Optikom в Ташкенте.',
            ' Shartlarni bilish uchun Toshkentdagi Optikom bilan bog‘laning.',
          )
        : excerpt
    const description =
      detailText.length > 160 ? detailText.slice(0, 157).replace(/\s+\S*$/, '') + '…' : detailText
    const image = new URL(
      row?.poster || (path === '/optimedia' ? '/media/promo7.webp' : '/media/home-devices.webp'),
      root,
    ).href
    const noindex = preview.value || path === '/optimanCabinet'
    const org = {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': root + '/#organization',
      name: 'Optikom',
      url: root,
      logo: root + '/media/optikom.svg',
      telephone: '+998787770001',
      email: 'info@optikom.uz',
      image: root + '/media/home-devices.webp',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Сергелийский район, квартал 7, дом 33, офис 20',
        addressLocality: 'Ташкент',
        addressCountry: 'UZ',
      },
      areaServed: { '@type': 'City', name: 'Ташкент' },
      sameAs: [
        'https://t.me/optikomuz',
        'https://www.instagram.com/optikom.uz/',
        'https://www.facebook.com/optikom.uz',
      ],
    }
    const graph = [org]
    if (path === '/')
      graph.push({
        '@type': 'WebSite',
        '@id': root + '/#website',
        url: root + '/',
        name: 'Optikom',
        publisher: { '@id': org['@id'] },
      })
    const offers = (catalog?.value?.plans || [])
      .filter((plan) => Number(plan.price) > 0)
      .map((plan) => ({
        '@type': 'Offer',
        name: tariffName(plan),
        priceCurrency: 'UZS',
        price: Number(plan.price),
        url: canonical,
      }))
    if (
      isService ||
      ['/internet', '/optimedia', '/tv', '/services', '/home', '/coverage', '/corporate'].includes(path)
    )
      graph.push({
        '@type': 'Service',
        name: label,
        description,
        url: canonical,
        provider: { '@id': org['@id'] },
        ...(path === '/internet' && offers.length ? { offers } : {}),
        ...(isService && Number.isFinite(row?.amount)
          ? { offers: { '@type': 'Offer', priceCurrency: 'UZS', price: row.amount, url: canonical } }
          : {}),
        areaServed: { '@type': 'City', name: 'Tashkent' },
      })
    if (path === '/contact' || path === '/about')
      graph.push({
        '@type': path === '/contact' ? 'ContactPage' : 'AboutPage',
        name: label,
        url: canonical,
        about: { '@id': org['@id'] },
      })
    if (path === '/documents')
      graph.push({
        '@type': 'DigitalDocument',
        name: label,
        url: root + '/docs/publichnaya-oferta.pdf',
        inLanguage: 'ru',
        encodingFormat: 'application/pdf',
      })
    if (path === '/article' || path === '/vacancy')
      graph.push({ '@type': 'CollectionPage', name: label, url: canonical })
    if (path !== '/') {
      const parts = [[t('Главная', 'Bosh sahifa'), root + (locale.value === 'uz' ? '/uz' : '/')]]
      if (isService)
        parts.push([t('Услуги', 'Xizmatlar'), url(locale.value).split('/service/')[0] + '/services'])
      if (isJob || isStory)
        parts.push([
          isJob ? t('Вакансии', 'Vakansiyalar') : t('Публикации', 'Maqolalar'),
          root + (locale.value === 'uz' ? '/uz' : '') + (isJob ? '/vacancy' : '/article'),
        ])
      parts.push([label, canonical])
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: parts.map(([name, item], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item,
        })),
      })
    }
    if (isStory && row) {
      const date = row.date?.match(/^(\d\d)\.(\d\d)\.(\d{4})/)
      graph.push({
        '@type': 'Article',
        headline: label,
        image,
        mainEntityOfPage: canonical,
        author: org,
        publisher: org,
        datePublished: date ? date[3] + '-' + date[2] + '-' + date[1] : undefined,
      })
    }
    const posted = isJob && postedDate(row)
    if (posted && plain)
      graph.push({
        '@type': 'JobPosting',
        title: label,
        description: row.text,
        hiringOrganization: { '@type': 'Organization', name: 'Optikom', sameAs: root + '/' },
        datePosted: posted,
        jobLocation: { '@type': 'Place', address: org.address },
        url: canonical,
      })
    const og = {
      title,
      description,
      url: canonical,
      image,
      type: isStory ? 'article' : 'website',
      locale: locale.value === 'uz' ? 'uz_UZ' : 'ru_UZ',
      site_name: 'Optikom',
    }
    return {
      title,
      meta: [
        { name: 'description', content: description },
        { name: 'robots', content: noindex ? 'noindex,follow' : 'index,follow' },
        { name: 'twitter:card', content: 'summary_large_image' },
        ...Object.entries(og).map(([key, content]) => ({ property: 'og:' + key, content })),
      ],
      link: [
        { rel: 'canonical', href: canonical },
        ...['ru-UZ', 'uz-UZ', 'x-default'].map((hreflang) => ({
          rel: 'alternate',
          hreflang,
          href: url(hreflang.slice(0, 2)),
        })),
      ],
      script: [
        {
          key: 'schema',
          type: 'application/ld+json',
          innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(
            /</g,
            '\\u003c',
          ),
        },
      ],
    }
  })
}
