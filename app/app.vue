<script setup>
const { locale } = useI18n()
const route = useRoute()
useHead({htmlAttrs:{lang:locale}})
const pageKey = route => [route.path,route.query.type,route.query.page].join('|')
</script>
<template>
  <NuxtLayout><NuxtPage :page-key="pageKey" /></NuxtLayout>
</template>
