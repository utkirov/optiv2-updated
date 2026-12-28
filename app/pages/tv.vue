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
const query=ref('')
const searchRows=shallowRef(null)
const searching=ref(false)
const failed=ref(false)
const needle=computed(()=>query.value.trim().toLowerCase())
const shown=computed(()=>needle.value?(searchRows.value||rows.value).filter(c=>c.name.toLowerCase().includes(needle.value)):rows.value)
const lang=useI18n().locale.value
async function getChannels(){
 if(searchRows.value||searching.value)return
 searching.value=true
 failed.value=false
 try{
 const list=await Promise.all(Array.from({length:data.value.lastPage},(_,i)=> i+1===page?data.value:$fetch('/api/catalog',{query:{lang,kind:i===0?'tv':'tv'+(i+1)}})))
 searchRows.value=list.flatMap(group=>group.list)
 }catch{failed.value=true}finally{searching.value=false}
}
watch(needle,q=>{if(q)getChannels()})
watch(data,()=>{searchRows.value=null;if(needle.value)getChannels()})
const posters=[4,1,8,0,7,10,2,6,3,5,9]
</script>
<template>
  <div class="inside home-wrap cinema-page">
    <BannerStrip page="tv" />
    <section class="cinema-hero">
    <div class="filmwall" aria-hidden="true">
      <img v-for="i in posters" :key="i" :src="'/media/poster'+i+(i===10?'.jfif':'.webp')" alt=""/>
    </div>
    <div class="cinema-copy">
    <img src="/media/optimedia.svg" alt="Optimedia"/>
    <h1>{{ $t('tv.title') }}</h1>
    <p class="section-note">{{t('Для просмотра каналов откройте портал Optimedia. Состав пакета зависит от тарифа.','Kanallarni Optimedia portalida tomosha qiling. Kanallar to‘plami tarifga bog‘liq.')}}</p>
    <a class="action" href="https://optimedia.uz/">{{t('Открыть Optimedia','Optimedia’ni ochish')}} ↗</a>
    </div></section>
    <div class="channel-tools"><h2>{{t('Телеканалы','Telekanallar')}} <small>{{data.total}}</small></h2>
    <label class="station-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" v-model="query" :aria-label="t('Найти канал','Kanal qidirish')" :placeholder="t('Найти канал','Kanal qidirish')"/></label></div>
    <p role="status" v-if="searching">{{t('Поиск…','Qidirilmoqda…')}}</p>
    <button class="action" v-else-if="failed && needle" @click="getChannels">{{t('Повторить поиск','Qayta qidirish')}}</button>
    <p v-else-if="!shown.length" role="status">{{t('Канал не найден. Попробуйте другое название.','Kanal topilmadi. Boshqa nomni kiriting.')}}</p>
    <div class="channels">
      <article class="surface" v-for="channel in shown" :key="channel.id">
        <a href="https://optimedia.uz/" style="display:block" :aria-label="channel.name+' · '+t('Перейти в Optimedia','Optimedia portaliga o‘tish')" >
          <img :src="channel.image" alt="" loading="lazy" /><b>{{ channel.name }}</b>
        </a>
      </article>
    </div>
    <p role="alert" v-if="error">{{ error }}</p>
    <div class="switch">
      <button v-if="more && !needle" :disabled="busy" @click="load">
        {{ busy ? '…' : t('Показать ещё', 'Yana ko‘rsatish') }}</button
      ><a href="https://optimedia.uz/">{{ t('Открыть Optimedia', 'Optimedia’ni ochish') }} ↗</a>
    </div>
    <PageNumbers v-if="!needle" :page="page" :total="data?.lastPage" :type="type"/>
  </div>
</template>
