<script setup>
const { t } = useSite()
defineProps({ brief: Boolean })
const icons = ['internet', 'home', 'camera', 'television', 'phone', 'media', 'rack', 'tools']
const items = computed(() => [
  [t('Интернет', 'Internet'), '/internet'],
  [t('Умный дом', 'Aqlli uy'), '/home'],
  [t('Безопасность', 'Xavfsizlik'), '/article/show/51-tapo'],
  [t('IP-телевидение', 'IP televideniye'), '/tv'],
  [t('IP-телефония', 'IP telefoniya'), '/contact?service=IP-' + t('телефония', 'telefoniya') + '#inquiry'],
  [t('Медиапортал', 'Mediaportal'), '/optimedia'],
  ['Co-location', '/contact?service=Co-location#inquiry'],
  [t('Монтаж', 'Montaj'), '/service/6'],
])
</script>
<template>
  <section>
    <h2>{{ t('Услуги Optikom', 'Optikom xizmatlari') }}</h2>
    <div class="tiles">
      <SiteLink
        v-for="i in brief ? [4, 6, 2, 8] : [1, 2, 3, 4, 5, 6, 7, 8]"
        :key="i"
        class="surface tile"
        :to="items[i - 1][1]"
        ><ServiceIcon :name="icons[i - 1]" /><b>{{ items[i - 1][0] }}</b></SiteLink
      >
    </div>
    <div v-if="brief" class="switch">
      <SiteLink to="/services">{{ t('Больше сервисов', 'Boshqa xizmatlar') }} →</SiteLink>
    </div>
  </section>
</template>
