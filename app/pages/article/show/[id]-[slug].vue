<script setup>
definePageMeta({ validate: (route) => /^\d+$/.test(route.params.id) })
const { data } = await useCatalog('story' + useRoute().params.id)
if (!data.value?.id) throw createError({ statusCode: 404 })
useSeoMeta({ title: () => data.value?.name, ogImage: data.value.poster })
</script>
<template>
  <article class="inside home-wrap reading">
    <BannerStrip page="newsDetail" /><NuxtLink to="/article">← {{ $t('news.title') }}</NuxtLink>
    <h1>{{ data.name }}</h1>
    <img v-if="data.poster" :src="data.poster" :alt="data.name" />
    <div class="prose" v-if="data.text" v-html="data.text" />
    <p v-else>{{ data.date }}</p>
  </article>
</template>
