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
            <img :alt="newsItem.name" :src=newsItem.poster>
          </div>
          <div class="news__item-title">
            <h3>{{ newsItem.name }}</h3>
            <!-- ИЗМЕНЕНИЕ: используем v-html для рендеринга HTML тегов -->
            <div class="news-text" v-html="newsItem.text"></div>
          </div>
          <router-link :to="{name: 'newsDetail', params: {id: newsItem.id, slug: newsItem.slug}}" class="news__item-link"></router-link>
        </div>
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
    }
  },
  methods: {
    changeType() {
      if (this.promo) {
        this.promo = false; this.news = true;
      } else {
        this.news = false; this.promo = true;
      }
      this.uploadNews();
    },
    async uploadNews() {
      const lang = localStorage.getItem('lang') || 'ru';
      const type = this.news ? 'news' : 'promo';
      const DATA_FROM_API = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getArticleList`, {
        params: { page: this.currentPage, lang: lang },
        headers: { 'type': type, 'lang': lang }
      });
      this.lastPage = DATA_FROM_API.data.data.lastPage;
      this.newsItems = DATA_FROM_API.data.data.list.map(item => ({
        ...item,
        text: sanitizeHtml(item.text)
      }));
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
  @media screen and (max-width: 1000px) { .news__item { width: 49% !important; } }
  @media screen and (max-width: 600px) { .news__item { width: 100% !important; } }
}
</style>