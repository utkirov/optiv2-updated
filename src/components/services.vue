<template>
  <section class="ui-section services" :class="{ 'services--muted': muted }">
    <div class="ui-container">
      <div class="ui-head">
        <div class="ui-head__text">
          <span class="ui-eyebrow">{{ eyebrow || $t('home.services.eyebrow') }}</span>
          <h2 class="ui-h2">{{ title || $t('home.services.title') }}</h2>
        </div>
        <router-link :to="{ name: 'service' }" class="ui-btn ui-btn--secondary">
          {{ $t('home.services.all') }}
          <ui-icon name="arrowRight" size="20"/>
        </router-link>
      </div>

      <ul class="services__grid" :class="{ 'services__grid--3': visible.length === 3 }">
        <li v-for="item in visible" :key="item.key">
          <router-link :to="{ name: item.route }" class="svc">
            <span class="svc__icon" :class="`svc__icon--${item.tone}`">
              <ui-icon :name="item.icon" size="28"/>
            </span>
            <span class="svc__title">{{ $t(`servicesBlock.services.${item.key}`) }}</span>
            <ui-icon name="arrowUpRight" size="20" class="svc__arrow"/>
          </router-link>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import uiIcon from "@/components/ui/uiIcon";

// Карточки сервисов. Раньше иконки были растровыми иллюстрациями в стиле,
// не совпадавшем с остальным сайтом; теперь — линейные SVG из набора uiIcon.
export default {
  name: "services",
  components: {uiIcon},
  props: {
    // Ключи карточек для показа; пусто — все восемь
    only: {type: Array, default: () => []},
    eyebrow: {type: String, default: ''},
    title: {type: String, default: ''},
    muted: {type: Boolean, default: false},
  },
  data() {
    return {
      items: [
        {key: 'internet', icon: 'globe', route: 'internet', tone: 'brand'},
        {key: 'IPTV', icon: 'tv', route: 'tv', tone: 'accent'},
        {key: 'smartHome', icon: 'smartHome', route: 'service', tone: 'accent'},
        {key: 'security', icon: 'shield', route: 'service', tone: 'brand'},
        {key: 'IPPhone', icon: 'ipPhone', route: 'service', tone: 'brand'},
        {key: 'mediaPortal', icon: 'media', route: 'service', tone: 'accent'},
        {key: 'coLocation', icon: 'server', route: 'service', tone: 'accent'},
        {key: 'installationWork', icon: 'wrench', route: 'service', tone: 'brand'},
      ],
    };
  },
  computed: {
    visible() {
      if (!this.only.length) return this.items;
      return this.only.map(k => this.items.find(i => i.key === k)).filter(Boolean);
    },
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.services {
  background: var(--c-surface);

  &--muted { background: var(--c-bg); .svc { background: var(--c-surface); } }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--sp-4);

    &--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }

    @include down($bp-lg) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @include down(480px) { gap: var(--sp-3); }
  }
}

.svc {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--sp-8);
  height: 100%;
  min-height: 168px;
  padding: var(--sp-6);
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  background: var(--c-bg);
  color: var(--c-ink);
  transition: background-color var(--dur) var(--ease), border-color var(--dur) var(--ease),
              box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease);

  @include down(480px) { min-height: 140px; padding: var(--sp-4); gap: var(--sp-5); }

  &:hover {
    background: var(--c-surface);
    border-color: var(--c-line-strong);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
    color: var(--c-ink);

    .svc__arrow { opacity: 1; transform: translate(0, 0); }
  }

  &:focus-visible { outline: none; box-shadow: var(--ring); }

  &__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: var(--r-md);

    &--brand { background: var(--c-brand-soft); color: var(--c-brand); }
    &--accent { background: var(--c-accent-soft); color: var(--c-accent); }
  }

  &__title {
    font-size: var(--fs-lg);
    font-weight: var(--fw-bold);
    line-height: var(--lh-snug);

    @include down(480px) { font-size: var(--fs-md); }
  }

  &__arrow {
    position: absolute;
    top: var(--sp-6);
    right: var(--sp-6);
    color: var(--c-muted);
    opacity: 0;
    transform: translate(-4px, 4px);
    transition: opacity var(--dur) var(--ease), transform var(--dur) var(--ease);

    @media (hover: none) { display: none; }
  }
}
</style>
