<template>
  <section class="ui-section jobs">
    <div class="ui-container">
      <div class="ui-head">
        <div class="ui-head__text">
          <h2 class="ui-h2">{{ $t('vacancyPage.open') }}</h2>
          <p v-if="vacancies.length" class="ui-lead">{{ $t('vacancyPage.count', { n: vacancies.length }) }}</p>
        </div>
      </div>

      <ul v-if="loading" class="jobs__list" aria-hidden="true">
        <li v-for="n in 4" :key="n" class="jobs__sk"></li>
      </ul>

      <p v-else-if="error" class="jobs__empty">{{ $t('vacancyPage.loadError') }}</p>
      <p v-else-if="!vacancies.length" class="jobs__empty">{{ $t('vacancyPage.empty') }}</p>

      <ul v-else class="jobs__list">
        <li v-for="item in vacancies" :key="item.id">
          <router-link :to="{ name: 'vacancyDetail', params: { id: item.id } }" class="job">
            <span class="job__icon"><ui-icon name="briefcase" size="22"/></span>
            <span class="job__name">{{ item.name }}</span>
            <span class="job__more">
              {{ $t('utils.more') }}
              <ui-icon name="arrowRight" size="18"/>
            </span>
          </router-link>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import axios from "axios";
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "vacancy__body",
  components: {uiIcon},
  data() {
    return {vacancies: [], loading: true, error: false};
  },
  async created() {
    // Раньше язык был зашит как 'ru' — узбекская версия получала русские названия
    const lang = localStorage.getItem('lang') || 'ru';
    try {
      const res = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getVacancyList`, {headers: {lang}});
      this.vacancies = res.data.data.list || [];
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

.jobs {
  padding-top: 0;
  background: var(--c-surface);

  &__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--sp-3);
    margin: 0;
    padding: 0;
    list-style: none;

    @include down($bp-md) { grid-template-columns: 1fr; }
  }

  &__sk {
    height: 92px;
    border-radius: var(--r-lg);
    background: linear-gradient(100deg, #E9ECF1 30%, #F1F3F6 50%, #E9ECF1 70%) 0 0 / 300% 100%;
    animation: shimmer 1.4s linear infinite;
  }

  &__empty { padding: var(--sp-10) 0; color: var(--c-muted); }
}

.job {
  display: flex;
  align-items: center;
  gap: var(--sp-4);
  height: 100%;
  padding: var(--sp-5);
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  background: var(--c-bg);
  color: var(--c-ink);
  transition: background-color var(--dur) var(--ease), border-color var(--dur) var(--ease),
              box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease);

  &:hover {
    background: var(--c-surface);
    border-color: var(--c-line-strong);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
    color: var(--c-ink);

    .job__more { color: var(--c-brand); }
    .job__more .ui-icon { transform: translateX(3px); }
  }

  &:focus-visible { outline: none; box-shadow: var(--ring); }

  &__icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: var(--r-md);
    background: var(--c-brand-soft);
    color: var(--c-brand);
  }

  &__name {
    margin-right: auto;
    font-size: var(--fs-lg);
    font-weight: var(--fw-bold);
    line-height: var(--lh-snug);
  }

  &__more {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 6px;
    font-size: var(--fs-sm);
    font-weight: var(--fw-bold);
    color: var(--c-ink-2);
    transition: color var(--dur) var(--ease);

    .ui-icon { transition: transform var(--dur) var(--ease); }

    @include down($bp-sm) {
      font-size: 0;
      gap: 0;
    }
  }
}

@keyframes shimmer {
  to { background-position: -300% 0; }
}
</style>
