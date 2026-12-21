<template>
  <section class="hero">
    <div class="ui-container hero__grid">
      <div class="hero__copy">
        <span class="ui-eyebrow">{{ $t('home.hero.eyebrow') }}</span>
        <h1 class="ui-display">{{ $t('home.hero.title') }}</h1>
        <p class="ui-lead hero__lead">{{ $t('home.hero.text') }}</p>

        <div class="hero__cta">
          <a class="ui-btn ui-btn--lg" href="#tariffs" @click.prevent="scrollToTariffs">
            {{ $t('home.hero.ctaTariffs') }}
            <ui-icon name="arrowRight" size="20"/>
          </a>
          <router-link class="ui-btn ui-btn--secondary ui-btn--lg" :to="{ name: 'coverages' }">
            <ui-icon name="pin" size="20"/>
            {{ $t('home.hero.ctaCoverage') }}
          </router-link>
        </div>

        <dl class="hero__facts">
          <div v-for="n in 3" :key="n" class="fact">
            <dt class="fact__value">{{ $t(`home.hero.fact${n}Value`) }}</dt>
            <dd class="fact__label">{{ $t(`home.hero.fact${n}Label`) }}</dd>
          </div>
        </dl>
      </div>

      <!-- Промо-баннеры из админки. Пока они грузятся, держим место
           под карточку, чтобы первый экран не прыгал. -->
      <aside class="promo" :aria-label="$t('home.hero.promo')" @mouseenter="pause" @mouseleave="resume" @focusin="pause" @focusout="resume">
        <div v-if="!banners.length" class="promo__card promo__card--skeleton" aria-hidden="true"></div>

        <transition-group v-else name="promo" tag="div" class="promo__stage">
          <article
              v-for="(banner, i) in banners"
              v-show="i === active"
              :key="banner.id || i"
              class="promo__card"
          >
            <div class="promo__media">
              <img v-if="banner.poster && seen[i]" :src="banner.poster" :alt="banner.name"/>
            </div>
            <div class="promo__body">
              <span class="ui-badge">{{ $t('home.hero.promo') }}</span>
              <h2 class="promo__title">{{ banner.name }}</h2>
              <p class="promo__text">{{ banner.text }}</p>
              <a v-if="banner.button_name && banner.url" :href="banner.url" class="promo__link">
                {{ banner.button_name }}
                <ui-icon name="arrowRight" size="18"/>
              </a>
            </div>
          </article>
        </transition-group>

        <div v-if="banners.length > 1" class="promo__nav">
          <button type="button" class="promo__arrow" :aria-label="'←'" @click="go(active - 1)">
            <ui-icon name="chevronLeft" size="20"/>
          </button>
          <div class="promo__dots">
            <button
                v-for="(banner, i) in banners"
                :key="i"
                type="button"
                class="promo__dot"
                :class="{ 'is-active': i === active }"
                :aria-label="`${i + 1} / ${banners.length}`"
                :aria-current="i === active ? 'true' : null"
                @click="go(i)"
            ></button>
          </div>
          <button type="button" class="promo__arrow" :aria-label="'→'" @click="go(active + 1)">
            <ui-icon name="chevronRight" size="20"/>
          </button>
        </div>
      </aside>
    </div>
  </section>
</template>

<script>
import axios from "axios";
import uiIcon from "@/components/ui/uiIcon";
import {secureUrl} from "@/utils/url";

const AUTOPLAY_MS = 6000;

export default {
  name: "homeHero",
  components: {uiIcon},
  data() {
    return {
      banners: [],
      active: 0,
      // Картинки грузим для текущего и следующего слайда, а не все сразу
      seen: {0: true, 1: true},
      timer: null,
      paused: false,
    };
  },
  async created() {
    const lang = localStorage.getItem('lang') || 'ru';
    try {
      const res = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getBanners`, {
        params: {lang},
        headers: {lang, page: this.$route.name},
      });
      this.banners = (res.data.data || []).map(b => ({...b, poster: secureUrl(b.poster)}));
      this.start();
    } catch (e) {
      // Без баннеров первый экран остаётся рабочим: заголовок и кнопки на месте
    }
  },
  beforeDestroy() {
    clearInterval(this.timer);
  },
  methods: {
    start() {
      clearInterval(this.timer);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (this.banners.length < 2 || reduce) return;
      this.timer = setInterval(() => {
        if (!this.paused && !document.hidden) this.show(this.active + 1);
      }, AUTOPLAY_MS);
    },
    show(i) {
      const n = this.banners.length;
      this.active = (i + n) % n;
      this.$set(this.seen, this.active, true);
      this.$set(this.seen, (this.active + 1) % n, true);
      this.$set(this.seen, (this.active - 1 + n) % n, true);
    },
    go(i) {
      this.show(i);
      this.start();
    },
    pause() { this.paused = true; },
    resume() { this.paused = false; },
    scrollToTariffs() {
      const el = document.getElementById('tariffs');
      if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
    },
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.hero {
  position: relative;
  overflow: hidden;
  padding-block: clamp(40px, 6vw, 96px) clamp(48px, 6vw, 96px);
  background:
      radial-gradient(60% 80% at 100% 0%, rgba(26, 163, 224, .12) 0%, rgba(26, 163, 224, 0) 60%),
      radial-gradient(50% 70% at 0% 100%, rgba(215, 38, 44, .08) 0%, rgba(215, 38, 44, 0) 60%),
      var(--c-surface);

  &__grid {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
    align-items: center;
    gap: clamp(32px, 5vw, 80px);

    @include down($bp-md) { grid-template-columns: 1fr; }
  }

  &__lead { max-width: 560px; }

  &__cta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--sp-3);
    margin-top: var(--sp-8);

    @include down($bp-sm) { .ui-btn { flex: 1 1 100%; } }
  }

  &__facts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--sp-4);
    max-width: 560px;
    margin: var(--sp-10) 0 0;
    padding-top: var(--sp-6);
    border-top: 1px solid var(--c-line);
  }
}

.fact {
  &__value {
    font-size: clamp(22px, 1.2vw + 14px, 30px);
    font-weight: var(--fw-extrabold);
    letter-spacing: -.02em;
    color: var(--c-ink);
  }

  &__label {
    margin: 2px 0 0;
    font-size: var(--fs-sm);
    line-height: var(--lh-snug);
    color: var(--c-muted);
  }
}

/* --- Промо-карусель --------------------------------------------------- */
.promo {
  position: relative;

  &__stage { display: grid; }

  &__card {
    grid-area: 1 / 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: var(--r-xl);
    background: linear-gradient(160deg, #13203A 0%, var(--c-dark) 100%);
    color: #fff;
    box-shadow: var(--shadow-lg);
    min-height: 460px;

    &--skeleton {
      background: linear-gradient(100deg, #EEF0F4 30%, #F6F7F9 50%, #EEF0F4 70%) 0 0 / 300% 100%;
      box-shadow: none;
      animation: shimmer 1.4s linear infinite;
    }
  }

  &__media {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 240px;
    padding: var(--sp-6) var(--sp-6) 0;
    background: radial-gradient(70% 90% at 50% 100%, rgba(26, 163, 224, .35), rgba(26, 163, 224, 0) 70%);

    img { max-width: 100%; max-height: 100%; object-fit: contain; }
  }

  &__body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--sp-3);
    padding: var(--sp-6) var(--sp-8) var(--sp-8);

    .ui-badge { background: rgba(255, 255, 255, .12); color: #fff; }
  }

  &__title {
    margin: 0;
    font-size: var(--fs-h3);
    font-weight: var(--fw-extrabold);
    line-height: var(--lh-snug);
    letter-spacing: -.01em;
  }

  &__text {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    font-size: var(--fs-md);
    line-height: var(--lh-normal);
    color: #C9D0DC;
  }

  &__link {
    display: inline-flex;
    align-items: center;
    gap: var(--sp-2);
    margin-top: var(--sp-2);
    font-weight: var(--fw-bold);
    color: #fff;
    border-bottom: 1.5px solid rgba(255, 255, 255, .4);
    padding-bottom: 2px;

    &:hover { color: #fff; border-color: #fff; }
  }

  &__nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--sp-3);
    margin-top: var(--sp-4);
  }

  &__arrow {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: 1.5px solid var(--c-line-strong);
    border-radius: 50%;
    background: var(--c-surface);
    color: var(--c-ink);

    &:hover { background: var(--c-bg); }
    &:focus-visible { outline: none; box-shadow: var(--ring); }
  }

  &__dots { display: flex; gap: 6px; }

  &__dot {
    width: 8px;
    height: 8px;
    padding: 0;
    border: 0;
    border-radius: var(--r-pill);
    background: var(--c-line-strong);
    transition: width var(--dur) var(--ease), background-color var(--dur) var(--ease);

    &.is-active { width: 24px; background: var(--c-brand); }
    &:focus-visible { outline: none; box-shadow: var(--ring); }
  }
}

.promo-enter-active,
.promo-leave-active { transition: opacity .4s var(--ease); }
.promo-enter,
.promo-leave-to { opacity: 0; }

@keyframes shimmer {
  to { background-position: -300% 0; }
}
</style>
