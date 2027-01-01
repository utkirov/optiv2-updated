<template>
  <section
    class="hero"
    ref="hero"
    :class="['mode' + Math.min(planIndex, 4), { 'motion-paused': paused || reduced }]"
    @keydown.left.prevent="step(-1)"
    @keydown.right.prevent="step(1)"
    @pointermove="tilt"
    @pointerleave="reset"
    @touchstart.passive="startSwipe"
    @touchend.passive="swipe"
    @focusin="focus(true)"
    @focusout="focus(false)"
  >
    <div class="rays" v-once aria-hidden="true">
      <svg viewBox="0 0 1440 460" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ray">
            <stop stop-color="#5081ff" />
            <stop offset=".36" stop-color="#abbdff" stop-opacity=".26" />
            <stop offset=".64" stop-color="#97caff" stop-opacity=".3" />
            <stop offset="1" stop-color="#7562ff" />
          </linearGradient>
        </defs>
        <path v-for="i in 22" :key="i" :d="wave(i)" stroke="url(#ray)" stroke-width="1" opacity=".45" /></svg
      ><i v-for="k in 3" :key="k" class="spark"></i>
    </div>
    <div class="stage" v-show="slide === 0">
      <div class="equipment" v-once aria-hidden="true">
        <div
          v-for="(device, i) in ['pc', 'tv', 'game', 'audio']"
          :class="['product', device]"
          :key="device"
          :style="{ '--n': i }"
        >
          <div class="art"><span v-if="i < 2"></span></div>
        </div>
      </div>
      <div class="copy">
        <h1 class="kicker seo-heading">
          <i></i>{{ t('Интернет-провайдер Optikom в Ташкенте', 'Toshkentdagi Optikom internet provayderi') }}
        </h1>
        <div class="hero-heading">
          {{ t('Интернет', 'Internet') }}<br /><em>{{ t('в ритме дома', 'uy ritmida') }}</em
          ><b>.</b>
        </div>
        <p>
          {{
            t(
              'До 1 Гбит/с, телевидение и кино в одном тарифе',
              '1 Gbit/s gacha internet, TV va kino bitta tarifda',
            )
          }}
        </p>
        <div class="ctas">
          <a class="btn" href="#plans"
            >{{ t('Выбрать тариф', 'Tarif tanlash') }} <SiteIcon name="arrow-down" /> </a
          ><a href="#coverage" class="btn alt">
            <SiteIcon name="map-pin" />
            {{ t('Проверить адрес', 'Manzilni tekshirish') }}</a
          >
        </div>
      </div>
    </div>
    <div v-if="ad" :key="slide" class="ad wrap">
      <div>
        <h2>{{ lang && ad.uzName ? ad.uzName : ad.name }}</h2>
        <p>{{ lang && ad.uzText ? ad.uzText : ad.text }}</p>
        <a
          v-if="safeUrl(ad.url) && ad.button_name"
          class="btn"
          :href="localPath(safeUrl(ad.url))"
          :target="!ad.url.startsWith('http') ? '_self' : '_blank'"
          rel="noopener"
          >{{ label(ad) }}
          <SiteIcon name="arrow-up-right" />
        </a>
      </div>
      <img :src="mediaUrl(ad.poster)" alt="" />
    </div>
    <div v-if="items.length" class="deck row">
      <button @click="step(-1)" :aria-label="t('Назад', 'Oldingi')">
        <SiteIcon name="chevron-left" />
      </button>
      <button
        class="dot"
        v-for="i in items.length + 1"
        :key="i"
        @click="slideTo(i - 1)"
        :aria-label="
          i === 1
            ? t('Главная', 'Asosiy')
            : lang && items[i - 2].uzName
              ? items[i - 2].uzName
              : items[i - 2].name
        "
        :aria-pressed="String(i - 1 === slide)"
      >
        <i></i>
      </button>
      <button @click="step(1)" :aria-label="t('Вперёд', 'Keyingi')">
        <SiteIcon name="chevron-right" />
      </button>
      <button
        class="pause"
        v-if="!reduced"
        @click="paused = !paused"
        :aria-label="paused ? t('Продолжить', 'Davom etish') : t('Пауза', 'Pauza')"
      >
        <span v-show="!paused"> <SiteIcon name="pause" /> </span
        ><span v-show="paused">
          <SiteIcon name="play" />
        </span>
      </button>
    </div>
  </section>
</template>
<script>
const cap = (n, min, max) => Math.max(min, Math.min(n, max))
export default defineComponent({
  name: 'HomeHero',
  emits: ['pause-change'],
  setup() {
    const { t, uz: lang, localPath } = useSite()
    return { t, lang, localPath, mediaUrl }
  },
  props: {
    items: { type: Array, required: true },
    planIndex: { type: Number, default: 0 },
    blocked: Boolean,
  },
  data() {
    return { slide: 0, paused: false, reduced: false, visible: false }
  },
  computed: {
    ad() {
      return this.items[this.slide - 1]
    },
  },
  watch: {
    items(next) {
      if (this.slide > next.length) this.slide = 0
      this.$nextTick(this.sync)
    },
    paused() {
      this.$emit('pause-change', this.paused)
      this.focused = false
      this.sync()
    },
    blocked() {
      this.sync()
    },
    planIndex() {
      this.slideTo(0)
      this.sync()
    },
    slide() {
      this.$nextTick(this.sync)
    },
  },
  async mounted() {
    this.motion = matchMedia('(prefers-reduced-motion: reduce)')
    this.reduced = this.motion.matches
    this.motion.addListener(this.motionChanged)
    this.pulses = []
    this.nodes = [...this.$refs.hero.querySelectorAll('.product')]
    this.observer = new IntersectionObserver(
      ([entry]) => {
        this.visible = entry.isIntersecting
        this.sync()
      },
      { threshold: 0.1 },
    )
    this.observer.observe(this.$refs.hero)
    this.resize = new ResizeObserver(this.resizeScene)
    this.resize.observe(this.$refs.hero)
    document.addEventListener('visibilitychange', this.sync)
    this.schedule()
  },
  beforeUnmount() {
    this.disposed = true
    this.stop()
    cancelAnimationFrame(this.frame)
    this.motion.removeListener(this.motionChanged)
    this.observer.disconnect()
    this.resize.disconnect()
    document.removeEventListener('visibilitychange', this.sync)
    this.pulses.forEach((animation) => animation.cancel())
  },
  methods: {
    safeUrl(url) {
      if (/^\/(?!\/)/.test(url) || url === '#coverage') return url
      try {
        const parsed = new URL(url)
        return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : ''
      } catch {
        return ''
      }
    },
    label(ad) {
      const parts = (ad.button_name || 'Подробнее/Batafsil').split('/')
      return parts[this.lang] || parts[0]
    },
    wave(i) {
      return (
        'M -40 ' +
        (88 + i * 8) +
        ' C 310 ' +
        (570 - i * 12) +
        ' 420 ' +
        (322 + i * 4) +
        ' 720 422 S 1220 ' +
        (90 + i * 20) +
        ' 1500 ' +
        (90 + i * 6)
      )
    },
    motionChanged() {
      this.reduced = this.motion.matches
      this.sync()
    },
    slideTo(i) {
      this.slide = i
      this.schedule()
    },
    step(d) {
      const n = this.items.length + 1
      this.slideTo((this.slide + d + n) % n)
    },
    stop() {
      clearTimeout(this.timer)
    },
    focus(value) {
      this.focused = value && this.$el.matches(':has(:focus-visible)')
      this.schedule()
    },
    schedule() {
      this.stop()
      if (
        this.items.length &&
        this.visible &&
        !this.reduced &&
        !this.paused &&
        !this.blocked &&
        !this.focused &&
        !document.hidden
      )
        this.timer = setTimeout(() => this.step(1), this.slide ? 9500 : 26000)
    },
    startSwipe(e) {
      this.touch = [e.touches[0].clientX, e.touches[0].clientY]
      this.stop()
    },
    swipe(e) {
      if (!this.touch) return
      const dx = e.changedTouches[0].clientX - this.touch[0],
        dy = e.changedTouches[0].clientY - this.touch[1]
      if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.6)) this.step(Math.sign(-dx))
      this.touch = null
      this.schedule()
    },
    tilt(e) {
      if (!this.live || this.slide || innerWidth <= 740 || e.pointerType !== 'mouse') return
      const r = this.$refs.hero.getBoundingClientRect()
      this.point = [
        cap((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5) * 22,
        cap((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5) * 18,
      ]
      this.queue()
    },
    reset() {
      this.point = [0, 0]
      if (this.live) this.queue()
    },
    queue() {
      if (!this.frame) this.frame = requestAnimationFrame(this.draw)
    },
    draw() {
      this.frame = 0
      if (!this.live || !this.point) return
      const previous = this.position || [0, 0]
      this.position = previous.map((v, i) => v + (this.point[i] - v) * 0.25)
      this.nodes.forEach((node, i) => {
        const k = i < 2 ? 1 : -1.22
        node.style.transform = 'translate3d(' + this.position[0] * k + 'px,' + this.position[1] * k + 'px,0)'
      })
      if (this.position.some((v, i) => Math.abs(v - this.point[i]) > 0.15)) this.queue()
    },
    resizeScene() {
      if (!this.pulses) return
      this.pulses.forEach((a) => a.cancel())
      this.pulses = []
      this.sync()
    },
    sync() {
      if (this.disposed || !this.pulses) return
      this.live = this.visible && !this.paused && !this.reduced && !this.blocked && !document.hidden
      this.$refs.hero.toggleAttribute('data-live', this.live)
      if (!this.live || this.slide) {
        cancelAnimationFrame(this.frame)
        this.frame = 0
        this.position = [0, 0]
        this.point = null
        this.nodes.forEach((node) => node.style.removeProperty('transform'))
      }
      if (this.live && innerWidth > 740 && !this.pulses.length) this.createPulses()
      this.pulses.forEach((a) => {
        a.playbackRate = 1 + Math.min(this.planIndex, 4) * 0.22
        if (this.live && innerWidth > 740) a.play()
        else a.pause()
      })
      this.schedule()
    },
    createPulses() {
      const svg = this.$refs.hero.querySelector('.rays svg'),
        w = svg.clientWidth / 1440,
        h = svg.clientHeight / 460
      const paths = svg.querySelectorAll('path')
      this.$refs.hero.querySelectorAll('.spark').forEach((el, i) => {
        const path = paths[[1, 10, 18][i]],
          len = path.getTotalLength()
        const keys = Array.from({ length: 25 }, (_, n) => {
          const p = path.getPointAtLength((len * n) / 24),
            q = path.getPointAtLength((len * (n + 0.1)) / 24)
          const angle = Math.atan2((q.y - p.y) * h, (q.x - p.x) * w)
          return {
            transform: 'translate3d(' + (p.x * w - 19) + 'px,' + p.y * h + 'px,0) rotate(' + angle + 'rad)',
            opacity: cap((390 - p.y) / 55, 0, 1),
          }
        })
        this.pulses.push(
          el.animate(keys, { duration: 4620 + i * 510, delay: -1340 - i * 1950, iterations: Infinity }),
        )
      })
    },
  },
})
</script>
