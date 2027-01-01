<script setup>
useTitle('IP-телевидение', 'IP televideniye')
const { t } = useSite()
const route = useRoute()
const page = Number(route.query.page ?? 1)
if (!Number.isInteger(page) || page < 1 || page > 9999) throw createError({ statusCode: 404 })
const type = ref('tv')
const { data } = await useCatalog(type.value + (page === 1 ? '' : page))
if (!data.value || page > Math.max(1, data.value.lastPage)) throw createError({ statusCode: 404 })
const { rows, more, busy, load, error } = useMore(data, type, page)
const query = ref('')
const searchRows = shallowRef(null)
const searching = ref(false)
const failed = ref(false)
const needle = computed(() => query.value.trim().toLowerCase())
const genre = ref(0)
const groups = computed(() => [
  [t('Все', 'Barchasi'), /.*/],
  [t('Кино', 'Kino'), /кино|тв 1000|kinoteatr/i],
  [t('Спорт', 'Sport'), /матч|футбол|sport/i],
  [t('Детям', 'Bolalarga'), /disney|карусель|детский|школа|aqlvoy/i],
  [t('Познание', 'Ilm'), /discovery|техно|animal|nat geo|national geographic|viasat|путешеств|tarixi/i],
  [t('Музыка', 'Musiqa'), /муз|ru tv|navo/i],
  [t('Новости', 'Yangiliklar'), /euronews|мир 24|россия 24|zbekiston 24/i],
])
const filtered = computed(() => !!needle.value || genre.value !== 0)
const shown = computed(() =>
  filtered.value
    ? (searchRows.value || rows.value).filter(
        (c) => groups.value[genre.value][1].test(c.name) && c.name.toLowerCase().includes(needle.value),
      )
    : rows.value,
)
const plan = ref(Math.max(0, Number(route.query.plan) || 0))
watch(
  () => route.query.plan,
  (n) => (plan.value = Math.max(0, Number(n) || 0)),
)
const { data: tariffs } = useCatalog('packages')
const selected = computed(() => tariffs.value?.plans?.[plan.value] || tariffs.value?.plans?.[0])
const pack = computed(() => selected.value?.tv?.match(/\d+\+?/)?.[0])
onMounted(() => {
  if (route.hash === '#packages' && !selected.value) {
    const stop = watch(selected, (value) => {
      if (!value) return
      nextTick(() => document.getElementById('packages')?.scrollIntoView())
      stop()
    })
  }
})
const lang = useI18n().locale.value
async function getChannels() {
  if (searchRows.value || searching.value) return
  searching.value = true
  failed.value = false
  try {
    const list = await Promise.all(
      Array.from({ length: data.value.lastPage }, (_, i) =>
        i + 1 === page
          ? data.value
          : $fetch('/api/catalog', { query: { lang, kind: i === 0 ? 'tv' : 'tv' + (i + 1) } }),
      ),
    )
    searchRows.value = list.flatMap((group) => group.list)
  } catch {
    failed.value = true
  } finally {
    searching.value = false
  }
}
watch(filtered, (q) => {
  if (q) getChannels()
})
watch(data, () => {
  searchRows.value = null
  if (filtered.value) getChannels()
})
const posters = [4, 1, 8, 0, 7, 10, 2, 6, 3, 5, 9]
function clearFilters() {
  genre.value = 0
  query.value = ''
}
</script>
<template>
  <div class="inside home-wrap cinema-page">
    <BannerStrip page="tv" />
    <section class="cinema-hero">
      <div class="filmwall" aria-hidden="true">
        <img
          v-for="i in posters"
          :key="i"
          :src="'/media/compact/film' + i + '.webp'"
          alt=""
          decoding="async"
        />
      </div>
      <div class="cinema-copy">
        <img src="/media/optimedia.svg" alt="Optimedia" width="350" height="64" />
        <h1>{{ t('IPTV и цифровое телевидение в Ташкенте', 'Toshkentda IPTV va raqamli televideniye') }}</h1>
        <p class="section-note">
          {{
            t(
              'Для просмотра каналов откройте портал Optimedia. Состав пакета зависит от тарифа.',
              'Kanallarni Optimedia portalida tomosha qiling. Kanallar to‘plami tarifga bog‘liq.',
            )
          }}
        </p>
        <SiteLink class="action" to="/optimedia"
          >{{ t('Открыть Optimedia', 'Optimedia’ni ochish') }} →</SiteLink
        >
      </div>
    </section>
    <div class="channel-tools" id="channels">
      <h2>
        {{ t('Телеканалы', 'Telekanallar') }}
        <small aria-live="polite">{{
          filtered
            ? t('найдено ', 'topildi: ') + shown.length
            : data.total + t(' в открытом каталоге', ' ta ochiq katalogda')
        }}</small>
      </h2>
      <label class="station-search"
        ><svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" /></svg
        ><input
          type="search"
          v-model="query"
          :aria-label="t('Найти канал', 'Kanal qidirish')"
          :placeholder="t('Найти канал', 'Kanal qidirish')"
      /></label>
    </div>
    <div class="chooser">
      <button v-for="(g, i) in groups" :key="i" :aria-pressed="i === genre" @click="genre = i">
        {{ g[0] }}
      </button>
    </div>
    <button class="clear-search" v-if="filtered" @click="clearFilters">
      {{ t('Сбросить фильтры', 'Filtrlarni tozalash') }} ×
    </button>
    <p class="catalog-note">
      {{
        t(
          'Здесь показана часть каналов. Полный список зависит от тарифа.',
          'Bu yerda kanallarning bir qismi ko‘rsatilgan. To‘liq ro‘yxat tarifga bog‘liq.',
        )
      }}
      <a href="#packages">{{ t('Сравнить пакеты', 'Paketlarni solishtirish') }} ↓</a>
    </p>
    <p role="status" v-if="searching">{{ t('Поиск…', 'Qidirilmoqda…') }}</p>
    <button class="action" v-else-if="failed && filtered" @click="getChannels">
      {{ t('Повторить поиск', 'Qayta qidirish') }}
    </button>
    <p v-else-if="!shown.length" role="status">
      {{ t('Канал не найден. Попробуйте другое название.', 'Kanal topilmadi. Boshqa nomni kiriting.') }}
    </p>
    <div class="channels">
      <article class="surface" v-for="channel in shown" :key="channel.id">
        <a
          href="https://optimedia.uz/"
          style="display: block"
          :aria-label="channel.name + ' · ' + t('Перейти в Optimedia', 'Optimedia portaliga o‘tish')"
        >
          <NuxtImg
            :src="channel.image"
            alt=""
            width="176"
            height="80"
            fit="inside"
            format="webp"
            densities="x1 x2"
            decoding="async"
            loading="lazy"
          /><b>{{ channel.name }}</b>
        </a>
      </article>
    </div>
    <p role="alert" v-if="error">{{ error }}</p>
    <div class="switch">
      <button v-if="more && !filtered" :disabled="busy" @click="load">
        {{ busy ? '…' : t('Показать ещё', 'Yana ko‘rsatish') }}</button><SiteLink to="/optimedia"
        >{{ t('Открыть Optimedia', 'Optimedia’ni ochish') }} →</SiteLink
      >
    </div>
    <PageNumbers v-if="!filtered" :page="page" :total="data?.lastPage" :type="type" />
    <section id="packages" class="package-panel" v-if="selected">
      <div>
        <h2>{{ t('ТВ в вашем тарифе', 'Tarifingizdagi TV') }}</h2>
        <div class="chooser">
          <button v-for="(p, i) in tariffs.plans" :key="p.name" :aria-pressed="plan === i" @click="plan = i">
            OptiPrime {{ p.name }}
          </button>
        </div>
        <SiteLink
          class="return-link"
          :to="
            '/contact?service=' +
            encodeURIComponent(
              t('Уточните список каналов для ', 'Kanallar ro‘yxati kerak · ') +
                'OptiPrime ' +
                selected.name +
                (query ? ' · ' + query.slice(0, 40) : ''),
            ) +
            '#inquiry'
          "
          >{{ t('Запросить точный список', 'Aniq ro‘yxatni so‘rash') }} →</SiteLink
        >
      </div>
      <div aria-live="polite">
        <b>{{ pack }}</b>{{ t('каналов и видеоклуб', 'kanal va videoklub') }}
      </div>
    </section>
  </div>
</template>
