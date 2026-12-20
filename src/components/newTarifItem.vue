<template>
  <article class="tcard">
    <header class="tcard__head">
      <h3 class="tcard__name">{{ lineName }} {{ tariff.name }}</h3>
      <p class="tcard__speed">
        <span class="tcard__speed-num">{{ headlineSpeed }}</span>
        <span class="tcard__speed-unit">{{ $t('tariff.mbs') }}</span>
      </p>

      <ul class="tcard__schedule">
        <li v-if="tariff.fulltime">
          <ui-icon name="clock" size="16"/>
          {{ $t('home.tariffs.allDay') }}
        </li>
        <template v-else>
          <li>
            <ui-icon name="moon" size="16"/>
            <span>{{ tariff.nighttime }}</span>
            <strong>{{ tariff.night_speed }} {{ $t('tariff.mbs') }}</strong>
          </li>
          <li>
            <ui-icon name="sun" size="16"/>
            <span>{{ tariff.daytime }}</span>
            <strong>{{ tariff.daytime_speed }} {{ $t('tariff.mbs') }}</strong>
          </li>
        </template>
      </ul>
    </header>

    <div class="tcard__price">
      <p class="tcard__amount">
        <span class="tcard__amount-num">{{ format(animatedPrice) }}</span>
        <span class="tcard__amount-unit">{{ $t('home.tariffs.perMonth') }}</span>
      </p>
      <p class="tcard__meta" :class="{ 'is-hidden': period === 1 }" :aria-hidden="period === 1 ? 'true' : null">
        <s>{{ format(tariff.price) }}</s>
        <span>{{ $t('home.tariffs.total', { sum: format(totalPrice), n: period }) }}</span>
      </p>
    </div>

    <ul class="tcard__features">
      <li><ui-icon name="check" size="18"/>{{ $t('home.tariffs.unlimited') }}</li>
      <li><ui-icon name="check" size="18"/>{{ $t('home.tariffs.tasix', { speed: tariff.tasix_speed }) }}</li>
      <li v-if="tariff.tv"><ui-icon name="check" size="18"/>{{ tariff.tv }}</li>
    </ul>

    <button type="button" class="ui-btn ui-btn--block tcard__cta" @click="connect">
      {{ $t('tarifBlock.connect') }}
    </button>
  </article>
</template>

<script>
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "tariffCard",
  components: {uiIcon},
  props: {
    tariff: {type: Object, required: true},
    lineName: {type: String, default: ''},
    // Срок подписки в месяцах и скидка за него — выбираются одни на весь блок
    period: {type: Number, default: 1},
    discount: {type: Number, default: 0},
  },
  data() {
    return {animatedPrice: 0, rafId: null};
  },
  computed: {
    headlineSpeed() {
      const t = this.tariff;
      return t.fulltime ? t.speed : Math.max(t.night_speed || 0, t.daytime_speed || 0);
    },
    monthlyPrice() {
      return Math.round(this.tariff.price * (1 - this.discount));
    },
    totalPrice() {
      return Math.round(this.tariff.price * this.period * (1 - this.discount));
    },
  },
  watch: {
    monthlyPrice: {
      immediate: true,
      handler(to, from) {
        this.animate(from != null ? from : to, to);
      },
    },
  },
  beforeDestroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
  },
  methods: {
    connect() {
      const t = this.tariff;
      // Формат полей тот же, что ждёт /send-ticket
      this.$emit('connect', {
        name: `${this.lineName} ${t.name}`,
        period: this.period,
        currentPrice: this.monthlyPrice,
        currentSpeed: t.fulltime ? t.speed : `${t.night_speed} / ${t.daytime_speed}`,
      });
    },
    format(val) {
      return val ? String(val).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') : '0';
    },
    // Плавная смена цены при переключении срока подписки
    animate(from, to) {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (from === to || reduce) {
        this.animatedPrice = to;
        return;
      }
      const duration = 400;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        this.animatedPrice = Math.round(from + (to - from) * eased);
        this.rafId = p < 1 ? requestAnimationFrame(tick) : null;
      };
      this.rafId = requestAnimationFrame(tick);
    },
  },
};
</script>

<style lang="scss" scoped>
.tcard {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: var(--sp-6);
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  background: var(--c-surface);
  transition: border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease);

  &:hover {
    border-color: var(--c-line-strong);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }

  &__head {
    padding-bottom: var(--sp-5);
    border-bottom: 1px solid var(--c-line);
  }

  &__name {
    margin: 0;
    font-size: var(--fs-md);
    font-weight: var(--fw-bold);
    color: var(--c-muted);
  }

  &__speed {
    display: flex;
    align-items: baseline;
    gap: 6px;
    margin: var(--sp-2) 0 var(--sp-3);
    color: var(--c-ink);

    &-num {
      font-size: 48px;
      font-weight: var(--fw-extrabold);
      line-height: 1;
      letter-spacing: -.03em;
      font-variant-numeric: tabular-nums;
    }

    &-unit {
      font-size: var(--fs-md);
      font-weight: var(--fw-bold);
      color: var(--c-ink-2);
    }
  }

  &__schedule {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 52px; // две строки — карточки с одной строкой не «проседают»

    li {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: var(--fs-sm);
      color: var(--c-muted);

      .ui-icon { flex: none; color: var(--c-accent); }
      strong { margin-left: auto; font-weight: var(--fw-bold); color: var(--c-ink-2); white-space: nowrap; }
    }
  }

  &__price { padding: var(--sp-5) 0; }

  &__amount {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0;

    &-num {
      font-size: 30px;
      font-weight: var(--fw-extrabold);
      letter-spacing: -.02em;
      color: var(--c-ink);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    &-unit { font-size: var(--fs-sm); font-weight: var(--fw-semibold); color: var(--c-muted); }
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 8px;
    min-height: 20px;
    margin: 6px 0 0;
    font-size: var(--fs-sm);
    color: var(--c-success);
    font-weight: var(--fw-semibold);
    transition: opacity var(--dur) var(--ease);

    s { color: var(--c-muted); font-weight: var(--fw-medium); }

    // Место под строку держим всегда, чтобы карточки не прыгали при смене срока
    &.is-hidden { opacity: 0; }
  }

  &__features {
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
    margin-bottom: var(--sp-6);

    li {
      display: flex;
      gap: var(--sp-2);
      font-size: var(--fs-sm);
      line-height: 1.45;
      color: var(--c-ink-2);

      .ui-icon { flex: none; margin-top: 1px; color: var(--c-success); }
    }
  }

  &__cta { margin-top: auto; }
}
</style>
