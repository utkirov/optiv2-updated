export default defineCachedEventHandler(
  async (event) => {
    const base = useRuntimeConfig(event).public.siteUrl.replace(/\/$/, '')
    const paths = new Set([
      '/',
      '/internet',
      '/optimedia',
      '/tv',
      '/coverage',
      '/about',
      '/contact',
      '/corporate',
      '/services',
      '/home',
      '/documents',
      '/vacancy',
      '/article',
    ])
    const read = (kind) => event.$fetch('/api/catalog', { query: { kind, lang: 'ru' } })
    const [jobs, tv, services] = await Promise.all([read('vacancy'), read('tv'), read('services')])
    for (const service of services.list) paths.add('/service/' + service.id)
    for (const job of jobs.list) paths.add('/vacancyDetail/' + job.id)
    for (let page = 2; page <= tv.lastPage; page++) paths.add('/tv?page=' + page)
    for (const type of ['promo', 'news']) {
      let last = 1
      for (let page = 1; page <= last; page++) {
        const group = await read(type + (page === 1 ? '' : page))
        last = group.lastPage
        const params = new URLSearchParams()
        if (type === 'news') params.set('type', 'news')
        if (page > 1) params.set('page', String(page))
        if (params.size) paths.add('/article?' + params)
        for (const item of group.list)
          paths.add('/article/show/' + item.id + '-' + encodeURIComponent(item.slug || 'optikom'))
      }
    }
    setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
    const urls = [...paths].flatMap((path) => [path, path === '/' ? '/uz' : '/uz' + path])
    return (
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.map((path) => '<url><loc>' + (base + path).replaceAll('&', '&amp;') + '</loc></url>').join('') +
      '</urlset>'
    )
  },
  { maxAge: 1800 },
)
