<template>
  <section class="vd">
    <div class="ui-container vd__grid">
      <article class="vd__main">
        <nav class="crumbs" aria-label="Breadcrumb">
          <router-link :to="{ name: 'home' }">{{ $t('pageHero.home') }}</router-link>
          <ui-icon name="chevronRight" size="14"/>
          <router-link :to="{ name: 'vacancy' }">{{ $t('headerMin.vacancy') }}</router-link>
        </nav>

        <div v-if="loading" aria-hidden="true">
          <span class="sk sk--title"></span>
          <span class="sk sk--line"></span>
          <span class="sk sk--line"></span>
          <span class="sk sk--line sk--short"></span>
        </div>

        <div v-else-if="notFound" class="vd__missing">
          <h1 class="ui-h2">{{ $t('vacancyPage.notFound') }}</h1>
          <router-link :to="{ name: 'vacancy' }" class="ui-btn ui-btn--secondary">
            <ui-icon name="chevronLeft" size="20"/>
            {{ $t('vacancyPage.back') }}
          </router-link>
        </div>

        <template v-else>
          <span class="ui-eyebrow">{{ $t('vacancyPage.eyebrow') }}</span>
          <h1 class="ui-h1 vd__title">{{ title }}</h1>
          <div class="ui-prose vd__text" v-html="safeVacancyText"></div>
          <router-link :to="{ name: 'vacancy' }" class="ui-btn ui-btn--secondary vd__back">
            <ui-icon name="chevronLeft" size="20"/>
            {{ $t('vacancyPage.back') }}
          </router-link>
        </template>
      </article>

      <aside v-if="!loading && !notFound" class="vd__aside">
        <div class="apply">
          <div v-if="sent" class="apply__done" role="status">
            <span class="apply__done-icon"><ui-icon name="check" size="24"/></span>
            <strong>{{ $t('utils.thanks') }}</strong>
            <p>{{ $t('utils.wait') }}</p>
          </div>

          <form v-else novalidate @submit.prevent="submit">
            <h2 class="apply__title">{{ $t('vacancyPage.applyTitle') }}</h2>
            <p class="apply__text">{{ $t('vacancyPage.applyText') }}</p>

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

            <div class="ui-field">
              <span class="ui-field__label">
                {{ $t('vacancyPage.file') }}
                <span class="apply__optional">— {{ $t('home.lead.optional') }}</span>
              </span>
              <label class="drop" :class="{ 'drop--filled': files.length }">
                <input ref="file" type="file" class="ui-visually-hidden"
                       accept="image/*,.pdf,.doc,.docx,application/msword" multiple @change="onFiles">
                <span class="drop__icon"><ui-icon name="file" size="22"/></span>
                <span class="drop__text">
                  <strong v-if="files.length">{{ fileNames }}</strong>
                  <strong v-else>{{ $t('vacancyPage.fileChoose') }}</strong>
                  <span>{{ files.length ? $t('vacancyPage.fileChange') : $t('vacancyPage.fileHint') }}</span>
                </span>
              </label>
            </div>

            <p v-if="errors.submit" class="ui-field__error">{{ errors.submit }}</p>

            <button type="submit" class="ui-btn ui-btn--lg ui-btn--block" :disabled="sending">
              {{ sending ? $t('utils.sending') : $t('vacancyPage.submit') }}
            </button>
          </form>
        </div>
      </aside>
    </div>
  </section>
</template>

<script>
import {maska} from "maska";
import axios from "axios";
import uiIcon from "@/components/ui/uiIcon";
import {sanitizeHtml} from "@/utils/sanitize";

export default {
  name: "vacancyDetail-body",
  components: {uiIcon},
  directives: {maska},
  props: {
    title: {type: String, default: ''},
    vacancy_text: {type: String, default: ''},
    vacancy_id: {type: [String, Number], default: null},
    loading: {type: Boolean, default: false},
    notFound: {type: Boolean, default: false},
  },
  data() {
    return {
      name: '',
      phone: '',
      files: [],
      errors: {},
      sending: false,
      sent: false,
    };
  },
  computed: {
    safeVacancyText() {
      return sanitizeHtml(this.vacancy_text);
    },
    fileNames() {
      return this.files.map(f => f.name).join(', ');
    },
  },
  methods: {
    onFiles(e) {
      this.files = Array.from(e.target.files || []);
    },
    validate() {
      const errors = {};
      if (this.name.trim().length < 2) errors.name = this.$t('contactBlock.input.nameError');
      if (this.phone.replace(/\D/g, '').length < 12) errors.phone = this.$t('contactBlock.input.phoneError');
      this.errors = errors;
      return !Object.keys(errors).length;
    },
    async submit() {
      if (!this.validate()) return;
      // Поля те же, что отправляла старая форма: все файлы под именем files,
      // первый — ещё и как file; плюс name и phone
      const data = new FormData();
      this.files.forEach(f => data.append('files', f));
      if (this.files[0]) data.append('file', this.files[0]);
      data.append('name', this.name.trim());
      data.append('phone', this.phone);
      if (this.vacancy_id) data.append('vacancy_id', this.vacancy_id);

      this.sending = true;
      try {
        await axios.post(`${process.env.VUE_APP_API_BASE}/api/v1/web/postVacancy`, data, {
          headers: {'Content-Type': 'multipart/form-data'},
        });
        this.sent = true;
      } catch (e) {
        // Раньше ошибка глоталась молча и человек не понимал, ушёл ли отклик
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

.vd {
  padding: clamp(24px, 3vw, 40px) 0 var(--sp-section);
  background: var(--c-surface);

  &__grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 400px;
    align-items: start;
    gap: clamp(32px, 5vw, 80px);

    @include down($bp-lg) { grid-template-columns: minmax(0, 1fr) 360px; }
    @include down($bp-md) { grid-template-columns: 1fr; }
  }

  &__main { max-width: 760px; }
  &__title { margin-bottom: var(--sp-8); }
  &__back { margin-top: var(--sp-10); }

  &__aside {
    position: sticky;
    top: calc(var(--header-h) + var(--sp-6));

    @include down($bp-md) { position: static; }
  }

  &__missing {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--sp-6);
    padding: var(--sp-10) 0;
  }
}

.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: var(--sp-8);
  font-size: var(--fs-sm);

  a { color: var(--c-muted); &:hover { color: var(--c-ink); } }
  .ui-icon { color: var(--c-line-strong); }
}

.apply {
  padding: var(--sp-8) var(--sp-6);
  border: 1px solid var(--c-line);
  border-radius: var(--r-xl);
  background: var(--c-surface);
  box-shadow: var(--shadow-lg);

  form {
    display: flex;
    flex-direction: column;
    gap: var(--sp-4);
  }

  &__title {
    margin: 0;
    font-size: var(--fs-h3);
    font-weight: var(--fw-extrabold);
    color: var(--c-ink);
  }

  &__text { margin: -8px 0 var(--sp-2); font-size: var(--fs-sm); color: var(--c-muted); }
  &__optional { font-weight: var(--fw-regular); color: var(--c-muted); }

  &__done {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--sp-2);

    strong { font-size: var(--fs-h3); color: var(--c-ink); }
    p { margin: 0; color: var(--c-ink-2); }

    &-icon {
      display: inline-flex;
      margin-bottom: var(--sp-2);
      padding: 10px;
      border-radius: 50%;
      background: #E3F4EC;
      color: var(--c-success);
    }
  }
}

.drop {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-4);
  border: 1.5px dashed var(--c-line-strong);
  border-radius: var(--r-md);
  background: var(--c-bg);
  cursor: pointer;
  transition: border-color var(--dur) var(--ease), background-color var(--dur) var(--ease);

  &:hover { border-color: var(--c-accent); }
  &:focus-within { border-color: var(--c-accent); box-shadow: var(--ring); }

  &--filled { border-style: solid; border-color: var(--c-success); background: #F1FAF6; }

  &__icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: var(--r-sm);
    background: var(--c-surface);
    color: var(--c-accent);
  }

  &__text {
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
      overflow: hidden;
      font-size: var(--fs-md);
      color: var(--c-ink);
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    span { font-size: var(--fs-sm); color: var(--c-muted); }
  }
}

.sk {
  display: block;
  margin-bottom: var(--sp-3);
  border-radius: var(--r-sm);
  background: linear-gradient(100deg, #E9ECF1 30%, #F1F3F6 50%, #E9ECF1 70%) 0 0 / 300% 100%;
  animation: shimmer 1.4s linear infinite;

  &--title { height: 44px; width: 70%; margin-bottom: var(--sp-8); }
  &--line { height: 18px; }
  &--short { width: 50%; }
}

@keyframes shimmer {
  to { background-position: -300% 0; }
}
</style>
