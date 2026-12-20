<template>
  <section id="channels" class="ui-section channels">
    <div class="ui-container">
      <div class="ui-head">
        <div class="ui-head__text">
          <span class="ui-eyebrow">{{ $t('tvPage.channels.eyebrow') }}</span>
          <h2 class="ui-h2">{{ $t('tv.title') }}</h2>
          <p v-if="channels.length" class="ui-lead">{{ $t('tvPage.channels.count', { n: channels.length }) }}</p>
        </div>

        <label class="search">
          <span class="ui-visually-hidden">{{ $t('tvPage.channels.search') }}</span>
          <ui-icon name="search" size="20" class="search__icon"/>
          <input v-model.trim="query" type="search" class="ui-input search__input" :placeholder="$t('tvPage.channels.search')">
        </label>
      </div>

      <ul v-if="loading" class="channels__grid" aria-hidden="true">
        <li v-for="n in 12" :key="n" class="tile tile--skeleton"></li>
      </ul>

      <template v-else>
        <ul class="channels__grid">
          <li v-for="item in visible" :key="item.id || item.name" class="tile">
            <span class="tile__logo">
              <img :src="item.image" :alt="item.name" loading="lazy">
            </span>
            <span class="tile__name">{{ item.name }}</span>
          </li>
        </ul>

        <p v-if="query && !filtered.length" class="channels__empty">
          {{ $t('tvPage.channels.empty', { q: query }) }}
        </p>

        <div v-if="!query && channels.length > limit" class="channels__more">
          <button type="button" class="ui-btn ui-btn--secondary" :aria-expanded="expanded ? 'true' : 'false'" @click="expanded = !expanded">
            {{ expanded ? $t('tvPage.channels.collapse') : $t('tvPage.channels.showAll') }}
            <ui-icon name="chevronDown" size="20" class="channels__chevron" :class="{ 'is-up': expanded }"/>
          </button>
        </div>
      </template>
    </div>
  </section>
</template>

<script>
import uiIcon from "@/components/ui/uiIcon";

// Список каналов приходит из страницы tv.vue целиком — по нему же
// строится коллаж на первом экране и работает поиск без запросов к API.
export default {
  name: "tv-canals",
  components: {uiIcon},
  props: {
    channels: {type: Array, default: () => []},
    loading: {type: Boolean, default: false},
  },
  data() {
    return {
      query: '',
      expanded: false,
      // На телефоне сначала показываем меньше каналов — список и так длинный
      limit: window.matchMedia('(max-width: 599px)').matches ? 12 : 24,
    };
  },
  computed: {
    filtered() {
      const q = this.query.toLowerCase();
      if (!q) return this.channels;
      return this.channels.filter(c => (c.name || '').toLowerCase().includes(q));
    },
    visible() {
      if (this.query || this.expanded) return this.filtered;
      return this.filtered.slice(0, this.limit);
    },
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.channels {
  background: var(--c-bg);

  &__grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--sp-3);

    @include down($bp-lg) { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    @include down($bp-sm) { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--sp-2); }
  }

  &__empty {
    margin: var(--sp-6) 0 0;
    color: var(--c-muted);
  }

  &__more {
    display: flex;
    justify-content: center;
    margin-top: var(--sp-8);
  }

  &__chevron {
    transition: transform var(--dur) var(--ease);

    &.is-up { transform: rotate(180deg); }
  }
}

.search {
  position: relative;
  width: min(100%, 340px);

  @include down($bp-sm) { width: 100%; }

  &__icon {
    position: absolute;
    top: 50%;
    left: 14px;
    color: var(--c-muted);
    transform: translateY(-50%);
    pointer-events: none;
  }

  &__input { padding-left: 44px; }
}

.tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-4);
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  background: var(--c-surface);
  text-align: center;

  &__logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 16 / 10;

    img { max-width: 80%; max-height: 100%; object-fit: contain; }
  }

  @include down($bp-sm) { gap: var(--sp-2); padding: var(--sp-2) var(--sp-2) var(--sp-3); border-radius: var(--r-md); }

  &__name {
    font-size: var(--fs-sm);
    font-weight: var(--fw-bold);
    line-height: var(--lh-snug);
    color: var(--c-ink);

    @include down($bp-sm) { font-size: var(--fs-xs); }
  }

  &--skeleton {
    min-height: 150px;
    border: 0;
    background: linear-gradient(100deg, #E9ECF1 30%, #F1F3F6 50%, #E9ECF1 70%) 0 0 / 300% 100%;
    animation: shimmer 1.4s linear infinite;
  }
}

@keyframes shimmer {
  to { background-position: -300% 0; }
}
</style>
