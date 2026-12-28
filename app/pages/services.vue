<script setup>
const { t } = useSite()
useTitle('Дополнительные услуги', 'Qo‘shimcha xizmatlar')
const { data } = await useCatalog('services')
const route = useRoute()
const active = computed({
  get: () => ['tv', 'install', 'setup'].indexOf(route.query.group) + 1,
  set: (i) =>
    navigateTo(
      {
        path: route.path,
        query: i ? { group: ['tv', 'install', 'setup'][i - 1] } : {},
        hash: '#service-list',
      },
      { replace: true },
    ),
})
const groups = computed(() => [
  [t('Все услуги', 'Barcha xizmatlar'), []],
  ['IPTV', [1, 2]],
  [t('Монтаж', 'Montaj'), [3, 4, 6, 10]],
  [t('Настройка', 'Sozlash'), [5, 7, 8, 9]],
])
const items = computed(() =>
  data.value?.list?.filter((x) => !active.value || groups.value[active.value][1].includes(x.id)),
)
</script>
<template>
  <div class="inside home-wrap offerings">
    <BannerStrip page="service" />
    <section class="editorial services-art">
      <LightForm />
      <div class="studio-copy">
        <span class="section-sign">OPTIKOM / {{ t('Сервис', 'Xizmatlar') }}</span>
        <h1>{{ $t('service.additional') }}</h1>
        <a href="#service-list" class="white-link">{{ t('Услуги и цены', 'Xizmatlar va narxlar') }} ↓</a>
      </div>
    </section>
    <div class="list-heading" id="service-list">
      <h2>{{ t('Каталог услуг', 'Xizmatlar katalogi') }}</h2>
      <b>{{ items?.length }}</b>
    </div>
    <div class="chooser">
      <button v-for="(g, i) in groups" :key="i" :aria-pressed="active === i" @click="active = i">
        {{ g[0] }}
      </button>
    </div>
    <div class="tiles three">
      <article class="surface extra" v-for="item in items" :key="item.id">
        <img v-if="item.icon" :src="item.icon" loading="lazy" width="52" height="52" alt="" />
        <h3>
          <SiteLink :to="'/service/' + item.id">{{ item.name }} ↗</SiteLink>
        </h3>
        <div class="description" v-html="item.text" />
        <b>{{ item.price }}</b>
        <SiteLink class="ask-service" :to="'/contact?service=' + encodeURIComponent(item.name) + '#inquiry'"
          >{{ t('Уточнить условия', 'Shartlarni bilish') }} <span aria-hidden="true">→</span></SiteLink
        >
      </article>
    </div>
    <SiteLink to="/contact" class="action">{{
      t('Связаться с оператором', 'Operator bilan bog‘lanish')
    }}</SiteLink>
  </div>
</template>
