<script setup>
const { locale } = useI18n()
const route = useRoute()
useHead({htmlAttrs:{lang:locale}})
const pageKey = route => [route.path,route.query.type,route.query.page].join('|')
</script>
<template>
  <NuxtLoadingIndicator color="#5952fa" :height="3" :throttle="90"/><NuxtLayout><NuxtPage :page-key="pageKey" /></NuxtLayout>
</template>
