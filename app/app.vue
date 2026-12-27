<script setup>
const { locale, setLocale } = useI18n()
const saved = useCookie('optikom-lang', { maxAge: 31536000, sameSite: 'lax' })
if (['ru', 'uz'].includes(saved.value) && saved.value !== locale.value) await setLocale(saved.value)
watch(locale, (v) => (saved.value = v))
useHead({ htmlAttrs: { lang: locale } })
</script>
<template>
  <NuxtLayout><NuxtPage :page-key="(route) => route.path + '-' + locale" /></NuxtLayout>
</template>
