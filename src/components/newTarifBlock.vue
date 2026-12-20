<template>
  <section id="tariffs" class="ui-section tariffs">
    <div class="ui-container">
      <div class="ui-head">
        <div class="ui-head__text">
          <span class="ui-eyebrow">{{ $t('home.tariffs.eyebrow') }}</span>
          <h2 class="ui-h2">{{ $t('home.tariffs.title') }}</h2>
          <p class="ui-lead">{{ $t('home.tariffs.text') }}</p>
        </div>

        <!-- Срок подписки выбирается один раз для всех тарифов:
             так цены в карточках можно сравнивать между собой. -->
        <div class="period" role="radiogroup" :aria-label="$t('home.tariffs.period')">
          <button
              v-for="p in periods"
              :key="p.months"
              type="button"
              role="radio"
              class="period__opt"
              :class="{ 'is-active': period === p.months }"
              :aria-checked="period === p.months ? 'true' : 'false'"
              @click="period = p.months"
          >
            {{ $t(`home.tariffs.month${p.months}`) }}
            <span v-if="p.discount" class="period__off">−{{ p.discount * 100 }}%</span>
          </button>
        </div>
      </div>

      <div v-if="loading" class="tariffs__grid" aria-hidden="true">
        <div v-for="n in 4" :key="n" class="tariffs__skeleton"></div>
      </div>

      <div v-for="line in lines" :key="line.name" class="tariffs__line">
        <h3 v-if="lines.length > 1" class="ui-h3 tariffs__line-title">{{ line.name }}</h3>
        <div class="tariffs__grid" :style="{ '--cols': line.tariffs.length }">
          <tariff-card
              v-for="(tariff, i) in line.tariffs"
              :key="i"
              :tariff="tariff"
              :line-name="line.name"
              :period="period"
              :discount="currentDiscount"
              @connect="openTicket"
          />
        </div>
      </div>

      <details class="conditions">
        <summary>
          {{ $t('home.tariffs.conditions') }}
          <ui-icon name="chevronDown" size="18"/>
        </summary>
        <p>{{ $t('tarifBlock.conditions') }}</p>
      </details>
    </div>

    <ui-modal v-model="ticketOpen" :title="sent ? $t('home.tariffs.successTitle') : $t('home.tariffs.modalTitle')">
      <div v-if="sent" class="ticket-done">
        <p class="ticket-done__msg">{{ successMessage }}</p>
        <p class="ticket-done__hint">{{ $t('utils.remember') }}</p>
        <button type="button" class="ui-btn ui-btn--secondary ui-btn--block" @click="ticketOpen = false">
          {{ $t('utils.close') }}
        </button>
      </div>

      <form v-else class="ticket" novalidate @submit.prevent="postTicket">
        <div v-if="selected" class="ticket__summary">
          <span class="ticket__summary-label">{{ $t('home.tariffs.selected') }}</span>
          <strong>{{ selected.name }}</strong>
          <span>
            {{ format(selected.currentPrice) }} {{ $t('home.tariffs.perMonth') }}
            · {{ $t(`home.tariffs.month${selected.period}`) }}
          </span>
        </div>

        <label class="ui-field">
          <span class="ui-field__label">{{ $t('home.tariffs.nameLabel') }}</span>
          <input v-model="name" class="ui-input" type="text" autocomplete="name"
                 :placeholder="$t('contactBlock.input.name')" :aria-invalid="errors.name ? 'true' : null">
          <span v-if="errors.name" class="ui-field__error">{{ errors.name }}</span>
        </label>

        <label class="ui-field">
          <span class="ui-field__label">{{ $t('home.tariffs.phoneLabel') }}</span>
          <input v-model="phone" v-maska="'+998(##)-###-##-##'" class="ui-input" type="tel" autocomplete="tel"
                 inputmode="tel" placeholder="+998(__)-___-__-__" :aria-invalid="errors.phone ? 'true' : null">
          <span v-if="errors.phone" class="ui-field__error">{{ errors.phone }}</span>
        </label>

        <p v-if="errors.submit" class="ui-field__error">{{ errors.submit }}</p>

        <button type="submit" class="ui-btn ui-btn--lg ui-btn--block" :disabled="sending">
          {{ sending ? $t('utils.sending') : $t('contactBlock.input.createApplication') }}
        </button>
      </form>
    </ui-modal>
  </section>
</template>

<script>
import axios from "axios";
import {maska} from 'maska';
import tariffCard from "@/components/newTarifItem";
import uiModal from "@/components/ui/uiModal";
import uiIcon from "@/components/ui/uiIcon";

const PERIODS = [
  {months: 1, discount: 0},
  {months: 3, discount: 0.05},
  {months: 6, discount: 0.15},
  {months: 12, discount: 0.3},
];

export default {
  name: "TariffBlock",
  components: {tariffCard, uiModal, uiIcon},
  directives: {maska},
  data() {
    return {
      lines: [],
      loading: true,
      periods: PERIODS,
      period: 1,
      ticketOpen: false,
      selected: null,
      name: '',
      phone: '',
      errors: {},
      sending: false,
      sent: false,
      successMessage: '',
    };
  },
  computed: {
    currentDiscount() {
      const p = PERIODS.find(x => x.months === this.period);
      return p ? p.discount : 0;
    },
  },
  async created() {
    try {
      const res = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/new/tariffs`);
      this.lines = (res.data.data.list || []).filter(l => l.tariffs && l.tariffs.length);
    } catch (e) {
      // Тарифы не загрузились — блок остаётся с заголовком и условиями
    } finally {
      this.loading = false;
    }
  },
  methods: {
    format(val) {
      return val ? String(val).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') : '0';
    },
    openTicket(tariff) {
      this.selected = tariff;
      this.errors = {};
      this.sent = false;
      this.ticketOpen = true;
    },
    validate() {
      const errors = {};
      if (this.name.trim().length < 2) errors.name = this.$t('contactBlock.input.nameError');
      if (this.phone.replace(/\D/g, '').length < 12) errors.phone = this.$t('contactBlock.input.phoneError');
      this.errors = errors;
      return !Object.keys(errors).length;
    },
    async postTicket() {
      if (!this.validate() || !this.selected) return;
      this.sending = true;
      try {
        // Персональные данные идут телом запроса, не в query — иначе оседают в логах и истории браузера
        const res = await axios.post(`${process.env.VUE_APP_API_BASE}/api/v1/web/send-ticket`, {
          name: this.name.trim(),
          phone: this.phone,
          tariff_name: this.selected.name,
          daytime_speed: this.selected.currentSpeed,
          period: this.selected.period,
          price: this.selected.currentPrice,
        });
        this.successMessage = res.data.message;
        this.sent = true;
        this.name = '';
        this.phone = '';
      } catch (e) {
        this.errors = {submit: this.$t('utils.sendError')};
      } finally {
        this.sending = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.tariffs {
  background: var(--c-bg);

  &__line + &__line { margin-top: var(--sp-12); }
  &__line-title { margin-bottom: var(--sp-5); }

  // Широкий экран — все тарифы в ряд; уже — горизонтальная лента со snap
  &__grid {
    display: grid;
    grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr));
    gap: var(--sp-4);

    @include down($bp-lg) {
      grid-template-columns: none;
      grid-auto-flow: column;
      grid-auto-columns: minmax(280px, 34%);
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scroll-padding-inline: var(--gutter);
      padding: 4px var(--gutter) var(--sp-4);
      margin-inline: calc(var(--gutter) * -1);
      scrollbar-width: none;

      &::-webkit-scrollbar { display: none; }
      > * { scroll-snap-align: start; }
    }

    @include down($bp-sm) { grid-auto-columns: 84%; }
  }

  &__skeleton {
    min-height: 460px;
    border-radius: var(--r-lg);
    background: linear-gradient(100deg, #E9ECF1 30%, #F1F3F6 50%, #E9ECF1 70%) 0 0 / 300% 100%;
    animation: shimmer 1.4s linear infinite;
  }
}

.period {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--c-line);
  border-radius: var(--r-md);
  background: var(--c-surface);

  @include down($bp-sm) {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    width: 100%;
  }

  &__opt {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 84px;
    min-height: 48px;
    padding: 6px 12px;
    border: 0;
    border-radius: var(--r-sm);
    background: transparent;
    color: var(--c-ink-2);
    font: inherit;
    font-size: var(--fs-sm);
    font-weight: var(--fw-bold);
    line-height: 1.2;
    transition: background-color var(--dur) var(--ease), color var(--dur) var(--ease);

    @include down($bp-sm) { min-width: 0; padding: 6px 4px; }

    &:hover { background: var(--c-bg); }
    &:focus-visible { outline: none; box-shadow: var(--ring); }

    &.is-active {
      background: var(--c-ink);
      color: #fff;

      .period__off { color: #7EE2B8; }
    }
  }

  &__off {
    font-size: var(--fs-xs);
    font-weight: var(--fw-extrabold);
    color: var(--c-success);
  }
}

.conditions {
  margin-top: var(--sp-8);
  border-top: 1px solid var(--c-line);

  summary {
    display: inline-flex;
    align-items: center;
    gap: var(--sp-2);
    padding: var(--sp-4) 0;
    font-size: var(--fs-sm);
    font-weight: var(--fw-bold);
    color: var(--c-ink-2);
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker { display: none; }
    .ui-icon { transition: transform var(--dur) var(--ease); }
  }

  &[open] summary .ui-icon { transform: rotate(180deg); }

  p {
    max-width: 960px;
    margin: 0;
    font-size: var(--fs-sm);
    line-height: var(--lh-normal);
    color: var(--c-muted);
  }
}

/* --- Форма заявки ----------------------------------------------------- */
.ticket {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);

  &__summary {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: var(--sp-4);
    border-radius: var(--r-md);
    background: var(--c-bg);
    font-size: var(--fs-sm);
    color: var(--c-ink-2);

    strong { font-size: var(--fs-lg); color: var(--c-ink); }
    &-label { font-size: var(--fs-xs); font-weight: var(--fw-bold); letter-spacing: .04em; text-transform: uppercase; color: var(--c-muted); }
  }
}

.ticket-done {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);

  &__msg { margin: 0; font-size: var(--fs-lg); font-weight: var(--fw-bold); color: var(--c-ink); }
  &__hint { margin: 0; color: var(--c-muted); }
}

@keyframes shimmer {
  to { background-position: -300% 0; }
}
</style>
