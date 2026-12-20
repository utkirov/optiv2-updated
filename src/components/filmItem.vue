<template>
  <button type="button" class="film" :aria-label="`${$t('home.media.watch')}: ${film.name}`" @click="checkOptiMan(film.url)">
    <span class="film__poster">
      <img v-if="poster" :src="poster" :alt="''" loading="lazy" @error="broken = true">
      <span class="film__tags">
        <span v-if="film.age" class="film__tag">{{ film.age }}</span>
        <span v-if="film.quality" class="film__tag">{{ film.quality }}</span>
      </span>
      <span class="film__play" aria-hidden="true"><ui-icon name="play" size="22"/></span>
    </span>
    <span class="film__name">{{ film.name }}</span>
    <span v-if="film.year" class="film__year">{{ film.year }}</span>
  </button>
</template>

<script>
import axios from "axios";
import uiIcon from "@/components/ui/uiIcon";
import {secureUrl} from "@/utils/url";

export default {
  name: "filmItem",
  components: {uiIcon},
  props: {
    film: {type: Object, default: () => ({})},
  },
  data() {
    return {broken: false};
  },
  computed: {
    poster() {
      return this.broken ? '' : secureUrl(this.film.poster);
    },
  },
  methods: {
    safeNavigate(url) {
      try {
        const parsed = new URL(url)
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
          window.location.href = url
        }
      } catch (e) {
        // невалидный URL — игнорируем
      }
    },
    // Optimedia открывается только из сети Optikom
    async checkOptiMan(url) {
      try {
        const res = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/check`);
        if (res.data.data.optiMan === true) {
          this.safeNavigate(url);
          return;
        }
      } catch (e) {
        // проверка не удалась — ведём на страницу с объяснением
      }
      window.location.href = '/optiman';
    },
  },
};
</script>

<style lang="scss" scoped>
.film {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;

  &:focus-visible { outline: none; }
  &:focus-visible .film__poster { box-shadow: 0 0 0 3px rgba(26, 163, 224, .7); }

  &__poster {
    position: relative;
    display: block;
    aspect-ratio: 2 / 3;
    margin-bottom: var(--sp-2);
    overflow: hidden;
    border-radius: var(--r-md);
    background: var(--c-dark-2);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform .5s var(--ease);
    }
  }

  &:hover &__poster img { transform: scale(1.04); }

  &__tags {
    position: absolute;
    top: 8px;
    left: 8px;
    display: flex;
    gap: 4px;
  }

  &__tag {
    padding: 2px 6px;
    border-radius: 6px;
    background: rgba(11, 18, 32, .72);
    color: #fff;
    font-size: 11px;
    font-weight: var(--fw-bold);
    line-height: 1.4;
  }

  &__play {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(11, 18, 32, .35);
    color: #fff;
    opacity: 0;
    transition: opacity var(--dur) var(--ease);

    .ui-icon {
      box-sizing: content-box;
      padding: 14px;
      border-radius: 50%;
      background: var(--c-brand);
    }
  }

  &:hover &__play,
  &:focus-visible &__play { opacity: 1; }

  &__name {
    overflow: hidden;
    font-size: var(--fs-sm);
    font-weight: var(--fw-bold);
    line-height: var(--lh-snug);
    color: var(--c-text);
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__year {
    font-size: var(--fs-xs);
    color: var(--c-text-muted);
  }
}
</style>
