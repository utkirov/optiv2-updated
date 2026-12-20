<template>
  <div class="lang" role="group" :aria-label="$t('utils.ru') + ' / ' + $t('utils.uz')">
    <button
        v-for="item in languages"
        :key="item.code"
        type="button"
        class="lang__btn"
        :class="{ 'is-active': current === item.code }"
        :aria-pressed="current === item.code ? 'true' : 'false'"
        :title="item.name"
        @click="setLocale(item.code)"
    >
      {{ item.short }}
    </button>
  </div>
</template>

<script>
// Раньше здесь был выпадающий список PrimeVue с флагами. Языков всего два,
// поэтому переключатель — две кнопки: выбор виден сразу и делается в один клик.
export default {
  name: "changeLanguage",
  data() {
    return {
      current: localStorage.getItem('lang') || 'ru',
      languages: [
        {code: 'ru', short: 'RU', name: this.$t('utils.ru')},
        {code: 'uz', short: 'UZ', name: this.$t('utils.uz')},
      ]
    };
  },
  created() {
    this.$i18n.locale = this.current
  },
  methods: {
    setLocale(code) {
      if (code === this.current) return
      localStorage.setItem('lang', code)
      // Перезагрузка нужна: часть данных (баннеры, услуги) приходит с API
      // уже на выбранном языке и запрашивается один раз при загрузке.
      window.location.reload();
    },
  },
}
</script>

<style lang="scss" scoped>
.lang {
  display: inline-flex;
  padding: 3px;
  border-radius: var(--r-pill);
  background: var(--c-bg);
  border: 1px solid var(--c-line);

  &__btn {
    min-width: 40px;
    height: 28px;
    padding: 0 10px;
    border: 0;
    border-radius: var(--r-pill);
    background: transparent;
    color: var(--c-muted);
    font: inherit;
    font-size: var(--fs-xs);
    font-weight: var(--fw-bold);
    letter-spacing: .04em;
    transition: background-color var(--dur) var(--ease), color var(--dur) var(--ease);

    &:hover { color: var(--c-ink); }
    &:focus-visible { outline: none; box-shadow: var(--ring); }

    &.is-active {
      background: var(--c-surface);
      color: var(--c-ink);
      box-shadow: var(--shadow-sm);
    }
  }
}
</style>
