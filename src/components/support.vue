<template>
  <section id="lead" class="ui-section lead">
    <div class="ui-container">
      <div class="lead__box">
        <div class="lead__copy">
          <span class="ui-eyebrow">{{ eyebrow || $t('home.lead.eyebrow') }}</span>
          <h2 class="ui-h2">{{ title || $t('contactBlock.application') }}</h2>
          <p class="ui-lead">{{ text || $t('contactBlock.weContact') }}</p>

          <ul v-if="!hideContacts" class="lead__contacts">
            <li>
              <a :href="phoneHref" class="contact">
                <span class="contact__icon"><ui-icon name="headset" size="22"/></span>
                <span>
                  <strong class="contact__value">{{ phone }}</strong>
                  <span class="contact__label">{{ $t('headerMin.support') }}</span>
                </span>
              </a>
            </li>
            <li>
              <a href="https://t.me/optikomuz" target="_blank" rel="noopener" class="contact">
                <span class="contact__icon"><ui-icon name="telegram" size="22"/></span>
                <span>
                  <strong class="contact__value">@optikomuz</strong>
                  <span class="contact__label">{{ $t('home.lead.telegram') }}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div class="lead__form">
          <div v-if="sent" class="lead__done" role="status">
            <span class="lead__done-icon"><ui-icon name="check" size="28"/></span>
            <p class="lead__done-msg">{{ mes }}</p>
            <p class="lead__done-hint">{{ $t('utils.remember') }}</p>
            <button type="button" class="ui-btn ui-btn--secondary" @click="sent = false">
              {{ $t('utils.close') }}
            </button>
          </div>

          <form v-else novalidate @submit.prevent="form">
            <label class="ui-field">
              <span class="ui-field__label">{{ $t('home.tariffs.nameLabel') }}</span>
              <input v-model="name" class="ui-input" type="text" autocomplete="name"
                     :placeholder="$t('contactBlock.input.name')" :aria-invalid="errors.name ? 'true' : null">
              <span v-if="errors.name" class="ui-field__error">{{ errors.name }}</span>
            </label>

            <label class="ui-field">
              <span class="ui-field__label">{{ $t('home.tariffs.phoneLabel') }}</span>
              <input v-model="phone_" v-maska="'+998(##)-###-##-##'" class="ui-input" type="tel" autocomplete="tel"
                     inputmode="tel" placeholder="+998(__)-___-__-__" :aria-invalid="errors.phone ? 'true' : null">
              <span v-if="errors.phone" class="ui-field__error">{{ errors.phone }}</span>
            </label>

            <label class="ui-field">
              <span class="ui-field__label">
                {{ $t('home.lead.messageLabel') }}
                <span class="lead__optional">— {{ $t('home.lead.optional') }}</span>
              </span>
              <textarea v-model="message" class="ui-input" rows="3" :placeholder="$t('contactBlock.input.message')"></textarea>
            </label>

            <p v-if="errors.submit" class="ui-field__error">{{ errors.submit }}</p>

            <button type="submit" class="ui-btn ui-btn--lg ui-btn--block" :disabled="loading">
              {{ loading ? $t('utils.sending') : $t('contactBlock.input.send') }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import {maska} from 'maska'
import axios from "axios";
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "support",
  components: {uiIcon},
  directives: {maska},
  // Заголовки по умолчанию — про подключение; на «Контактах» форма — для любых обращений
  props: {
    eyebrow: {type: String, default: ''},
    title: {type: String, default: ''},
    text: {type: String, default: ''},
    // На «Контактах» телефон и Telegram уже показаны выше — не дублируем
    hideContacts: {type: Boolean, default: false},
  },
  data() {
    return {
      phone: '+998 78 777 00 01',
      phoneHref: 'tel:+998787770001',
      name: '',
      phone_: '',
      message: '',
      mes: '',
      sent: false,
      loading: false,
      errors: {},
    }
  },
  methods: {
    form() {
      const errors = {};
      if (this.name.trim().length < 2) errors.name = this.$t('contactBlock.input.nameError');
      if (this.phone_.replace(/\D/g, '').length < 12) errors.phone = this.$t('contactBlock.input.phoneError');
      this.errors = errors;
      if (Object.keys(errors).length) return;

      this.loading = true
      axios.post(`${process.env.VUE_APP_API_BASE}/api/v1/web/postTicket`, {
        name: this.name.trim(),
        phone: this.phone_,
        message: this.message.trim(),
        tariff_id: null,
      }, {
        headers: {lang: localStorage.getItem('lang') || 'ru'}
      })
          .then(response => {
            this.mes = response.data.message
            this.sent = true
            this.name = ''
            this.phone_ = ''
            this.message = ''
          })
          .catch(() => {
            this.errors = {submit: this.$t('utils.sendError')}
          })
          .finally(() => {
            this.loading = false
          })
    },
  },
}
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.lead {
  background: var(--c-bg);

  &__box {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(32px, 5vw, 80px);
    align-items: center;
    padding: clamp(24px, 4vw, 56px);
    border-radius: var(--r-xl);
    background: var(--c-surface);
    border: 1px solid var(--c-line);

    @include down($bp-md) { grid-template-columns: 1fr; }
  }

  &__contacts {
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
    margin-top: var(--sp-8);
  }

  &__form form {
    display: flex;
    flex-direction: column;
    gap: var(--sp-4);
  }

  &__optional { font-weight: var(--fw-regular); color: var(--c-muted); }

  &__done {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--sp-3);
    padding: var(--sp-8);
    border-radius: var(--r-lg);
    background: var(--c-bg);

    &-icon {
      display: inline-flex;
      padding: 10px;
      border-radius: 50%;
      background: #E3F4EC;
      color: var(--c-success);
    }

    &-msg { margin: 0; font-size: var(--fs-lg); font-weight: var(--fw-bold); color: var(--c-ink); }
    &-hint { margin: 0 0 var(--sp-2); color: var(--c-muted); }
  }
}

.contact {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-4);
  color: var(--c-ink);

  &__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 48px;
    height: 48px;
    border-radius: var(--r-md);
    background: var(--c-accent-soft);
    color: var(--c-accent);
  }

  &__value { display: block; font-size: var(--fs-lg); font-weight: var(--fw-extrabold); }
  &__label { display: block; font-size: var(--fs-sm); color: var(--c-muted); }

  &:hover { color: var(--c-ink); .contact__value { color: var(--c-brand); } }
}
</style>
