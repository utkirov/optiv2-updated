<template>
  <section class="ui-section areas">
    <div class="ui-container">
      <div class="ui-head">
        <div class="ui-head__text">
          <span class="ui-eyebrow">{{ $t('coveragePage.areas.eyebrow') }}</span>
          <h2 class="ui-h2">{{ $t('coveragePage.areas.title') }}</h2>
        </div>
      </div>

      <ul v-if="loading" class="areas__grid" aria-hidden="true">
        <li v-for="n in 8" :key="n" class="area area--skeleton"></li>
      </ul>

      <ul v-else class="areas__grid">
        <li v-for="d in districts" :key="d.id">
          <details class="area">
            <summary class="area__head">
              <span class="area__icon"><ui-icon name="pin" size="20"/></span>
              <span class="area__text">
                <strong>{{ d.name }}</strong>
                <span>{{ $t('coveragePage.areas.streets', { n: streetsOf(d).length }) }}</span>
              </span>
              <ui-icon name="chevronDown" size="20" class="area__chevron"/>
            </summary>
            <ul class="area__streets">
              <li v-for="s in streetsOf(d)" :key="s.id">
                <button type="button" @click="$emit('pick', d.id, s.id)">{{ s.name }}</button>
              </li>
            </ul>
          </details>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "coverage-areas",
  components: {uiIcon},
  props: {
    districts: {type: Array, default: () => []},
    streetsByDistrict: {type: Object, default: () => ({})},
    loading: {type: Boolean, default: false},
  },
  methods: {
    streetsOf(d) {
      return this.streetsByDistrict[d.id] || [];
    },
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.areas {
  background: var(--c-surface);

  &__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: var(--sp-3);
    margin: 0;
    padding: 0;
    list-style: none;

    @include down($bp-md) { grid-template-columns: 1fr; }
  }
}

.area {
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  background: var(--c-bg);

  &--skeleton {
    min-height: 82px;
    border: 0;
    background: linear-gradient(100deg, #E9ECF1 30%, #F1F3F6 50%, #E9ECF1 70%) 0 0 / 300% 100%;
    animation: shimmer 1.4s linear infinite;
  }

  &__head {
    display: flex;
    align-items: center;
    gap: var(--sp-4);
    padding: var(--sp-4) var(--sp-5);
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker { display: none; }
    &:focus-visible { outline: none; box-shadow: var(--ring); border-radius: var(--r-lg); }
  }

  &__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: var(--r-md);
    background: var(--c-brand-soft);
    color: var(--c-brand);
  }

  &__text {
    display: flex;
    flex-direction: column;
    margin-right: auto;

    strong { font-size: var(--fs-lg); color: var(--c-ink); }
    span { font-size: var(--fs-sm); color: var(--c-muted); }
  }

  &__chevron {
    color: var(--c-muted);
    transition: transform var(--dur) var(--ease);
  }

  &[open] &__chevron { transform: rotate(180deg); }

  &__streets {
    display: flex;
    flex-wrap: wrap;
    gap: var(--sp-2);
    margin: 0;
    padding: 0 var(--sp-5) var(--sp-5);
    list-style: none;

    button {
      padding: 6px 12px;
      border: 1px solid var(--c-line);
      border-radius: var(--r-pill);
      background: var(--c-surface);
      color: var(--c-ink-2);
      font: inherit;
      font-size: var(--fs-sm);
      transition: border-color var(--dur) var(--ease), color var(--dur) var(--ease);

      &:hover { border-color: var(--c-accent); color: var(--c-accent); }
      &:focus-visible { outline: none; box-shadow: var(--ring); }
    }
  }
}

@keyframes shimmer {
  to { background-position: -300% 0; }
}
</style>
