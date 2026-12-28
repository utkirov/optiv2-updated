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
        <path
          v-for="i in 22"
          :key="i"
          :d="wave(i)"
          stroke="url(#ray)"
          stroke-width="1"
          opacity=".45"
        /></svg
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
        <div class="kicker"><i></i>{{ t('Домашний интернет в Ташкенте', 'Toshkentda uy interneti') }}</div>
        <h1>
          {{ t('Интернет', 'Internet') }}<br /><em>{{ t('в ритме дома', 'uy ritmida') }}</em
          ><b>.</b>
        </h1>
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
            >{{ t('Выбрать тариф', 'Tarif tanlash') }}
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-arrow-down"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg> </a
          ><a href="#coverage" class="btn alt">
            <svg
              aria-hidden="true"
              focusable="false"
              class="lucide lucide-map-pin"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
              />
              <circle cx="12" cy="10" r="3" />
            </svg>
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
          <svg
            aria-hidden="true"
            focusable="false"
            class="lucide lucide-arrow-up-right"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
          </svg>
        </a>
      </div>
      <img :src="secure(ad.poster)" alt="" />
    </div>
    <div v-if="banners.length" class="deck row">
      <button @click="step(-1)" :aria-label="t('Назад', 'Oldingi')">
        <svg
          aria-hidden="true"
          focusable="false"
          class="lucide lucide-chevron-left"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        class="dot"
        v-for="i in banners.length + 1"
        :key="i"
        @click="slideTo(i - 1)"
        :aria-label="
          i === 1
            ? t('Главная', 'Asosiy')
            : lang && banners[i - 2].uzName
              ? banners[i - 2].uzName
              : banners[i - 2].name
        "
        :aria-pressed="String(i - 1 === slide)"
      >
        <i></i>
      </button>
      <button @click="step(1)" :aria-label="t('Вперёд', 'Keyingi')">
        <svg
          aria-hidden="true"
          focusable="false"
          class="lucide lucide-chevron-right"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
      <button
        class="pause"
        v-if="!reduced"
        @click="paused = !paused"
        :aria-label="paused ? t('Продолжить', 'Davom etish') : t('Пауза', 'Pauza')"
      >
        <span v-show="!paused">
          <svg
            aria-hidden="true"
            focusable="false"
            class="lucide lucide-pause"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect x="14" y="3" width="5" height="18" rx="1" />
            <rect x="5" y="3" width="5" height="18" rx="1" />
          </svg> </span
        ><span v-show="paused">
          <svg
            aria-hidden="true"
            focusable="false"
            class="lucide lucide-play"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
            />
          </svg>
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
    const { locale } = useSite()
    return { locale, localPath:useSite().localPath }
  },
  props: {
    items: { type: Array, required: true },
    planIndex: { type: Number, default: 0 },
    blocked: Boolean,
  },
  data() {
    return { banners: this.items, slide: 0, paused: false, reduced: false, visible: false }
  },
  computed: {
    ad() {
      return this.banners[this.slide - 1]
    },
    lang() {
      return this.locale === 'uz' ? 1 : 0
    },
  },
  watch: {
    items(next) {
      this.banners = next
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
    this.banners = this.items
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
    t(ru, uz) {
      return this.lang ? uz : ru
    },
    secure(url) {
      return (url || '').replace(/^http:\/\/admin\.optikom\.uz\//, 'https://admin.optikom.uz/')
    },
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
      const n = this.banners.length + 1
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
        this.banners.length &&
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
        node.style.transform =
          'translate3d(' + this.position[0] * k + 'px,' + this.position[1] * k + 'px,0)'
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
        const keys = Array.from({ length: 65 }, (_, n) => {
          const p = path.getPointAtLength((len * n) / 64),
            q = path.getPointAtLength((len * (n + 0.1)) / 64)
          const angle = Math.atan2((q.y - p.y) * h, (q.x - p.x) * w)
          return {
            transform:
              'translate3d(' + (p.x * w - 19) + 'px,' + p.y * h + 'px,0) rotate(' + angle + 'rad)',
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
