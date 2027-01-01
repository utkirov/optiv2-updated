<script setup>
const { locale } = useI18n()
useHead({
  htmlAttrs: { lang: locale },
  link: ['latin', 'cyrillic'].map((set) => ({
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    crossorigin: '',
    href: '/media/onest-' + set + '-wght-normal.woff2',
  })),
})
const pageKey = (route) => [route.path, route.query.type, route.query.page].join('|')
</script>
<template>
  <NuxtLoadingIndicator color="#5952fa" :height="3" :throttle="90" /><NuxtLayout
    ><NuxtPage :page-key="pageKey"
  /></NuxtLayout>
</template>
