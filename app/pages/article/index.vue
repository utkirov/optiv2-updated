<script setup>
useTitle('Акции и новости', 'Aksiyalar va yangiliklar')
const { t } = useSite()
const route=useRoute()
const page=Number(route.query.page??1)
if(!Number.isInteger(page)||page<1||page>9999)throw createError({statusCode:404})
const type=ref(route.query.type==='news'?'news':'promo')
const {data,status}=await useCatalog(type.value+(page===1?'':page))
if(!data.value || page>Math.max(1,data.value.lastPage))throw createError({statusCode:404})
const {rows,more,busy,load,error}=useMore(data,type,page)
</script>
<template>
  <div class="inside home-wrap journal">
    <BannerStrip page="news" />
    <div class="journal-heading"><h1>{{ $t('news.title') }}</h1>
    <div class="switch article-filter">
      <SiteLink to="/article" :aria-current="type==='promo'?'page':undefined">{{ $t('news.sale') }}</SiteLink>
      <SiteLink to="/article?type=news" :aria-current="type==='news'?'page':undefined">{{ $t('news.newsTitle') }}</SiteLink>
    </div>
    </div><p v-if="status === 'pending' && !data">{{ $t('news.loading') }}</p>
    <div v-else class="tiles three">
      <SiteLink
        class="surface story"
        v-for="item in rows"
        :key="item.id"
        :to="'/article/show/' + item.id + '-' + encodeURIComponent(item.slug || 'optikom')"
        ><div class="news-image"><img :src="item.poster" alt="" loading="lazy" /></div><small>{{ item.date }} <span aria-hidden="true">↗</span></small>
        <div class="description" v-html="item.text"
      /></SiteLink>
    </div>
    <p v-if="error" role="alert">{{ error }}</p>
    <button v-if="more" class="action" @click="load" :disabled="busy">
      {{ busy ? '…' : $t('news.more') }}
    </button>
    <PageNumbers :page="page" :total="data?.lastPage" :type="type"/>
  </div>
</template>
