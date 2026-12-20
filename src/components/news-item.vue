<template>
  <section class="ui-section news">
    <div class="ui-container">
      <div class="tabs" role="tablist" :aria-label="$t('newsPage.tabs')">
        <button
            v-for="t in types"
            :key="t.key"
            type="button"
            role="tab"
            class="tabs__btn"
            :class="{ 'is-active': type === t.key }"
            :aria-selected="type === t.key ? 'true' : 'false'"
            @click="setType(t.key)"
        >
          {{ $t(t.label) }}
          <span v-if="totals[t.key] != null" class="tabs__count">{{ totals[t.key] }}</span>
        </button>
      </div>

      <div v-if="loading" class="news__grid" aria-hidden="true">
        <div v-for="n in 6" :key="n" class="news__skeleton" :class="{ 'news__skeleton--featured': n === 1 }"></div>
      </div>

      <p v-else-if="error" class="news__empty">{{ $t('newsPage.loadError') }}</p>
      <p v-else-if="!items.length" class="news__empty">{{ $t('newsPage.empty') }}</p>

      <ul v-else class="news__grid">
        <li v-for="(item, i) in items" :key="item.id" :class="{ 'news__featured': i === 0 }">
          <news-card :article="item" :featured="i === 0"/>
        </li>
      </ul>

      <div v-if="!loading && currentPage < lastPage" class="news__more">
        <button type="button" class="ui-btn ui-btn--secondary" :disabled="loadingMore" @click="loadMore">
          {{ loadingMore ? $t('news.loading') : $t('news.more') }}
        </button>
      </div>
    </div>
  </section>
</template>

<script>
import axios from "axios";
import newsCard from "@/components/news-card";
import {normalizeArticle} from "@/utils/article";

export default {
  name: "news-item",
  components: {newsCard},
  data() {
    return {
      types: [
        {key: 'promo', label: 'news.sale'},
        {key: 'news', label: 'news.newsTitle'},
      ],
      // Вкладка запоминается в адресе (?type=news), чтобы «назад» со статьи
      // возвращал в тот же раздел
      type: this.$route.query.type === 'news' ? 'news' : 'promo',
      items: [],
      totals: {},
      currentPage: 1,
      lastPage: 0,
      loading: true,
      loadingMore: false,
      error: false,
    };
  },
  async created() {
    await this.load();
    // Число материалов во второй вкладке — для счётчика
    const other = this.type === 'promo' ? 'news' : 'promo';
    this.fetchPage(1, other).catch(() => {});
  },
  methods: {
    async fetchPage(page, type = this.type) {
      const lang = localStorage.getItem('lang') || 'ru';
      const res = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getArticleList`, {
        params: {page, lang},
        headers: {type, lang},
      });
      const data = res.data.data;
      this.$set(this.totals, type, data.total);
      return {list: (data.list || []).map(normalizeArticle), lastPage: data.lastPage};
    },
    async load() {
      this.loading = true;
      this.error = false;
      this.currentPage = 1;
      try {
        const {list, lastPage} = await this.fetchPage(1);
        this.items = list;
        this.lastPage = lastPage;
      } catch (e) {
        this.items = [];
        this.error = true;
      } finally {
        this.loading = false;
      }
    },
    setType(type) {
      if (type === this.type) return;
      this.type = type;
      this.$router.replace({query: {...this.$route.query, type}}).catch(() => {});
      this.load();
    },
    async loadMore() {
      if (this.loadingMore || this.currentPage >= this.lastPage) return;
      this.loadingMore = true;
      const next = this.currentPage + 1;
      try {
        const {list} = await this.fetchPage(next);
        this.items = this.items.concat(list);
        this.currentPage = next;
      } catch (e) {
        // кнопка остаётся — можно попробовать ещё раз
      } finally {
        this.loadingMore = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.news {
  padding-top: 0;
  background: var(--c-surface);

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--sp-6) var(--sp-5);
    margin: 0;
    padding: 0;
    list-style: none;

    @include down($bp-lg) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @include down($bp-sm) { grid-template-columns: 1fr; gap: var(--sp-4); }
  }

  &__featured { grid-column: 1 / -1; }

  &__skeleton {
    min-height: 360px;
    border-radius: var(--r-lg);
    background: linear-gradient(100deg, #E9ECF1 30%, #F1F3F6 50%, #E9ECF1 70%) 0 0 / 300% 100%;
    animation: shimmer 1.4s linear infinite;

    &--featured { grid-column: 1 / -1; }
  }

  &__empty {
    padding: var(--sp-16) 0;
    text-align: center;
    color: var(--c-muted);
  }

  &__more {
    display: flex;
    justify-content: center;
    margin-top: var(--sp-10);
  }
}

.tabs {
  display: inline-flex;
  gap: 4px;
  margin-bottom: var(--sp-8);
  padding: 4px;
  border: 1px solid var(--c-line);
  border-radius: var(--r-md);
  background: var(--c-bg);

  &__btn {
    display: inline-flex;
    align-items: center;
    gap: var(--sp-2);
    min-height: 44px;
    padding: 8px 20px;
    border: 0;
    border-radius: var(--r-sm);
    background: transparent;
    color: var(--c-ink-2);
    font: inherit;
    font-weight: var(--fw-bold);
    transition: background-color var(--dur) var(--ease), color var(--dur) var(--ease);

    &:hover { color: var(--c-ink); }
    &:focus-visible { outline: none; box-shadow: var(--ring); }

    &.is-active {
      background: var(--c-surface);
      color: var(--c-ink);
      box-shadow: var(--shadow-sm);
    }
  }

  &__count {
    min-width: 24px;
    padding: 1px 7px;
    border-radius: var(--r-pill);
    background: var(--c-line);
    font-size: var(--fs-xs);
    color: var(--c-ink-2);

    .is-active & { background: var(--c-brand); color: #fff; }
  }
}

@keyframes shimmer {
  to { background-position: -300% 0; }
}
</style>
