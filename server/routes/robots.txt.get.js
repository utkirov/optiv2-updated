export default defineEventHandler((event) => {
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return (
    'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ' +
    useRuntimeConfig(event).public.siteUrl.replace(/\/$/, '') +
    '/sitemap.xml\n'
  )
})
