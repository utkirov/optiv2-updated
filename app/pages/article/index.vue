<script setup>
useTitle('Акции и новости', 'Aksiyalar va yangiliklar')
const { t } = useSite()
const route = useRoute()
const page = Number(route.query.page ?? 1)
if (!Number.isInteger(page) || page < 1 || page > 9999) throw createError({ statusCode: 404 })
const type = ref(route.query.type === 'news' ? 'news' : 'promo')
const { data, status } = await useCatalog(type.value + (page === 1 ? '' : page))
if (!data.value || page > Math.max(1, data.value.lastPage)) throw createError({ statusCode: 404 })
const { rows, more, busy, load, error } = useMore(data, type, page)
const sections = computed(() => [rows.value.filter((x) => !x.expired), rows.value.filter((x) => x.expired)])
const origin = useState('journal-origin', () => null)
function remember(id) {
  origin.value = { id, anchor: id, news: type.value === 'news', page }
}
</script>
<template>
  <div class="inside home-wrap journal">
    <BannerStrip page="news" />
    <div class="journal-heading">
      <h1>{{ $t('news.title') }}</h1>
      <div class="switch article-filter">
        <SiteLink to="/article" :aria-current="type === 'promo' ? 'page' : undefined">{{
          $t('news.sale')
        }}</SiteLink>
        <SiteLink to="/article?type=news" :aria-current="type === 'news' ? 'page' : undefined">{{
          $t('news.newsTitle')
        }}</SiteLink>
      </div>
    </div>
    <p v-if="status === 'pending' && !data">{{ $t('news.loading') }}</p>
    <template v-for="(items, archive) in sections" :key="archive">
      <h2 v-if="archive && items.length" class="archive-label">
        {{ t('Завершённые акции', 'Yakunlangan aksiyalar') }}
      </h2>
      <div v-if="items.length" class="tiles three" :class="{ past: archive }">
        <SiteLink
          class="surface story"
          v-for="(item, index) in items"
          :id="'post-' + item.id"
          @click="remember(item.id)"
          :key="item.id"
          :to="'/article/show/' + item.id + '-' + encodeURIComponent(item.slug || 'optikom')"
          ><div class="news-image">
            <img
              :src="item.poster"
              alt=""
              decoding="async"
              :loading="index === 0 && !archive ? 'eager' : 'lazy'"
            />
          </div>
          <small
            >{{ item.expired ? t('Завершена 30.09.2026', '30.09.2026 da tugagan') : item.date }}
            <span aria-hidden="true">↗</span></small
          >
          <div class="description" v-html="item.text"
        /></SiteLink>
      </div>
    </template>
    <p v-if="error" role="alert">{{ error }}</p>
    <button v-if="more" class="action" @click="load" :disabled="busy">
      {{ busy ? '…' : $t('news.more') }}
    </button>
    <PageNumbers :page="page" :total="data?.lastPage" :type="type" />
  </div>
</template>
