<template>
  <article class="tariffItem" :class="{'only': !tariffItem.price_two}">
    <div class="tariffItem__title">
      <h2>
        {{ tariffName }}
        {{ tariffItem.name }}
      </h2>
    </div>

    <div class="tariffItem__speed">
      <!-- Блок скоростей -->
      <div v-if="tariffItem.price_two" class="speed__container">
        <div class="speed__block">
          <div :class="{'active': !switchDay}" class="speed__title">
            <h3>{{ tariffItem.daytime_speed_one }}</h3>
            <h5>{{ $t('tariff.mbs') }}</h5>
          </div>

          <div :class="{'active': switchDay}" class="speed__title">
            <h3>{{ tariffItem.daytime_speed_two }}</h3>
            <h5>{{ $t('tariff.mbs') }}</h5>
          </div>
        </div>
        <h3 class="speed__container-speed">00:00 - 18:00</h3>
      </div>
      
      <div class="speed__container">
        <div class="speed__block">
          <div class="speed__title">
            <h3 v-if="tariffItem.price_two">{{ tariffItem.nighttime_speed }}</h3>
            <h3 v-else>{{ tariffItem.daytime_speed }}</h3>
            <h5>{{ $t('tariff.mbs') }}</h5>
          </div>
        </div>
        <h3 v-if="tariffItem.price_two" class="speed__container-speed">18:00 - 00:00</h3>
        <h3 v-else class="speed__container-speed">24/7</h3>
      </div>
    </div>

    <div class="select__speed">
      <h4>{{ $t('tariff.speed') }}</h4>
      <div class="selector">
        <div class="selector__item">
          <h3 v-if="tariffItem.price_two">{{ tariffItem.daytime_speed_one }}</h3>
          <h3 v-else>{{ tariffItem.daytime_speed }}</h3>
          <h5>{{ $t('tariff.mbs') }}</h5>
        </div>
        <div class="selector__switcher">
          <vs-switch v-model="switchDay" v-if="tariffItem.price_two"></vs-switch>
          <div v-else style="width: 50px; height: 30px;"></div>
        </div>
        <div class="selector__item">
          <h3 v-if="tariffItem.price_two">{{ tariffItem.daytime_speed_two }}</h3>
          <h3 v-else>{{ tariffItem.nighttime_speed }}</h3>
          <h5>{{ $t('tariff.mbs') }}</h5>
        </div>
      </div>
    </div>

    <div class="subscribe">
      <h3>{{ $t('tariff.subscribe') }}</h3>

      <!-- 
        Используем вычисляемые свойства (is3MonthActive и т.д.) для v-model.
        Это решает проблему двойного клика: включение одного автоматически выключает другие.
      -->
      <h4>
        <vs-switch v-model="is3MonthActive"></vs-switch>
        3 {{ $t('tariff.month') }} - 5% - {{ musk(calcPriceForPeriod(3, 0.05)) }} {{ $t('tariff.sum') }}
      </h4>

      <h4>
        <vs-switch v-model="is6MonthActive"></vs-switch>
        6 {{ $t('tariff.month') }} - 15% - {{ musk(calcPriceForPeriod(6, 0.15)) }} {{ $t('tariff.sum') }}
      </h4>

      <h4>
        <vs-switch v-model="is12MonthActive"></vs-switch>
        12 {{ $t('tariff.month') }} - 30% - {{ musk(calcPriceForPeriod(12, 0.3)) }} {{ $t('tariff.sum') }}
      </h4>
    </div>

    <div class="price">
      <!-- Отображаем текущую цену за месяц -->
      <h2>{{ musk(currentMonthlyPrice) }}</h2>
      <h4>{{ $t('tariff.month') }}/{{ $t('tariff.sum') }}</h4>

      <!-- БЛОК С ЭКОНОМИЕЙ (Автоматический расчет) -->
      <div v-if="totalSavings > 0" class="savings-info">
        Экономия: {{ musk(totalSavings) }} {{ $t('tariff.sum') }}
      </div>
    </div>

    <div class="additions">
      <div class="additions__item">
        <div class="additions__item-title">
          <h5>{{ $t('tariff.additions.first.title') }}</h5>
        </div>
        <div class="additions__item-body">
          <h6>{{ $t('tariff.additions.first.body') }}</h6>
        </div>
      </div>
      <div class="additions__item">
        <div class="additions__item-title">
          <h5>{{ $t('tariff.additions.second.title') }}</h5>
        </div>
        <div class="additions__item-body">
          <h6>{{ $t('tariff.additions.second.body') }}</h6>
        </div>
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
    return {
      switchDay: false,
      selectedPeriod: 1, // 1, 3, 6, или 12. Храним состояние в одной переменной.
    };
  },
  computed: {
    // === ЛОГИКА ПЕРЕКЛЮЧАТЕЛЕЙ (РЕШЕНИЕ ПРОБЛЕМЫ ДВОЙНОГО КЛИКА) ===
    is3MonthActive: {
      get() { return this.selectedPeriod === 3 },
      set(val) { this.selectedPeriod = val ? 3 : 1 }
    },
    is6MonthActive: {
      get() { return this.selectedPeriod === 6 },
      set(val) { this.selectedPeriod = val ? 6 : 1 }
    },
    is12MonthActive: {
      get() { return this.selectedPeriod === 12 },
      set(val) { this.selectedPeriod = val ? 12 : 1 }
    },

    // === БАЗОВАЯ ЦЕНА ===
    basePrice() {
      // Если switchDay выключен или нет второй цены -> берем первую цену
      if (!this.switchDay || !this.tariffItem.price_two) {
        return this.tariffItem.price_one;
      }
      return this.tariffItem.price_two;
    },

    // === ТЕКУЩАЯ ЦЕНА ЗА МЕСЯЦ ===
    currentMonthlyPrice() {
      // Считаем цену за месяц с учетом скидки текущего выбранного периода
      const discount = this.getDiscount(this.selectedPeriod);
      const priceWithDiscount = this.basePrice - (this.basePrice * discount);
      return Math.round(priceWithDiscount);
    },

    // === РАСЧЕТ ЭКОНОМИИ (РЕШЕНИЕ ПРОБЛЕМЫ 1) ===
    totalSavings() {
      if (this.selectedPeriod === 1) return 0;
      
      const discount = this.getDiscount(this.selectedPeriod);
      // Полная цена без скидки за весь период
      const totalBase = this.basePrice * this.selectedPeriod;
      // Цена со скидкой за весь период
      const totalDiscounted = totalBase - (totalBase * discount);
      
      return Math.round(totalBase - totalDiscounted);
    }
  },
  methods: {
    getDiscount(period) {
      if (period === 3) return 0.05;
      if (period === 6) return 0.15;
      if (period === 12) return 0.3;
      return 0;
    },

    // Метод для отображения цены в строках подписки (например: "3 месяца - 5% - ЦЕНА")
    calcPriceForPeriod(months, sale) {
      const totalWithDiscount = (this.basePrice * months) * (1 - sale);
      return Math.round(totalWithDiscount); // Общая сумма за период
    },

    sendTicket() {
      const tariff = {
        name: `${this.tariffName} ${this.tariffItem.name}`,
        period: this.selectedPeriod,
        price: this.currentMonthlyPrice, // Отправляем цену за месяц
      };

      // Логика скорости
      if (this.tariffItem.price_two) {
        tariff.daytimeSpeed = !this.switchDay 
          ? this.tariffItem.daytime_speed_one 
          : this.tariffItem.daytime_speed_two;
      } else {
        tariff.daytimeSpeed = this.tariffItem.daytime_speed;
      }

      console.log(tariff);
      this.$emit('sendTicket', tariff);
    },

    musk(val) {
      if (!val) return '0';
      return Math.round(val)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, " "); // Более надежный способ разделения тысяч
    }
  }
}
</script>

<style lang="scss" scoped>
/* Добавляем стили для блока экономии */
.savings-info {
  margin-top: 5px;
  color: #28C76F; /* Зеленый цвет */
  font-weight: 700;
  font-size: 1rem;
  padding: 5px 10px;
  background: rgba(40, 199, 111, 0.1);
  border-radius: 8px;
  text-align: center;
}

/* Остальные стили */
.tariffItem {
  background: #fff;
  @media screen and (max-width: 500px) {
    padding: 1rem;
  }
  padding: 2rem;
  border-radius: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 15px;

  &.only {
    .tariffItem__speed {
      grid-template-columns: repeat(1, minmax(0, 1fr));
    }
  }

  &__title {
    h2 {
      font-size: 1.75rem;
      font-weight: bold;
      text-align: center;
    }
  }

  &__speed {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    justify-content: space-between;
  }

  .select__speed {
    h4 {
      font-size: 1rem;
      text-align: center;
    }

    .selector {
      display: grid;
      justify-items: center;
      gap: 30px;
      grid-template-columns: repeat(3, minmax(0, 1fr));

      &__item {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        h3 {
          font-size: 1.75rem;
          font-weight: bold;
          margin: -5px;
        }
        h5 {
          font-size: 0.75rem;
          margin: 0;
        }
      }

      &__switcher {
        display: flex;
        align-items: center;
      }
    }
  }
}

.speed__container {
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;

  &:last-child {
    .speed__block {
      align-items: center !important;
      justify-content: center;
      &::after { display: none; }
      
      .speed__title {
        display: flex;
        width: 100%;
        height: 100%;
        justify-content: center !important;
        align-items: center !important;
        h3 { color: #000; font-size: 2.5rem; }
        h5 { color: #000; }
      }
    }
  }

  .speed__block {
    border: 0.2rem solid #F2F3F7;
    width: 150px;
    height: 150px;
    padding: 0.625rem;
    border-radius: 2.5rem;
    position: relative;
    overflow: hidden;
    @media screen and (max-width: 500px) {
      width: 100%;
    }

    &::after {
      content: '';
      width: 0.2rem;
      height: 150%;
      transform: rotate(45deg);
      top: -25%;
      right: 50%;
      position: absolute;
      background-color: #F2F3F7;
      border-radius: 2.5rem;
    }

    .speed__title {
      display: flex;
      flex-direction: column;
      justify-items: center;
      position: absolute;
      top: 0;
      left: 0;
      padding: 0.625rem;
      padding-left: 1rem;
      color: #F2F3F7;
      opacity: 1; 
      transition: opacity 0.3s; 

      &.active {
        opacity: 1;
        color: #5c67ff;
        z-index: 2;
      }

      &:last-child {
        right: 0;
        bottom: 0;
        justify-content: flex-end;
        text-align: right;
        padding-right: 1rem;
      }

      h3 { font-size: 1.5rem; font-weight: bold; margin: -5px; width: auto; }
      h5 { font-size: 0.7rem; margin: 0; }
    }
  }

  &-speed {
    margin-top: 5px;
    font-size: 0.75rem;
    text-align: center;
    max-width: 150px;
  }
}

.additions {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  &__item {
    max-width: 350px;
    margin-bottom: 15px;
    &-title {
      h5 { font-size: 0.75rem; font-weight: bold; text-align: center; margin-bottom: 0; }
    }
    &-body {
      h6 { font-size: 0.75rem; text-align: center; margin-bottom: 0; }
    }
  }
}

.subscribe {
  h3 { display: flex; gap: 10px; font-size: 1rem; justify-content: center; font-weight: bold; }
  h4 { display: flex; gap: 10px; font-size: 1rem; align-items: center; }
}

.price {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 15px;

  h2 { font-size: 2.5rem; font-weight: bold; margin-bottom: -10px; font-family: Orbitron, sans-serif; }
  h4 { font-size: 1rem; margin-bottom: 0; }
}

.connect button {
  width: 100%;
  justify-content: center;
}
</style>