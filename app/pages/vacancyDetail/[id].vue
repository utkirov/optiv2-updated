<script setup>
definePageMeta({ validate: (route) => /^\d+$/.test(route.params.id) })
const { data } = await useCatalog('job' + useRoute().params.id)
if (!data.value?.id) throw createError({ statusCode: 404 })
useSeoMeta({ title: () => data.value?.name })
</script>
<template>
  <article class="inside home-wrap reading">
    <NuxtLink to="/vacancy">← {{ $t('vacancy.title') }}</NuxtLink>
    <h1>{{ data.name }}</h1>
    <a href="#inquiry" class="action">{{ $t('utils.respond') }}</a>
    <div class="prose" v-html="data.text" />
    <InquiryForm :job="Number(data.id)" />
  </article>
</template>
