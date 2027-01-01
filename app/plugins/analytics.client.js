import { isProductionHost } from '#shared/seo.js'
export default defineNuxtPlugin(() => {
  const id = useRuntimeConfig().public.gtmId
  if (!isProductionHost(location.hostname) || !/^GTM-[A-Z0-9]+$/.test(id || '')) return
  window.dataLayer = window.dataLayer || []
  if (!document.getElementById('optikom-gtm')) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    const script = document.createElement('script')
    script.id = 'optikom-gtm'
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(id)
    document.head.appendChild(script)
  }
  document.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('a[href^="tel:"]'))
      window.dataLayer.push({ event: 'phone_click' })
  })
})
