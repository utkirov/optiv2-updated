<script setup>
useTitle('Интернет и телевидение в Ташкенте', 'Toshkentda internet va televideniye')
const { data } = await useCatalog('home')
useHead({
  link: [
    ['/media/home-devices.webp', '(min-width: 741px)'],
    ['/media/home-devices-small.webp', '(max-width: 740px)'],
  ].map(([href, media]) => ({ rel: 'preload', as: 'image', href, media, fetchpriority: 'high' })),
})
onMounted(() => {
  if (navigator.connection?.saveData) return
  const path = location.pathname.startsWith('/uz') ? '/uz' : ''
  const idle = window.requestIdleCallback?.bind(window) || ((fn) => setTimeout(fn, 500))
  idle(
    () => {
      if (location.pathname !== (path || '/')) return
      for (const page of ['/tv', '/internet', '/article', '/services']) {
        preloadRouteComponents(path + page)
        if (page !== '/internet') warmCatalog(page, path ? 'uz' : 'ru')
      }
    },
    { timeout: 250 },
  )
})
</script>
<template><HomeLanding v-if="data" :catalog="data" /></template>
