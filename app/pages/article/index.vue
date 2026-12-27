<script setup>
useTitle('Акции и новости', 'Aksiyalar va yangiliklar')
const { t } = useSite()
const type = ref('promo')
const { data, status } = await useCatalog(type)
const { rows, more, busy, load, error } = useMore(data, type)
</script>
<template>
  <div class="inside home-wrap">
    <BannerStrip page="news" />
    <h1>{{ $t('news.title') }}</h1>
    <div class="switch">
      <button @click="type = 'promo'" :aria-pressed="type === 'promo'">{{ $t('news.sale') }}</button
      ><button @click="type = 'news'" :aria-pressed="type === 'news'">{{ $t('news.newsTitle') }}</button>
    </div>
    <p v-if="status === 'pending' && !data">{{ $t('news.loading') }}</p>
    <div v-else class="tiles three">
      <NuxtLink
        class="surface story"
        v-for="item in rows"
        :key="item.id"
        :to="'/article/show/' + item.id + '-' + encodeURIComponent(item.slug || 'optikom')"
        ><img :src="item.poster" alt="" loading="lazy" /><small>{{ item.date }}</small>
        <div class="description" v-html="item.text"
      /></NuxtLink>
    </div>
    <p v-if="error" role="alert">{{ error }}</p>
    <button v-if="more" class="action" @click="load" :disabled="busy">
      {{ busy ? '…' : $t('news.more') }}
    </button>
  </div>
</template>
