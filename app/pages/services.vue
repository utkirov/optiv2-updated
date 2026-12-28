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
  (data.value?.list || []).filter((x) => !active.value || groups.value[active.value][1].includes(x.id)),
)
const regular = computed(() => items.value.filter((x) => ![7, 8, 9].includes(x.id)))
const levels = computed(() => items.value.filter((x) => [7, 8, 9].includes(x.id)))
const origin = useState('service-origin', () => null)
function remember(id) {
  origin.value = { id, group: route.query.group, locale: route.path.startsWith('/uz/') ? 'uz' : 'ru' }
}
const speed = (x) => x.text?.match(/\d+(?=\s*(?:Мбит|Mbit))/i)?.[0]
</script>
<template>
  <div class="inside home-wrap offerings">
    <BannerStrip page="service" />
    <div class="price-title" id="service-list">
      <h1>{{ $t('service.additional') }}</h1>
      <SiteLink to="/contact">{{ t('Спросить об услугах', 'Xizmatlar haqida so‘rash') }} →</SiteLink>
    </div>
    <div class="chooser">
      <button v-for="(g, i) in groups" :key="i" :aria-pressed="active === i" @click="active = i">
        {{ g[0] }}
      </button>
    </div>
    <div class="price-list">
      <article class="extra entry" v-for="item in regular" :key="item.id" :id="'item-' + item.id">
        <ServiceIcon :name="Number(item.id)" />
        <h3>
          <SiteLink :to="'/service/' + item.id" @click="remember(item.id)">{{ item.name }}</SiteLink>
        </h3>
        <div class="details-text" v-html="item.text" />
        <strong
          >{{ item.price }}<small v-if="item.id === 3"> / {{ t('м', 'm') }}</small></strong
        >
        <span aria-hidden="true">→</span>
      </article>
    </div>
    <section v-if="levels.length" class="boost-list">
      <h2>TopGEAR</h2>
      <p>
        {{
          t(
            'Сравните скорость и стоимость ускорения. Время действия указано на странице ступени.',
            'Tezlik va narxni solishtiring. Amal qilish vaqti bosqich sahifasida berilgan.',
          )
        }}
      </p>
      <article v-for="item in levels" :key="item.id" :id="'item-' + item.id" class="extra entry">
        <ServiceIcon :name="Number(item.id)" />
        <h3>
          <SiteLink :to="'/service/' + item.id" @click="remember(item.id)">{{
            item.name.replace(/^TopGEAR\s*:?\s*/i, '')
          }}</SiteLink>
        </h3>
        <div class="level" v-if="speed(item)">
          <b>{{ speed(item) }} {{ t('Мбит/с', 'Mbit/s') }}</b
          ><i :style="{ width: Math.min(Number(speed(item)) / 5, 100) + '%' }"></i>
        </div>
        <div v-else class="details-text" v-html="item.text" />
        <strong>{{ item.price }}</strong><span aria-hidden="true">→</span>
      </article>
    </section>
  </div>
</template>
