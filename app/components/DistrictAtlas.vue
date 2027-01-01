<script setup>
const { t } = useSite()
const props = defineProps({ districts: Array, selected: [String, Number] })
const emit = defineEmits(['pick'])
const regions = shallowRef([])
const failed = ref(false)
const hovered = ref(null)
const active = computed(() => regions.value.find((r) => r.id === (hovered.value || props.selected)))
const ids = [7, 3, 6, 0, 0, 1, 5, 8, 4, 2, 0, 0]
onMounted(async () => {
  try {
    const raw = await $fetch('/atlas/tashkent.geojson', { responseType: 'text' })
    const shapes = JSON.parse(raw).features.map((f) =>
      f.geometry.geometries.flatMap((g) => g.coordinates.flat()),
    )
    const all = shapes.flat(2)
    const x = all.map((p) => p[0]),
      y = all.map((p) => p[1])
    const west = Math.min(...x),
      north = Math.max(...y)
    const w = (Math.max(...x) - west) * 0.752,
      h = north - Math.min(...y)
    const scale = 440 / Math.max(w, h)
    const project = ([lng, lat]) => [
      240 + ((lng - west) * 0.752 - w / 2) * scale,
      240 + (north - lat - h / 2) * scale,
    ]
    regions.value = shapes.map((rings, i) => {
      const points = rings.map((r) => r.map(project))
      const d = points
        .map((r) => 'M' + r.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L') + 'Z')
        .join('')
      const mid = [
        [250, 362],
        [98, 282],
        [222, 230],
        [294, 154],
        [158, 122],
        [214, 278],
        [134, 182],
        [78, 222],
        [178, 246],
        [150, 394],
        [290, 238],
        [238, 110],
      ][i]
      return { id: ids[i], d, mid }
    })
  } catch {
    failed.value = true
  }
})
const label = (id) => {
  const item = props.districts.find((v) => v.id === id)
  return item ? t(item.name, item.uz) : ''
}
</script>
<template>
  <div class="atlas">
    <svg
      v-if="!failed"
      viewBox="0 0 480 480"
      :aria-label="t('Районы Ташкента', 'Toshkent tumanlari')"
      role="group"
    >
      <defs>
        <linearGradient id="atlasFill" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#7288ff" />
          <stop offset="1" stop-color="#4940e6" />
        </linearGradient>
      </defs>
      <g v-for="(r, i) in regions" :key="i">
        <path
          :d="r.d"
          fill-rule="evenodd"
          :class="{ available: label(r.id), picked: r.id && r.id === selected }"
          :role="label(r.id) ? 'button' : undefined"
          :tabindex="label(r.id) ? 0 : undefined"
          :aria-label="label(r.id) || undefined"
          :aria-pressed="label(r.id) ? selected === r.id : undefined"
          @mouseenter="hovered = r.id"
          @mouseleave="hovered = null"
          @focus="hovered = r.id"
          @blur="hovered = null"
          @click="label(r.id) && emit('pick', r.id)"
          @keydown.enter.prevent="label(r.id) && emit('pick', r.id)"
          @keydown.space.prevent="label(r.id) && emit('pick', r.id)"
        />
        <circle v-if="label(r.id)" :cx="r.mid[0]" :cy="r.mid[1]" r="5" fill="white" pointer-events="none" />
      </g>
    </svg>
    <p v-if="failed">
      {{
        t('Карта не загрузилась. Выберите район из списка.', 'Xarita yuklanmadi. Ro‘yxatdan tumanni tanlang.')
      }}
    </p>
    <div v-else class="atlas-caption">
      {{ active ? label(active.id) : t('Выберите район на карте', 'Xaritada tumanni tanlang') }}
    </div>
    <small>{{
      t(
        'Цветом отмечены районы, где работает Optikom. Подключение в других районах уточните по телефону.',
        'Rang bilan Optikom ishlaydigan tumanlar ko‘rsatilgan. Boshqa tumanlarda ulanishni telefon orqali aniqlang.',
      )
    }}</small>
    <a href="/atlas/NOTICE.txt" target="_blank" rel="noopener">{{
      t('Данные карты и лицензия', 'Xarita ma’lumotlari va litsenziya')
    }}</a>
  </div>
</template>
