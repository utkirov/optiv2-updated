<template>
  <section class="news">
    <div class="container-fluid">
      <div class="section__title center">
        <h2>
          <router-link to="">{{ $t('news.title') }}</router-link>
        </h2>
      </div>
      <div class="news__btn">
        <span class="btn-toggle">
          <button :class="{ blue: promo, 'white': news }" class="btn" @click="changeType">
               {{ $t('news.sale') }}
          </button>
          <button :class="{ blue: news, 'white': promo }" class="btn" @click="changeType">
             {{ $t('news.newsTitle') }}
          </button>
        </span>
      </div>
      <div class="news__block">
        <div v-for="(newsItem, index) in newsItems" :key="index" class="news__item" v-scroll-reveal="{ delay: 300 }">
          <div class="news__item-poster">
            <img :alt="newsItem.alt" :src="newsItem.poster">
          </div>
          <div class="news__item-title">
            <time v-if="newsItem.dateLabel" class="news__item-date" :datetime="newsItem.dateIso">
              {{ newsItem.dateLabel }}
            </time>
            <!-- Заголовок отдельным полем API не отдаёт — он идёт первой строкой text -->
            <div class="news-text" v-html="newsItem.text"></div>
          </div>
          <router-link :to="{name: 'newsDetail', params: {id: newsItem.id, slug: newsItem.slug}}" class="news__item-link"></router-link>
        </div>
      </div>

      <div v-show="currentPage < lastPage" class="news__more">
        <button class="btn white big" :disabled="loadingMore" data-cursor-hover @click="loadMore">
          {{ loadingMore ? $t('news.loading') : $t('news.more') }}
        </button>
      </div>
    </div>
  </section>
</template>

<script>
import axios from "axios";
import { sanitizeHtml } from "@/utils/sanitize";

export default {
  name: "news-item",
  data: function () {
    return {
      promo: true,
      news: false,
      newsItems: [],
      currentPage: 1,
      lastPage: 0,
      loadingMore: false,
    }
  },
  methods: {
    changeType() {
      if (this.promo) {
        this.promo = false; this.news = true;
      } else {
        this.news = false; this.promo = true;
      }
      // Смена раздела — это новый список, счётчик страниц надо обнулить
      this.currentPage = 1;
      this.uploadNews();
    },
    async fetchPage(page) {
      const lang = localStorage.getItem('lang') || 'ru';
      const type = this.news ? 'news' : 'promo';
      const DATA_FROM_API = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getArticleList`, {
        params: { page, lang: lang },
        headers: { 'type': type, 'lang': lang }
      });
      this.lastPage = DATA_FROM_API.data.data.lastPage;
      return DATA_FROM_API.data.data.list.map(item => {
        const text = sanitizeHtml(item.text)
        return {
          ...item,
          text,
          ...this.parseDate(item.date),
          // API не отдаёт заголовок отдельным полем, поэтому alt берём
          // из первой строки текста — иначе он оставался пустым.
          alt: this.plainTitle(text)
        }
      });
    },
    // API отдаёт "01.08.2026 12:41". Время в карточке не нужно,
    // datetime для <time> требует ISO-формат.
    parseDate(raw) {
      const m = /^(\d{2})\.(\d{2})\.(\d{4})/.exec(raw || '')
      if (!m) return { dateLabel: '', dateIso: '' }
      const [, d, mo, y] = m
      return { dateLabel: `${d}.${mo}.${y}`, dateIso: `${y}-${mo}-${d}` }
    },
    plainTitle(html) {
      const t = new DOMParser().parseFromString(html, 'text/html').body.textContent || ''
      return t.trim().slice(0, 80)
    },
    async uploadNews() {
      this.newsItems = await this.fetchPage(this.currentPage);
    },
    async loadMore() {
      if (this.loadingMore || this.currentPage >= this.lastPage) return;
      this.loadingMore = true;
      const next = this.currentPage + 1;
      try {
        this.newsItems = this.newsItems.concat(await this.fetchPage(next));
        this.currentPage = next;
      } finally {
        this.loadingMore = false;
      }
    },
  },
  async created() {
    await this.uploadNews();
  }
}
</script>

<style lang="scss" scoped>
@import "src/scss/vars";

.news {
  padding: 100px 0;
  &__block {
    display: flex; gap: 30px 2%; margin-top: 60px; flex-wrap: wrap;
    .news__item {
      position: relative; width: 32%; background: $colorWhite; padding: 20px; border-radius: 25px; @extend .transition;
      &-link { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }
      &:hover { transform: translateY(-20px); box-shadow: 0px 2px 15px rgba(0, 0, 0, 0.05); }
      &:active { @extend .scaleMin }
      &-poster { img { width: 100%; border-radius: 12.5px; } border: 1px solid $bodyColor; border-radius: 12.5px; margin-bottom: 15px; }
      &-date {
        display: block;
        font-size: 0.8rem;
        font-weight: 500;
        color: #8a8fa3;
        margin-bottom: 8px;
      }

      &-title {
        h3 { font-style: normal; font-weight: 600; font-size: 1.1rem; line-height: 120%; letter-spacing: -0.025em; color: $colorBlack; }

        /* Стили для блока с текстом (бывший p) */
        .news-text {
          font-weight: 400; font-size: 0.9rem; line-height: 150%; letter-spacing: -0.025em; color: $colorBlack;
          /* Обрезаем текст, если он слишком длинный, так как это превью */
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 3; /* Количество строк */
          -webkit-box-orient: vertical;
          
          /* Стили для элементов внутри v-html, если нужно */
          ::v-deep p { margin-bottom: 5px; }
        }
      }
    }
  }
  &__btn { display: flex; justify-content: center; margin-top: 60px; }
  &__more { display: flex; justify-content: center; margin-top: 50px; }
  @media screen and (max-width: 1000px) { .news__item { width: 49% !important; } }
  @media screen and (max-width: 600px) { .news__item { width: 100% !important; } }
}
</style>