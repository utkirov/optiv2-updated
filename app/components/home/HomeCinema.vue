<script setup>
const props = defineProps({ films: { type: Array, default: () => [] }, paused: Boolean })
const { t } = useSite()
const { access } = useAccess()
const movie = ref(null)
const posters = ref(null)
let observer, frame, visible
function drift() {
  if (frame || !visible || !posters.value || innerWidth <= 740 || props.paused) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  frame = requestAnimationFrame(() => {
    frame = 0
    if (!movie.value || !posters.value) return
    const offset = (movie.value.getBoundingClientRect().top - innerHeight * 0.25) * 0.12
    const y = Math.max(-70, Math.min(offset, 70))
    posters.value.style.transform = 'translate3d(0,calc(-50% + ' + y + 'px),0) rotate(10deg)'
  })
}
watch(
  () => props.paused,
  (value) => {
    if (value) posters.value?.style.removeProperty('transform')
  },
)
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    drift()
  })
  observer.observe(movie.value)
  window.addEventListener('scroll', drift, { passive: true })
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', drift)
})
</script>
<template>
  <section id="cinema" class="cinema block" ref="movie">
    <div class="wrap">
      <div class="cinecopy rise">
        <img src="/media/optimedia.svg" alt="Optimedia" width="350" height="64" />
        <h2>{{ t('Вечер у экрана', 'Kino oqshomi') }}</h2>
        <p>
          {{
            t(
              'Более 10 000 видео и телеканалы в подписке OptiPrime.',
              'OptiPrime obunasida 10 000 dan ortiq video va telekanallar.',
            )
          }}
        </p>
        <SiteLink class="btn" to="/optimedia">
          {{ t('Открыть Optimedia', 'Optimedia’ni ochish') }}
          <SiteIcon name="play" /></SiteLink
        ><SiteLink class="link" to="/tv"
          >{{ t('Список каналов', 'Kanallar ro‘yxati') }}
          <SiteIcon name="arrow-up-right" />
        </SiteLink>
      </div>
      <div class="wall" ref="posters">
        <button v-for="(film, i) in films" :key="i" :aria-label="film.name" @click="access(false, film)">
          <NuxtImg
            :src="posterUrl(film.poster)"
            :alt="film.name"
            width="190"
            height="285"
            format="webp"
            densities="x1 x2"
            loading="lazy"
          /><span>
            <SiteIcon name="play" />
            {{ film.name }}</span
          >
        </button>
      </div>
    </div>
  </section>
</template>
