<template>
  <section class="phero">
    <div class="ui-container phero__grid" :class="{ 'phero__grid--single': !$slots.aside }">
      <div class="phero__copy">
        <nav v-if="crumbs.length" class="crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <router-link :to="{ name: 'home' }">{{ $t('pageHero.home') }}</router-link>
            </li>
            <li v-for="(c, i) in crumbs" :key="i">
              <ui-icon name="chevronRight" size="14"/>
              <router-link v-if="c.to && i < crumbs.length - 1" :to="c.to">{{ c.label }}</router-link>
              <span v-else aria-current="page">{{ c.label }}</span>
            </li>
          </ol>
        </nav>

        <span v-if="eyebrow" class="ui-eyebrow">{{ eyebrow }}</span>
        <h1 class="ui-h1">{{ title }}</h1>
        <p v-if="lead" class="ui-lead phero__lead">{{ lead }}</p>

        <div v-if="$slots.actions" class="phero__actions">
          <slot name="actions"/>
        </div>

        <slot/>
      </div>

      <div v-if="$slots.aside" class="phero__aside">
        <slot name="aside"/>
      </div>
    </div>
  </section>
</template>

<script>
// Первый экран внутренних страниц: хлебные крошки, заголовок h1,
// подзаголовок, кнопки и необязательная правая колонка (картинка, карточка).
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "pageHero",
  components: {uiIcon},
  props: {
    title: {type: String, required: true},
    eyebrow: {type: String, default: ''},
    lead: {type: String, default: ''},
    // [{ label, to? }] — последний пункт считается текущей страницей
    crumbs: {type: Array, default: () => []},
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.phero {
  overflow: hidden;
  padding-block: clamp(24px, 3vw, 40px) clamp(48px, 6vw, 88px);
  background:
      radial-gradient(60% 80% at 100% 0%, rgba(26, 163, 224, .12) 0%, rgba(26, 163, 224, 0) 60%),
      radial-gradient(50% 70% at 0% 100%, rgba(215, 38, 44, .07) 0%, rgba(215, 38, 44, 0) 60%),
      var(--c-surface);

  &__grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
    align-items: center;
    gap: clamp(32px, 5vw, 80px);

    @include down($bp-md) { grid-template-columns: 1fr; }

    &--single { grid-template-columns: minmax(0, 820px); }
  }

  &__lead { max-width: 600px; }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--sp-3);
    margin-top: var(--sp-8);

    @include down($bp-sm) { ::v-deep .ui-btn { flex: 1 1 100%; } }
  }
}

.crumbs {
  margin-bottom: clamp(24px, 3vw, 40px);

  ol {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: var(--fs-sm);
    color: var(--c-muted);

    .ui-icon { color: var(--c-line-strong); }
  }

  a {
    color: var(--c-muted);

    &:hover { color: var(--c-ink); }
  }

  [aria-current] { color: var(--c-ink); font-weight: var(--fw-semibold); }
}
</style>
