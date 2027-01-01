const sections = new Map(
  [
    'internet',
    'tv',
    'coverage',
    'about',
    'contact',
    'corporate',
    'services',
    'home',
    'documents',
    'vacancy',
    'article',
    'optimedia',
    'optiman',
    'optimanCabinet',
  ].map((path) => [path.toLowerCase(), path]),
)

export function isProductionHost(hostname) {
  return hostname.toLowerCase() === 'optikom.uz'
}
export function legacyRedirect(pathname) {
  if (!pathname.startsWith('/') || pathname.startsWith('//')) return null
  let target = pathname.replace(/^\/ru(?=\/|$)/i, '') || '/'
  if (target.startsWith('//')) return null
  const locale = target.match(/^\/uz(?=\/|$)/i) ? '/uz' : ''
  const path = target.slice(locale.length) || '/'
  if (/^\/article\/show\/22-a-router-bepul\/?$/i.test(path)) target = locale + '/article'
  else {
    const section = sections.get(path.replace(/^\/|\/$/g, '').toLowerCase())
    if (section) target = locale + '/' + section
  }
  return target !== pathname ? target : null
}
