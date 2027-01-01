import { isProductionHost } from '#shared/seo.js'
export default defineNuxtPlugin(() => {
  const { gtmId, gaId } = useRuntimeConfig().public
  if (!isProductionHost(location.hostname)) return
  window.dataLayer = window.dataLayer || []
  const load = (path, id) => {
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/' + path + '?id=' + encodeURIComponent(id)
    document.head.appendChild(script)
  }
  if (/^GTM-[A-Z0-9]+$/.test(gtmId || '')) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    load('gtm.js', gtmId)
  }
  // В контейнере GTM настроен другой счётчик GA4, поэтому основной подключаем отдельно, как на старом сайте.
  if (!/^G-[A-Z0-9]+$/.test(gaId || '')) return
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', gaId)
  load('gtag/js', gaId)
  document.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('a[href^="tel:"]')) trackEvent('phone_click')
  })
})
