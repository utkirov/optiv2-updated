<script setup>
definePageMeta({ validate: (route) => /^\d+$/.test(route.params.id) })
const { data, error } = await useCatalog('story' + useRoute().params.id)
if (!data.value?.id) throw catalogError(error.value)
const route = useRoute()
const { localPath, t } = useSite()
const origin = useState('journal-origin', () => null)
const from = origin.value?.id === data.value.id ? origin.value : null
const news = from?.news ?? data.value.group === 'news'
const back =
  '/article' +
  (news ? '?type=news' : '') +
  (from?.page > 1 ? (news ? '&' : '?') + 'page=' + from.page : '') +
  (from?.anchor ? '#post-' + from.anchor : '')
const article = data.value
const target = localPath('/article/show/' + article.id + '-' + encodeURIComponent(article.slug || 'optikom'))
const requested = import.meta.server ? useRequestURL().pathname : route.path
if (
  requested !== target &&
  (import.meta.server || (requested !== decodeURI(target) && requested !== encodeURI(target)))
)
  await navigateTo({ path: target, query: route.query }, { redirectCode: 301, replace: true })
useTitle('Публикация', 'Maqola', data)
</script>
<template>
  <article class="inside home-wrap story-detail" :class="{ notice: news }">
    <BannerStrip page="newsDetail" />
    <SiteLink class="return-link" :to="back"
      >← {{ news ? t('Новости', 'Yangiliklar') : t('Акции', 'Aksiyalar') }}</SiteLink
    >
    <div class="spread" :class="{ 'no-photo': !data.poster }">
      <div>
        <time>{{ data.date?.slice(0, 10) }}</time>
        <h1>{{ data.name }}</h1>
        <strong class="ended" v-if="data.expired">{{
          t('Акция завершилась ' + data.ends, 'Aksiya ' + data.ends + ' da tugagan')
        }}</strong>
      </div>
      <img v-if="data.poster" :src="data.cover || data.poster" alt="" decoding="async" />
    </div>
    <div class="reader">
      <div class="prose" v-html="data.text" />
      <aside>
        <h2>{{ t('Читайте также', 'Yana o‘qing') }}</h2>
        <SiteLink
          v-for="x in data.related"
          :key="x.id"
          :to="'/article/show/' + x.id + '-' + encodeURIComponent(x.slug || 'optikom')"
          @click="origin = { ...from, id: x.id, news, page: from?.page || 1 }"
          ><small>{{ x.date }}</small
          >{{ x.name }} ↗</SiteLink
        >
        <SiteLink to="/internet">{{ t('Действующие тарифы', 'Amaldagi tariflar') }} →</SiteLink>
      </aside>
    </div>
  </article>
</template>
