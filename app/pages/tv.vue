<script setup>
useTitle('IP-телевидение', 'IP televideniye')
const { t } = useSite()
const route=useRoute()
const page=Number(route.query.page??1)
if(!Number.isInteger(page)||page<1||page>9999)throw createError({statusCode:404})
const type=ref('tv')
const {data,status}=await useCatalog(type.value+(page===1?'':page))
if(!data.value || page>Math.max(1,data.value.lastPage))throw createError({statusCode:404})
const {rows,more,busy,load,error}=useMore(data,type,page)
</script>
<template>
  <div class="inside home-wrap">
    <BannerStrip page="tv" />
    <h1>{{ $t('tv.title') }}</h1>
    <p class="section-note">{{t('Для просмотра каналов откройте портал Optimedia. Состав пакета зависит от тарифа.','Kanallarni Optimedia portalida tomosha qiling. Kanallar to‘plami tarifga bog‘liq.')}}</p>
    <div class="channels">
      <article class="surface" v-for="channel in rows" :key="channel.id">
        <a href="https://optimedia.uz/" style="display:block" :aria-label="channel.name+' · '+t('Перейти в Optimedia','Optimedia portaliga o‘tish')" >
          <img :src="channel.image" alt="" loading="lazy" /><b>{{ channel.name }}</b>
        </a>
      </article>
    </div>
    <p role="alert" v-if="error">{{ error }}</p>
    <div class="switch">
      <button v-if="more" :disabled="busy" @click="load">
        {{ busy ? '…' : t('Показать ещё', 'Yana ko‘rsatish') }}</button
      ><a href="https://optimedia.uz/">{{ t('Открыть Optimedia', 'Optimedia’ni ochish') }} ↗</a>
    </div>
    <PageNumbers :page="page" :total="data?.lastPage" :type="type"/>
  </div>
</template>
