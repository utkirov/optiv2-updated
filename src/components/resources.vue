<template>
  <section class="ui-section ui-section--dark media">
    <div class="ui-container">
      <div class="media__top">
        <div class="media__intro">
          <span class="ui-eyebrow">{{ $t('home.media.eyebrow') }}</span>
          <h2 class="ui-h2">{{ $t('home.media.title') }}</h2>
          <img :src="logoUrl" alt="Optimedia" class="media__logo" width="200" height="40">
        </div>

        <div class="media__stat">
          <p class="media__count">10&nbsp;000+</p>
          <p class="media__count-label">{{ $t('home.media.countLabel') }}</p>
          <a class="ui-btn ui-btn--light" href="https://optimedia.uz" target="_blank" rel="noopener">
            {{ $t('resourceBlock.freeTry') }}
            <ui-icon name="arrowUpRight" size="20"/>
          </a>
        </div>
      </div>

      <div v-if="films.length" class="media__rail-wrap">
        <ul ref="rail" class="media__rail" @scroll.passive="updateArrows">
          <li v-for="(film, i) in films" :key="i">
            <film-item :film="film"/>
          </li>
        </ul>
        <button type="button" class="media__arrow media__arrow--prev" :disabled="atStart" aria-label="←" @click="scrollRail(-1)">
          <ui-icon name="chevronLeft" size="22"/>
        </button>
        <button type="button" class="media__arrow media__arrow--next" :disabled="atEnd" aria-label="→" @click="scrollRail(1)">
          <ui-icon name="chevronRight" size="22"/>
        </button>
      </div>
    </div>
  </section>
</template>

<script>
import axios from "axios";
import filmItem from "@/components/filmItem";
import uiIcon from "@/components/ui/uiIcon";

// Лента постеров — обычная горизонтальная прокрутка со snap вместо Swiper:
// работает свайпом, колесом и клавиатурой без отдельной библиотеки.
export default {
  name: "resources",
  components: {filmItem, uiIcon},
  data() {
    return {
      logoUrl: 'img/optimedia.svg',
      films: [],
      atStart: true,
      atEnd: false,
    };
  },
  async created() {
    try {
      const res = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getOptimedia`);
      this.films = res.data.data || [];
      this.$nextTick(this.updateArrows);
    } catch (e) {
      // Без постеров секция остаётся с описанием и кнопкой
    }
  },
  methods: {
    scrollRail(dir) {
      const rail = this.$refs.rail;
      if (!rail) return;
      rail.scrollBy({left: dir * rail.clientWidth * 0.8, behavior: 'smooth'});
    },
    updateArrows() {
      const rail = this.$refs.rail;
      if (!rail) return;
      this.atStart = rail.scrollLeft <= 4;
      this.atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
    },
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.media {
  overflow: hidden;
  background:
      radial-gradient(50% 60% at 85% 0%, rgba(26, 163, 224, .18), rgba(26, 163, 224, 0) 70%),
      radial-gradient(40% 50% at 0% 100%, rgba(215, 38, 44, .14), rgba(215, 38, 44, 0) 70%),
      var(--c-dark);

  &__top {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    align-items: end;
    gap: var(--sp-10);
    margin-bottom: var(--sp-12);

    @include down($bp-md) { grid-template-columns: 1fr; gap: var(--sp-8); }
  }

  &__logo {
    display: block;
    width: 200px;
    height: auto;
    margin-top: var(--sp-6);
  }

  &__stat {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: var(--sp-6);
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: var(--r-lg);
    background: rgba(255, 255, 255, .04);
  }

  &__count {
    margin: 0;
    font-size: clamp(40px, 3vw + 20px, 64px);
    font-weight: var(--fw-extrabold);
    line-height: 1;
    letter-spacing: -.03em;
  }

  &__count-label {
    margin: var(--sp-2) 0 var(--sp-6);
    color: var(--c-text-2);
    line-height: var(--lh-normal);
  }

  &__rail-wrap { position: relative; }

  &__rail {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: calc((100% - 6 * var(--sp-4)) / 7);
    gap: var(--sp-4);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;

    &::-webkit-scrollbar { display: none; }
    > li { scroll-snap-align: start; min-width: 0; }

    @include down($bp-lg) { grid-auto-columns: calc((100% - 4 * var(--sp-4)) / 5); }
    @include down($bp-md) { grid-auto-columns: 30%; }
    @include down($bp-sm) {
      grid-auto-columns: 42%;
      gap: var(--sp-3);
      padding-inline: var(--gutter);
      margin-inline: calc(var(--gutter) * -1);
      scroll-padding-inline: var(--gutter);
    }
  }

  &__arrow {
    position: absolute;
    top: 38%;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border: 0;
    border-radius: 50%;
    background: #fff;
    color: var(--c-ink);
    box-shadow: var(--shadow-lg);
    transform: translateY(-50%);
    transition: opacity var(--dur) var(--ease);

    &:disabled { opacity: 0; pointer-events: none; }
    &:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(26, 163, 224, .7); }

    &--prev { left: -16px; }
    &--next { right: -16px; }

    @media (hover: none) { display: none; }
  }
}
</style>
