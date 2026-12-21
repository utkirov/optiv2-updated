<template>
  <div>
    <!-- Прайс-лист работ -->
    <section class="ui-section prices">
      <div class="ui-container">
        <div class="ui-head">
          <div class="ui-head__text">
            <span class="ui-eyebrow">{{ $t('servicesPage.price.eyebrow') }}</span>
            <h2 class="ui-h2">{{ $t('servicesPage.price.title') }}</h2>
            <p class="ui-lead">{{ $t('servicesPage.price.note') }}</p>
          </div>
        </div>

        <ul v-if="loading" class="plist" aria-hidden="true">
          <li v-for="n in 6" :key="n" class="plist__sk"></li>
        </ul>

        <p v-else-if="error" class="prices__empty">{{ $t('servicesPage.empty') }}</p>

        <ul v-else class="plist">
          <li v-for="item in works" :key="item.id" class="prow">
            <div class="prow__text">
              <h3 class="prow__name">{{ item.name }}</h3>
              <p v-if="item.text" class="prow__desc">{{ item.text }}</p>
            </div>
            <div class="prow__side">
              <span class="prow__price" :class="{ 'prow__price--text': !item.amount }">{{ item.priceLabel }}</span>
              <button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" @click="$emit('order', item.name)">
                {{ $t('servicesPage.order') }}
              </button>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- TopGEAR: ускорение на ночь -->
    <section v-if="boosts.length" class="ui-section ui-section--dark topgear">
      <div class="ui-container">
        <div class="ui-head">
          <div class="ui-head__text">
            <span class="ui-eyebrow">{{ $t('servicesPage.topgear.eyebrow') }}</span>
            <h2 class="ui-h2">{{ $t('servicesPage.topgear.title') }}</h2>
            <p class="ui-lead">{{ $t('servicesPage.topgear.text') }}</p>
          </div>
        </div>

        <ul class="stages">
          <li v-for="(item, i) in boosts" :key="item.id" class="stage" :class="{ 'stage--top': i === boosts.length - 1 }">
            <span class="stage__label">{{ item.stage }}</span>
            <p class="stage__speed">
              <span class="stage__num">{{ item.speed || '—' }}</span>
              <span class="stage__unit">{{ $t('tariff.mbs') }}</span>
            </p>
            <p class="stage__caption">
              <ui-icon name="moon" size="16"/>
              {{ $t('servicesPage.topgear.speedCaption') }} · {{ $t('servicesPage.topgear.window') }}
            </p>
            <p class="stage__price">{{ item.priceLabel }}</p>
            <button type="button" class="ui-btn ui-btn--block" :class="{ 'ui-btn--light': i !== boosts.length - 1 }" @click="$emit('order', item.name)">
              {{ $t('servicesPage.order') }}
            </button>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script>
import axios from "axios";
import uiIcon from "@/components/ui/uiIcon";

// Цена приходит строкой и местами с мусором («100000 сум сум сум»).
// Берём первое число и форматируем сами; если числа нет — это текст
// вроде «Договорная», показываем как есть.
function parsePrice(raw, currency) {
  const str = String(raw || '').trim();
  const m = /\d[\d\s]*/.exec(str);
  if (!m) return {amount: null, priceLabel: str};
  const amount = Number(m[0].replace(/\s/g, ''));
  return {amount, priceLabel: `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}\u00A0${currency}`};
}

export default {
  name: "serviceItems",
  components: {uiIcon},
  data() {
    return {
      services: [],
      loading: true,
      error: false,
    };
  },
  computed: {
    // TopGEAR — это не работа мастера, а ускорение, поэтому отдельный блок
    boosts() {
      return this.services.filter(s => /topgear/i.test(s.name));
    },
    works() {
      return this.services.filter(s => !/topgear/i.test(s.name));
    },
  },
  async created() {
    const lang = localStorage.getItem('lang') || 'ru';
    try {
      const res = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getAdditionalService?lang=${lang}`);
      const currency = this.$t('tariff.sum');
      this.services = (res.data.data.list || []).map(s => {
        const speed = /(\d+)\s*(Мбит|Mbit)/i.exec(s.text || '');
        const stage = /stage\s*\d+/i.exec(s.name || '');
        return {
          ...s,
          ...parsePrice(s.price, currency),
          speed: speed ? Number(speed[1]) : null,
          stage: stage ? stage[0].replace(/stage/i, 'Stage') : s.name,
        };
      });
    } catch (e) {
      this.error = true;
    } finally {
      this.loading = false;
    }
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.prices {
  background: var(--c-surface);

  &__empty { color: var(--c-muted); }
}

.plist {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--c-line);

  &__sk {
    height: 88px;
    margin-top: var(--sp-2);
    border-radius: var(--r-md);
    background: linear-gradient(100deg, #E9ECF1 30%, #F1F3F6 50%, #E9ECF1 70%) 0 0 / 300% 100%;
    animation: shimmer 1.4s linear infinite;
  }
}

.prow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-8);
  padding: var(--sp-5) 0;
  border-bottom: 1px solid var(--c-line);

  @include down($bp-sm) {
    flex-direction: column;
    align-items: stretch;
    gap: var(--sp-3);
  }

  &__text { max-width: 720px; }

  &__name {
    margin: 0;
    font-size: var(--fs-lg);
    font-weight: var(--fw-bold);
    color: var(--c-ink);
  }

  &__desc {
    margin: 4px 0 0;
    font-size: var(--fs-sm);
    line-height: var(--lh-normal);
    color: var(--c-muted);
  }

  &__side {
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--sp-5);

    @include down($bp-sm) { justify-content: space-between; }
  }

  &__price {
    min-width: 130px;
    font-size: var(--fs-lg);
    font-weight: var(--fw-extrabold);
    color: var(--c-ink);
    text-align: right;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;

    &--text { font-size: var(--fs-md); font-weight: var(--fw-bold); color: var(--c-ink-2); }

    @include down($bp-sm) { min-width: 0; text-align: left; }
  }
}

.topgear {
  background:
      radial-gradient(50% 70% at 100% 0%, rgba(26, 163, 224, .2), rgba(26, 163, 224, 0) 70%),
      radial-gradient(40% 60% at 0% 100%, rgba(215, 38, 44, .16), rgba(215, 38, 44, 0) 70%),
      var(--c-dark);
}

.stages {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--sp-4);
  margin: 0;
  padding: 0;
  list-style: none;

  @include down($bp-md) { grid-template-columns: 1fr; }
}

.stage {
  display: flex;
  flex-direction: column;
  padding: var(--sp-6);
  border: 1px solid rgba(255, 255, 255, .12);
  border-radius: var(--r-lg);
  background: rgba(255, 255, 255, .04);

  &--top {
    border-color: rgba(255, 122, 126, .5);
    background: linear-gradient(160deg, rgba(215, 38, 44, .22), rgba(215, 38, 44, .06));
  }

  &__label {
    align-self: flex-start;
    padding: 4px 10px;
    border-radius: var(--r-pill);
    background: rgba(255, 255, 255, .1);
    font-size: var(--fs-xs);
    font-weight: var(--fw-bold);
    letter-spacing: .04em;
    text-transform: uppercase;
  }

  &__speed {
    display: flex;
    align-items: baseline;
    gap: 6px;
    margin: var(--sp-5) 0 var(--sp-2);
  }

  &__num {
    font-size: 56px;
    font-weight: var(--fw-extrabold);
    line-height: 1;
    letter-spacing: -.03em;
  }

  &__unit { font-weight: var(--fw-bold); color: var(--c-text-2); }

  &__caption {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    font-size: var(--fs-sm);
    color: var(--c-text-muted);

    .ui-icon { color: #7FD3F5; }
  }

  &__price {
    margin: var(--sp-6) 0 var(--sp-5);
    padding-top: var(--sp-5);
    border-top: 1px solid rgba(255, 255, 255, .12);
    font-size: 24px;
    font-weight: var(--fw-extrabold);
  }

  .ui-btn { margin-top: auto; }
}

@keyframes shimmer {
  to { background-position: -300% 0; }
}
</style>
