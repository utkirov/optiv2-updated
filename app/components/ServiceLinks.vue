<script setup>
const { t } = useSite()
defineProps({ brief: Boolean })
const items = computed(() => [
  [t('Интернет', 'Internet'), '/internet'],
  [t('Умный дом', 'Aqlli uy'), '/home'],
  [t('Безопасность', 'Xavfsizlik'), '/article/show/51-tapo'],
  [t('IP-телевидение', 'IP televideniye'), '/tv'],
  [t('IP-телефония', 'IP telefoniya'), '/services'],
  [t('Медиапортал', 'Mediaportal'), 'https://optimedia.uz/'],
  ['Co-location', '/contact'],
  [t('Монтаж', 'Montaj'), '/services'],
])
</script>
<template>
  <section>
    <h2>{{ t('Услуги Optikom', 'Optikom xizmatlari') }}</h2>
    <div class="tiles">
      <NuxtLink
        v-for="i in brief ? [4, 6, 2, 8] : [1, 2, 3, 4, 5, 6, 7, 8]"
        :key="i"
        class="surface tile"
        :to="items[i - 1][1]"
        ><img :src="'/media/service-' + i + (i === 7 ? '.png' : '.webp')" width="64" alt="" /><b>{{
          items[i - 1][0]
        }}</b></NuxtLink
      >
    </div>
    <div v-if="brief" class="switch"><NuxtLink to="/services">{{t('Больше сервисов','Boshqa xizmatlar')}} →</NuxtLink></div>
  </section>
</template>
