<template>
  <section class="ui-section steps-section">
    <div class="ui-container">
      <div class="ui-head">
        <div class="ui-head__text">
          <span class="ui-eyebrow">{{ $t('internetPage.connect.eyebrow') }}</span>
          <h2 class="ui-h2">{{ $t('internet.connect.title') }}</h2>
        </div>
        <a class="ui-btn" href="#lead" @click.prevent="toLead">
          {{ $t('contactBlock.input.createApplication') }}
          <ui-icon name="arrowRight" size="20"/>
        </a>
      </div>

      <ol class="steps">
        <li v-for="(key, i) in keys" :key="key" class="step">
          <span class="step__num" aria-hidden="true">{{ i + 1 }}</span>
          <h3 class="step__title">{{ $t(`internet.connect.steps.${key}.title`) }}</h3>
          <p class="step__text">{{ $t(`internet.connect.steps.${key}.body`) }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script>
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "internet-connect",
  components: {uiIcon},
  data() {
    return {keys: ['first', 'second', 'third']};
  },
  methods: {
    // Форма заявки (support.vue) стоит ниже на странице; если её нет — на контакты
    toLead() {
      const el = document.getElementById('lead');
      if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
      else this.$router.push({name: 'contact'});
    },
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.steps-section { background: var(--c-bg); }

.steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--sp-8);
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: none;

  // Линия, соединяющая шаги
  &::before {
    content: "";
    position: absolute;
    top: 24px;
    left: 24px;
    right: 24px;
    height: 2px;
    background: repeating-linear-gradient(90deg, var(--c-line-strong) 0 8px, transparent 8px 14px);
  }

  @include down($bp-md) {
    grid-template-columns: 1fr;
    gap: var(--sp-6);

    &::before {
      top: 24px;
      bottom: 24px;
      left: 23px;
      right: auto;
      width: 2px;
      height: auto;
      background: repeating-linear-gradient(180deg, var(--c-line-strong) 0 8px, transparent 8px 14px);
    }
  }
}

.step {
  position: relative;

  @include down($bp-md) { padding-left: 72px; }

  &__num {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    margin-bottom: var(--sp-5);
    border-radius: 50%;
    background: var(--c-ink);
    color: #fff;
    font-size: var(--fs-lg);
    font-weight: var(--fw-extrabold);
    box-shadow: 0 0 0 6px var(--c-bg); // разрывает пунктир вокруг номера

    @include down($bp-md) { position: absolute; top: 0; left: 0; margin: 0; }
  }

  &:last-child .step__num { background: var(--c-brand); }

  &__title {
    margin: 0 0 var(--sp-2);
    font-size: var(--fs-h3);
    font-weight: var(--fw-bold);
    line-height: var(--lh-snug);
    color: var(--c-ink);
  }

  &__text {
    max-width: 340px;
    margin: 0;
    line-height: var(--lh-normal);
    color: var(--c-muted);
  }
}
</style>
