<template>
  <section class="ui-section features">
    <div class="ui-container">
      <div class="ui-head">
        <div class="ui-head__text">
          <span class="ui-eyebrow">{{ $t('aboutPage.featuresEyebrow') }}</span>
          <h2 class="ui-h2">{{ $t('aboutPage.featuresTitle') }}</h2>
        </div>
      </div>

      <ul class="features__grid">
        <li v-for="item in items" :key="item.key" class="feature">
          <span class="feature__icon" :class="`feature__icon--${item.tone}`">
            <ui-icon :name="item.icon" size="28"/>
          </span>
          <h3 class="feature__title">{{ $t(`aboutUs.features.${item.key}`) }}</h3>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "about-info",
  components: {uiIcon},
  data() {
    return {
      items: [
        {key: 'first', icon: 'globe', tone: 'accent'},
        {key: 'second', icon: 'speed', tone: 'brand'},
        {key: 'third', icon: 'headset', tone: 'accent'},
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.features {
  background: var(--c-bg);

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--sp-4);
    margin: 0;
    padding: 0;
    list-style: none;

    @include down($bp-md) { grid-template-columns: 1fr; }
  }
}

.feature {
  display: flex;
  flex-direction: column;
  gap: var(--sp-8);
  padding: var(--sp-8) var(--sp-6);
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  background: var(--c-surface);

  @include down($bp-md) { flex-direction: row; align-items: center; gap: var(--sp-5); padding: var(--sp-5); }

  &__icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    border-radius: var(--r-md);

    &--brand { background: var(--c-brand-soft); color: var(--c-brand); }
    &--accent { background: var(--c-accent-soft); color: var(--c-accent); }
  }

  &__title {
    margin: 0;
    font-size: var(--fs-h3);
    font-weight: var(--fw-bold);
    line-height: var(--lh-snug);
    color: var(--c-ink);

    @include down($bp-md) { font-size: var(--fs-lg); }
  }
}
</style>
