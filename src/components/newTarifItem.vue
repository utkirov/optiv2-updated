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
      <h4>
        <vs-switch v-model="is3MonthActive"></vs-switch>
        3 oy - 5% - {{ musk(calcPriceForPeriod(3, 0.05)) }} {{ $t('tariff.sum') }}
      </h4>
      <h4>
        <vs-switch v-model="is6MonthActive"></vs-switch>
        6 oy - 15% - {{ musk(calcPriceForPeriod(6, 0.15)) }} {{ $t('tariff.sum') }}
      </h4>
      <h4>
        <vs-switch v-model="is12MonthActive"></vs-switch>
        12 oy - 30% - {{ musk(calcPriceForPeriod(12, 0.3)) }} {{ $t('tariff.sum') }}
      </h4>
    </div>

    <!-- ИТОГОВАЯ ЦЕНА -->
    <div class="price">
      <h2>{{ musk(currentMonthlyPrice) }}</h2>
      <h4>{{ $t('tariff.month') }}/{{ $t('tariff.sum') }}</h4>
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
    return { selectedPeriod: 1 };
  },
  computed: {
    is3MonthActive: { get() { return this.selectedPeriod === 3 }, set(val) { this.selectedPeriod = val ? 3 : 1 } },
    is6MonthActive: { get() { return this.selectedPeriod === 6 }, set(val) { this.selectedPeriod = val ? 6 : 1 } },
    is12MonthActive: { get() { return this.selectedPeriod === 12 }, set(val) { this.selectedPeriod = val ? 12 : 1 } },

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
    }
  }
}
</script>

<style lang="scss" scoped>
@import "src/scss/vars";

.tariffItem {
  background: #fff; padding: 2rem; border-radius: 2.5rem; display: flex; flex-direction: column; gap: 15px; min-height: 600px;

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
  h3 { font-size: 1rem; text-align: center; font-weight: bold; margin-bottom: 10px; }
  h4 { display: flex; gap: 10px; align-items: center; font-size: 0.85rem; margin-bottom: 8px; font-weight: 500; }
}

.price {
  text-align: center; margin: 15px 0;
  h2 { font-size: 2.5rem; font-weight: bold; font-family: 'Orbitron', sans-serif; margin-bottom: -5px; color: #000; }
  h4 { font-size: 1rem; color: #666; }
}

.additions {
  display: flex; flex-direction: column; gap: 10px; border-top: 1px solid #eee; padding-top: 15px;
  &__item { text-align: center; h5 { font-size: 0.75rem; font-weight: bold; margin-bottom: 2px; } h6 { font-size: 0.8rem; margin: 0; color: #444; } }
}

.connect button { width: 100%; justify-content: center; margin-top: 10px; }
</style>