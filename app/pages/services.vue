<script setup>
const { t } = useSite()
useTitle('Дополнительные услуги', 'Qo‘shimcha xizmatlar')
const { data } = await useCatalog('services')
function price(s) {
  const n = String(s).match(/^\d+/)
  return n ? Number(n[0]).toLocaleString('ru-RU') + t(' сум', ' so‘m') : s
}
</script>
<template>
  <div class="inside home-wrap">
    <BannerStrip page="service" />
    <h1>{{ $t('service.additional') }}</h1>
    <div class="tiles three">
      <article class="surface extra" v-for="item in data?.list" :key="item.id">
        <img v-if="item.icon" :src="item.icon" width="52" height="52" alt="" />
        <h3>{{ item.name }}</h3>
        <div class="description" v-html="item.text?.replaceAll('Первоночальная','Первоначальная').replaceAll('каждое последующие','каждое последующее')"  />
        <b>{{ price(item.price) }}</b>
        <SiteLink class="ask-service" :to="'/contact?service='+encodeURIComponent(item.name)+'#inquiry'">{{t('Уточнить условия','Shartlarni bilish')}} <span aria-hidden="true">→</span></SiteLink>
      </article>
    </div>
    <SiteLink to="/contact" class="action">{{
      t('Связаться с оператором', 'Operator bilan bog‘lanish')
    }}</SiteLink>
  </div>
</template>
