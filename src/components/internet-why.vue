<template>
  <section class="ui-section why">
    <div class="ui-container">
      <div class="ui-head">
        <div class="ui-head__text">
          <span class="ui-eyebrow">{{ $t('internetPage.why.eyebrow') }}</span>
          <h2 class="ui-h2">{{ $t('internet.title') }}</h2>
        </div>
      </div>

      <ul class="why__grid">
        <li v-for="item in items" :key="item.key" class="benefit">
          <span class="benefit__icon" :class="`benefit__icon--${item.tone}`">
            <ui-icon :name="item.icon" size="26"/>
          </span>
          <h3 class="benefit__title">{{ $t(`internet.additions.${item.key}.title`) }}</h3>
          <p class="benefit__text">{{ $t(`internet.additions.${item.key}.body`) }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "internet-why",
  components: {uiIcon},
  data() {
    return {
      items: [
        {key: 'first', icon: 'bars', tone: 'accent'},
        {key: 'second', icon: 'speed', tone: 'brand'},
        {key: 'third', icon: 'battery', tone: 'accent'},
        {key: 'fourth', icon: 'card', tone: 'brand'},
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.why {
  background: var(--c-surface);

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--sp-4);

    @include down($bp-lg) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @include down($bp-sm) { grid-template-columns: 1fr; }
  }
}

.benefit {
  display: flex;
  flex-direction: column;
  padding: var(--sp-6);
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  background: var(--c-bg);

  &__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    margin-bottom: var(--sp-6);
    border-radius: var(--r-md);

    &--brand { background: var(--c-brand-soft); color: var(--c-brand); }
    &--accent { background: var(--c-accent-soft); color: var(--c-accent); }
  }

  &__title {
    margin: 0 0 var(--sp-2);
    font-size: var(--fs-lg);
    font-weight: var(--fw-bold);
    line-height: var(--lh-snug);
    color: var(--c-ink);
  }

  &__text {
    margin: 0;
    font-size: var(--fs-sm);
    line-height: var(--lh-normal);
    color: var(--c-muted);
  }
}
</style>
