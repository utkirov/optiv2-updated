<template>
  <div class="checker">
    <h2 class="checker__title">{{ $t('coveragePage.check.title') }}</h2>

    <!-- Шаг 1: адрес -->
    <div class="checker__fields">
      <div class="ui-field">
        <span class="ui-field__label">{{ $t('coveragePage.check.city') }}</span>
        <span class="checker__city"><ui-icon name="pin" size="18"/>{{ $t('coveragePage.check.tashkent') }}</span>
      </div>

      <label class="ui-field">
        <span class="ui-field__label">{{ $t('coveragePage.check.district') }}</span>
        <select v-model="districtId" class="ui-input" :disabled="loading || !districts.length" @change="streetId = ''">
          <option value="" disabled>
            {{ loading ? $t('coveragePage.check.loading') : $t('coveragePage.check.chooseDistrict') }}
          </option>
          <option v-for="d in districts" :key="d.id" :value="d.id">{{ d.name }}</option>
        </select>
      </label>

      <label class="ui-field">
        <span class="ui-field__label">{{ $t('coveragePage.check.street') }}</span>
        <select v-model="streetId" class="ui-input" :disabled="!streets.length">
          <option value="" disabled>{{ $t('coveragePage.check.chooseStreet') }}</option>
          <option v-for="s in streets" :key="s.id" :value="s.id">{{ s.name }}</option>
        </select>
      </label>

      <p v-if="loadError" class="ui-field__error">{{ $t('coveragePage.check.loadError') }}</p>
    </div>

    <!-- Шаг 2: улица найдена — сразу форма заявки -->
    <transition name="reveal">
      <div v-if="street && !sent" class="checker__step">
        <div class="checker__ok" role="status">
          <span class="checker__ok-icon"><ui-icon name="check" size="20"/></span>
          <div>
            <strong>{{ $t('coveragePage.check.ok') }}</strong>
            <p>{{ $t('coveragePage.check.okText') }}</p>
          </div>
        </div>

        <form class="checker__form" novalidate @submit.prevent="submit">
          <div class="checker__row">
            <label class="ui-field">
              <span class="ui-field__label">{{ $t('coveragePage.check.house') }}</span>
              <input v-model.trim="house" class="ui-input" type="text" autocomplete="address-line2"
                     :aria-invalid="errors.house ? 'true' : null">
              <span v-if="errors.house" class="ui-field__error">{{ errors.house }}</span>
            </label>
            <label class="ui-field">
              <span class="ui-field__label">{{ $t('coveragePage.check.flat') }}</span>
              <input v-model.trim="flat" class="ui-input" type="text">
            </label>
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
            {{ sending ? $t('utils.sending') : $t('utils.connect') }}
          </button>
        </form>
      </div>
    </transition>

    <div v-if="sent" class="checker__done" role="status">
      <span class="checker__ok-icon"><ui-icon name="check" size="24"/></span>
      <strong>{{ $t('coverage.thanks') }}</strong>
      <p>{{ $t('coverage.wait') }}</p>
    </div>

    <p v-if="!street && !sent" class="checker__hint">
      {{ $t('coveragePage.check.noStreet') }}
      <a href="#lead" @click.prevent="toLead">{{ $t('coveragePage.check.noStreetLink') }}</a>
    </p>
  </div>
</template>

<script>
import axios from "axios";
import {maska} from "maska";
import uiIcon from "@/components/ui/uiIcon";

// Проверка адреса. Районы и улицы загружает страница coverage.vue
// (по ним же строится список «Где мы работаем»), сюда приходят готовыми.
export default {
  name: "coverage-body",
  components: {uiIcon},
  directives: {maska},
  props: {
    districts: {type: Array, default: () => []},
    streetsByDistrict: {type: Object, default: () => ({})},
    loading: {type: Boolean, default: false},
    loadError: {type: Boolean, default: false},
  },
  data() {
    return {
      districtId: '',
      streetId: '',
      house: '',
      flat: '',
      name: '',
      phone: '',
      errors: {},
      sending: false,
      sent: false,
    };
  },
  computed: {
    district() {
      return this.districts.find(d => d.id === this.districtId) || null;
    },
    streets() {
      return this.districtId ? (this.streetsByDistrict[this.districtId] || []) : [];
    },
    street() {
      return this.streets.find(s => s.id === this.streetId) || null;
    },
  },
  methods: {
    // Выбор адреса снаружи — клик по улице в списке «Где мы работаем»
    pick(districtId, streetId = '') {
      this.districtId = districtId;
      this.streetId = streetId;
      this.sent = false;
    },
    validate() {
      const errors = {};
      if (!this.house) errors.house = this.$t('coveragePage.check.houseError');
      if (this.name.trim().length < 2) errors.name = this.$t('contactBlock.input.nameError');
      if (this.phone.replace(/\D/g, '').length < 12) errors.phone = this.$t('contactBlock.input.phoneError');
      this.errors = errors;
      return !Object.keys(errors).length;
    },
    async submit() {
      if (!this.validate()) return;
      this.sending = true;
      try {
        // Раньше «Спасибо» показывалось сразу, не дожидаясь ответа сервера,
        // и человек не узнавал, что заявка не ушла. Теперь — только после успеха.
        await axios.post(`${process.env.VUE_APP_API_BASE}/api/v1/web/postTicket`, {
          name: this.name.trim(),
          phone: this.phone,
          tariff_id: '',
          district: this.district.name,
          street: this.street.name,
          house: this.house,
          flat: this.flat,
        }, {
          headers: {lang: localStorage.getItem('lang') || 'ru'},
        });
        this.sent = true;
      } catch (e) {
        this.errors = {submit: this.$t('utils.sendError')};
      } finally {
        this.sending = false;
      }
    },
    toLead() {
      const el = document.getElementById('lead');
      if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
    },
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.checker {
  padding: clamp(20px, 3vw, 32px);
  border: 1px solid var(--c-line);
  border-radius: var(--r-xl);
  background: var(--c-surface);
  box-shadow: var(--shadow-lg);

  &__title {
    margin: 0 0 var(--sp-5);
    font-size: var(--fs-h3);
    font-weight: var(--fw-extrabold);
    color: var(--c-ink);
  }

  &__fields,
  &__form,
  &__step {
    display: flex;
    flex-direction: column;
    gap: var(--sp-4);
  }

  &__step {
    margin-top: var(--sp-5);
    padding-top: var(--sp-5);
    border-top: 1px solid var(--c-line);
  }

  &__city {
    display: inline-flex;
    align-items: center;
    gap: var(--sp-2);
    min-height: 48px;
    padding: 0 16px;
    border-radius: var(--r-md);
    background: var(--c-bg);
    font-weight: var(--fw-semibold);
    color: var(--c-ink);

    .ui-icon { color: var(--c-brand); }
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--sp-3);
  }

  &__ok {
    display: flex;
    gap: var(--sp-3);
    padding: var(--sp-4);
    border-radius: var(--r-md);
    background: #E3F4EC;
    color: var(--c-ink);

    strong { display: block; color: var(--c-success); }
    p { margin: 2px 0 0; font-size: var(--fs-sm); color: var(--c-ink-2); }

    &-icon {
      display: inline-flex;
      flex: none;
      align-self: flex-start;
      padding: 6px;
      border-radius: 50%;
      background: var(--c-success);
      color: #fff;
    }
  }

  &__done {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--sp-2);
    margin-top: var(--sp-5);
    padding: var(--sp-5);
    border-radius: var(--r-md);
    background: #E3F4EC;

    strong { font-size: var(--fs-lg); color: var(--c-ink); }
    p { margin: 0; color: var(--c-ink-2); }
  }

  &__hint {
    margin: var(--sp-5) 0 0;
    font-size: var(--fs-sm);
    color: var(--c-muted);

    a { font-weight: var(--fw-bold); color: var(--c-accent); text-decoration: underline; text-underline-offset: 3px; }
  }
}

.reveal-enter-active { transition: opacity var(--dur) var(--ease), transform var(--dur) var(--ease); }
.reveal-enter { opacity: 0; transform: translateY(-6px); }
</style>
