import { isProductionHost, legacyRedirect } from '#shared/seo.js'
export default defineEventHandler((event) => {
  const url = getRequestURL(event)
  if (!isProductionHost(url.hostname)) setResponseHeader(event, 'X-Robots-Tag', 'noindex, follow')
  if (!['GET', 'HEAD'].includes(event.method)) return
  const target = legacyRedirect(url.pathname)
  if (target) return sendRedirect(event, target + url.search, 301)
})
