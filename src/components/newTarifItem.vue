<template>
  <article class="tariffItem" :class="{'only-one': tariffItem.fulltime}">
    <div class="tariffItem__title">
      <h2>
        {{ tariffName }} {{ tariffItem.name }}
      </h2>
    </div>

    <!-- БЛОК СКОРОСТЕЙ -->
    <div class="tariffItem__speed">

      <!-- Круг 1: Ночная скорость (показываем только если НЕ fulltime) -->
      <div class="speed__container" v-if="!tariffItem.fulltime">
        <div class="speed__block">
          <div class="speed__title active">
            <h3>{{ tariffItem.night_speed }}</h3>
            <h5>{{ $t('tariff.mbs') }}</h5>
          </div>
        </div>
        <h3 class="speed__container-speed">{{ tariffItem.nighttime }}</h3>
      </div>

      <!-- Круг 2: Дневная скорость или 24/7 -->
      <div class="speed__container">
        <div class="speed__block">
          <div class="speed__title active">
            <h3 v-if="tariffItem.fulltime">{{ tariffItem.speed }}</h3>
            <h3 v-else>{{ tariffItem.daytime_speed }}</h3>
            <h5>{{ $t('tariff.mbs') }}</h5>
          </div>
        </div>
        <h3 v-if="tariffItem.fulltime" class="speed__container-speed">24/7</h3>
        <h3 v-else class="speed__container-speed">{{ tariffItem.daytime }}</h3>
      </div>
    </div>

    <!-- ВЫБОР ПОДПИСКИ -->
    <div class="subscribe">
      <h3>{{ $t('tariff.subscribe') }}</h3>
      <div class="subscribe__pills">
        <button class="subscribe__pill" :class="{ active: selectedPeriod === 3 }" @click="selectedPeriod = selectedPeriod === 3 ? 1 : 3">
          3 {{ $t('tariff.month') }}<em>−5%</em>
        </button>
        <button class="subscribe__pill" :class="{ active: selectedPeriod === 6 }" @click="selectedPeriod = selectedPeriod === 6 ? 1 : 6">
          6 {{ $t('tariff.month') }}<em>−15%</em>
        </button>
        <button class="subscribe__pill" :class="{ active: selectedPeriod === 12 }" @click="selectedPeriod = selectedPeriod === 12 ? 1 : 12">
          12 {{ $t('tariff.month') }}<em>−30%</em>
        </button>
      </div>
    </div>

    <!-- ИТОГОВАЯ ЦЕНА -->
    <div class="price" :class="{ 'has-period': selectedPeriod > 1 }">
      <div class="price__main">
        <h2>{{ musk(animatedPrice) }}</h2>
        <h4>{{ $t('tariff.sum') }}/{{ $t('tariff.month') }}</h4>
      </div>
      <transition name="price-total">
        <div v-if="selectedPeriod > 1" class="price__total">
          <span class="price__total-amount">{{ musk(calcPriceForPeriod(selectedPeriod, currentDiscount)) }}</span>
          <span class="price__total-label">{{ $t('tariff.sum') }} / {{ selectedPeriod }} {{ $t('tariff.month') }}</span>
        </div>
      </transition>
    </div>

    <!-- ДОПОЛНИТЕЛЬНО -->
    <div class="additions">
      <div class="additions__item">
        <div class="additions__item-title"><h5>{{ $t('tariff.additions.first.title') }}</h5></div>
        <div class="additions__item-body"><h6>{{ $t('tariff.additions.first.body') }}</h6></div>
      </div>
      <div class="additions__item">
        <div class="additions__item-title"><h5>TAS-IX</h5></div>
        <div class="additions__item-body"><h6>{{ tariffItem.tasix_speed }} {{ $t('tariff.mbs') }}</h6></div>
      </div>
      <div class="additions__item">
        <div class="additions__item-title"><h5>Optimedia</h5></div>
        <div class="additions__item-body"><h6>{{ tariffItem.tv }}</h6></div>
      </div>
    </div>

    <div class="connect">
      <button class="btn" data-cursor-hover @click="sendTicket()">
        {{ $t('tarifBlock.connect') }}
      </button>
    </div>
  </article>
</template>

<script>
export default {
  props: {
    tariffItem: { type: Object },
    tariffName: { type: String },
    tariffIndex: { type: Number }
  },
  data() {
    return { selectedPeriod: 1, animatedPrice: 0, rafId: null };
  },
  watch: {
    currentMonthlyPrice: {
      immediate: true,
      handler(newVal, oldVal) {
        this.animateCounter(oldVal != null ? oldVal : newVal, newVal);
      }
    }
  },
  computed: {
    currentDiscount() {
      return this.selectedPeriod === 3 ? 0.05 : this.selectedPeriod === 6 ? 0.15 : this.selectedPeriod === 12 ? 0.3 : 0;
    },

    currentMonthlyPrice() {
      const discount = this.selectedPeriod === 3 ? 0.05 : this.selectedPeriod === 6 ? 0.15 : this.selectedPeriod === 12 ? 0.3 : 0;
      return Math.round(this.tariffItem.price * (1 - discount));
    }
  },
  methods: {
    calcPriceForPeriod(months, sale) {
      return Math.round((this.tariffItem.price * months) * (1 - sale));
    },
    sendTicket() {
      const speedStr = this.tariffItem.fulltime ? this.tariffItem.speed : `${this.tariffItem.night_speed} / ${this.tariffItem.daytime_speed}`;
      this.$emit('sendTicket', {
        name: `${this.tariffName} ${this.tariffItem.name}`,
        period: this.selectedPeriod,
        currentPrice: this.currentMonthlyPrice,
        currentSpeed: speedStr
      });
    },
    musk(val) {
      return val ? val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") : '0';
    },
    animateCounter(from, to) {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      if (from === to) { this.animatedPrice = to; return; }
      const duration = 480;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        // ease-out cubic: fast then decelerate to a stop
        const eased = 1 - Math.pow(1 - p, 3);
        this.animatedPrice = Math.round(from + (to - from) * eased);
        if (p < 1) {
          this.rafId = requestAnimationFrame(tick);
        } else {
          this.animatedPrice = to;
          this.rafId = null;
        }
      };
      this.rafId = requestAnimationFrame(tick);
    }
  }
}
</script>

<style lang="scss" scoped>
@import "src/scss/vars";

.tariffItem {
  background: #fff; padding: 2rem; border-radius: 2.5rem; display: flex; flex-direction: column; gap: 15px; height: 100%; box-sizing: border-box;

  &.only-one {
    .tariffItem__speed { display: flex; justify-content: center; }
  }

  &__title h2 { font-size: 1.8rem; font-weight: bold; text-align: center; color: #000; }

  &__speed { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin: 20px 0; }
}

.speed__container {
  display: flex; flex-direction: column; align-items: center;
  .speed__block {
    border: 0.2rem solid #F2F3F7; width: 140px; height: 140px; border-radius: 2.5rem; display: flex; justify-content: center; align-items: center;
    .speed__title.active {
      color: #5c67ff; text-align: center;
      h3 { font-size: 2.2rem; font-weight: bold; margin-bottom: -5px; }
      h5 { font-size: 0.8rem; opacity: 0.8; }
    }
  }
  &-speed { margin-top: 10px; font-size: 0.85rem; font-weight: 600; color: #333; }
}

.subscribe {
  h3 { font-size: 0.9rem; text-align: center; font-weight: 700; margin-bottom: 10px; color: #555; text-transform: uppercase; letter-spacing: 0.05em; }

  &__pills {
    display: flex;
    gap: 6px;
  }

  &__pill {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 4px;
    border-radius: 14px;
    border: 1.5px solid #e8eaff;
    background: #f8f9ff;
    cursor: pointer;
    font-size: 0.8rem;
    font-weight: 600;
    color: #555;
    transition: all 0.18s ease;
    line-height: 1.3;

    em {
      font-style: normal;
      font-size: 0.7rem;
      color: #5c67ff;
      font-weight: 700;
      margin-top: 2px;
    }

    &:hover { border-color: #5c67ff; background: #eef0ff; }

    &.active {
      background: #5c67ff;
      border-color: #5c67ff;
      color: #fff;
      box-shadow: 0 4px 12px rgba(92, 103, 255, 0.3);
      em { color: #c8ccff; }
    }
  }

}

.price {
  text-align: center;
  margin: 15px 0;

  &__main {
    display: block;
  }

  h2 {
    font-size: 2.5rem;
    font-weight: bold;
    font-family: 'Orbitron', sans-serif;
    margin: 0;
    color: #000;
    white-space: nowrap;
    /* font-size убран из перехода: .has-period h2 задаёт тот же 2.5rem,
       то есть размер не меняется, а браузер зря отслеживал layout-свойство. */
    transition: color 0.3s ease;
  }

  &.has-period h2 {
    font-size: 2.5rem;
  }

  h4 { font-size: 1rem; color: #666; margin: 0; }

  &__total {
    margin-top: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  &__total-amount {
    font-size: 1.2rem;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    color: #5c67ff;
    line-height: 1.2;
  }

  &__total-label {
    font-size: 0.78rem;
    color: #9fa3b8;
    font-weight: 500;
  }
}

// Анимация появления итоговой суммы
.price-total-enter-active { transition: all 0.3s ease; }
.price-total-leave-active { transition: all 0.15s ease; }
.price-total-enter { transform: translateY(-6px); opacity: 0; }
.price-total-leave-to { transform: translateY(-6px); opacity: 0; }

.additions {
  display: flex; flex-direction: column; gap: 10px; border-top: 1px solid #eee; padding-top: 15px;
  &__item { text-align: center; h5 { font-size: 0.75rem; font-weight: bold; margin-bottom: 2px; } h6 { font-size: 0.8rem; margin: 0; color: #444; } }
}

.connect button { width: 100%; justify-content: center; margin-top: 10px; }
</style>