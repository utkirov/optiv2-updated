<script setup>
definePageMeta({ validate: (route) => /^\d+$/.test(route.params.id) })
const { data } = await useCatalog('story' + useRoute().params.id)
if (!data.value?.id) throw createError({ statusCode: 404 })
const route=useRoute()
const {localPath}=useSite()
const article=data.value
const target=localPath('/article/show/'+article.id+'-'+encodeURIComponent(article.slug||'optikom'))
const requested=import.meta.server ? useRequestURL().pathname : route.path
if(requested!==target && (import.meta.server || (requested!==decodeURI(target) && requested!==encodeURI(target)))) await navigateTo({path:target,query:route.query},{redirectCode:301,replace:true})
useTitle('Публикация','Maqola',data)
</script>
<template>
  <article class="inside home-wrap reading story-detail">
    <BannerStrip page="newsDetail" /><SiteLink to="/article">← {{ $t('news.title') }}</SiteLink>
    <p class="news-date" v-if="data.date">{{data.date}}</p><h1>{{ data.name }}</h1>
    <img v-if="data.poster" :src="data.poster" :alt="data.name" />
    <div class="prose" v-if="data.text" v-html="data.text" />

  </article>
</template>


