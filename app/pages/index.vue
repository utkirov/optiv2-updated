<script setup>
useTitle('Интернет и телевидение в Ташкенте', 'Toshkentda internet va televideniye')
const { data } = await useCatalog('home')
onMounted(() => {
  if (navigator.connection?.saveData) return
  const path = location.pathname.startsWith('/uz') ? '/uz' : ''
  const idle = window.requestIdleCallback?.bind(window) || ((fn) => setTimeout(fn, 500))
  idle(() => {
    if (location.pathname !== (path || '/')) return
    for (const page of ['/tv', '/internet', '/article']) preloadRouteComponents(path + page)
  })
})
</script>
<template><HomeLanding v-if="data" :catalog="data" /></template>
