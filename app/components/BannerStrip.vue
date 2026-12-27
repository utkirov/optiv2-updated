<script setup>
const props = defineProps({ page: String })
const { data } = await useCatalog('banner' + props.page)
const { t, uz } = useSite()
const current = ref(0),
  paused = ref(false)
const ad = computed(() => data.value?.[current.value])
function step(d) {
  if (data.value?.length) current.value = (current.value + d + data.value.length) % data.value.length
}
watch(data, (value) => {
  if (!value?.[current.value]) current.value = 0
})
let timer
onMounted(() => {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    timer = setInterval(() => {
      if (!paused.value && !document.hidden) step(1)
    }, 9000)
})
onUnmounted(() => clearInterval(timer))
</script>
<template>
  <section v-if="ad" class="promoBlock">
    <div :key="current">
      <h2>{{ ad.name }}</h2>
      <p>{{ ad.text }}</p>
      <a v-if="/^https?:[/][/]/.test(ad.url)" class="action" :href="ad.url">{{
        ad.button_name?.split('/')[uz] || t('Подробнее', 'Batafsil')
      }}</a>
      <div v-if="data.length > 1" class="switch">
        <button @click="step(-1)" :aria-label="t('Назад', 'Orqaga')">←</button
        ><button @click="paused = !paused">{{ paused ? '▶' : 'Ⅱ' }}</button
        ><button @click="step(1)" :aria-label="t('Дальше', 'Keyingi')">→</button>
      </div>
    </div>
    <img :src="ad.poster" alt="" />
  </section>
</template>
