<template>
  <div class="art">
    <article class="ui-container art__wrap">
      <nav class="crumbs" aria-label="Breadcrumb">
        <router-link :to="{ name: 'home' }">{{ $t('pageHero.home') }}</router-link>
        <ui-icon name="chevronRight" size="14"/>
        <router-link :to="{ name: 'news' }">{{ $t('headerLinks.saleAndNews') }}</router-link>
      </nav>

      <div v-if="loading" class="art__skeleton" aria-hidden="true">
        <span class="sk sk--title"></span>
        <span class="sk sk--title sk--short"></span>
        <span class="sk sk--media"></span>
      </div>

      <div v-else-if="notFound" class="art__missing">
        <h1 class="ui-h2">{{ $t('newsPage.notFound') }}</h1>
        <router-link :to="{ name: 'news' }" class="ui-btn ui-btn--secondary">
          <ui-icon name="chevronLeft" size="20"/>
          {{ $t('newsPage.back') }}
        </router-link>
      </div>

      <template v-else>
        <header class="art__head">
          <time v-if="dateLabel" class="art__date" :datetime="dateIso">{{ dateLabel }}</time>
          <h1 class="ui-h1 art__title">{{ name }}</h1>
        </header>

        <figure v-if="poster" class="art__media">
          <img :src="poster" :alt="name">
        </figure>

        <div class="ui-prose art__content" v-html="text"></div>

        <footer class="art__foot">
          <router-link :to="{ name: 'news' }" class="ui-btn ui-btn--secondary">
            <ui-icon name="chevronLeft" size="20"/>
            {{ $t('newsPage.back') }}
          </router-link>
        </footer>
      </template>
    </article>

    <section v-if="related.length" class="ui-section art__related">
      <div class="ui-container">
        <h2 class="ui-h2 art__related-title">{{ $t('newsPage.related') }}</h2>
        <ul class="art__grid">
          <li v-for="item in related" :key="item.id">
            <news-card :article="item"/>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script>
import axios from "axios";
import uiIcon from "@/components/ui/uiIcon";
import newsCard from "@/components/news-card";
import {sanitizeHtml} from "@/utils/sanitize";
import {secureUrl} from "@/utils/url";
import {parseDate, normalizeArticle} from "@/utils/article";

export default {
  name: "news-det",
  components: {uiIcon, newsCard},
  data() {
    return {
      name: '',
      text: '',
      poster: '',
      dateLabel: '',
      dateIso: '',
      related: [],
      loading: true,
      notFound: false,
    };
  },
  watch: {
    // Переход из «Читайте также» на другую статью переиспользует компонент
    '$route.params.id': {
      immediate: true,
      handler() {
        this.load();
      },
    },
  },
  methods: {
    async load() {
      const id = this.$route.params.id;
      const lang = localStorage.getItem('lang') || 'ru';
      const base = `${process.env.VUE_APP_API_BASE}/api/v1/web`;
      this.loading = true;
      this.notFound = false;
      try {
        const res = await axios.get(`${base}/getArticleDetail/id=${id}`, {
          params: {lang},
          headers: {lang},
        });
        const a = res.data.data;
        if (!a || !a.name) throw new Error('empty');
        this.name = a.name;
        this.text = sanitizeHtml(a.text);
        this.poster = secureUrl(a.poster);
        Object.assign(this, parseDate(a.date));
      } catch (e) {
        this.notFound = true;
      } finally {
        this.loading = false;
      }

      // «Читайте также» — свежие материалы из новостей, кроме текущего
      try {
        const res = await axios.get(`${base}/getArticleList`, {
          params: {page: 1, lang},
          headers: {type: 'news', lang},
        });
        this.related = (res.data.data.list || [])
            .filter(item => String(item.id) !== String(id))
            .slice(0, 3)
            .map(normalizeArticle);
      } catch (e) {
        this.related = [];
      }
    },
  },
  metaInfo() {
    return {
      title: this.name || 'OPTIKOM',
      titleTemplate: this.name ? '%s | OPTIKOM' : '%s',
    };
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.art {
  background: var(--c-surface);

  &__wrap {
    max-width: calc(820px + var(--gutter) * 2);
    padding-top: clamp(24px, 3vw, 40px);
    padding-bottom: var(--sp-section);
  }

  &__head { margin-bottom: var(--sp-8); }

  &__date {
    display: inline-block;
    margin-bottom: var(--sp-3);
    font-size: var(--fs-sm);
    font-weight: var(--fw-semibold);
    color: var(--c-muted);
  }

  &__media {
    margin: 0 0 var(--sp-8);
    overflow: hidden;
    border-radius: var(--r-lg);
    background: var(--c-bg);

    img { display: block; width: 100%; height: auto; }
  }

  &__foot {
    margin-top: var(--sp-12);
    padding-top: var(--sp-8);
    border-top: 1px solid var(--c-line);
  }

  &__missing {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--sp-6);
    padding: var(--sp-16) 0;
  }

  &__related {
    border-top: 1px solid var(--c-line);
    background: var(--c-bg);
  }

  &__related-title { margin-bottom: var(--sp-8); }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--sp-5);
    margin: 0;
    padding: 0;
    list-style: none;

    @include down($bp-lg) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @include down($bp-sm) { grid-template-columns: 1fr; }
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

.sk {
  display: block;
  border-radius: var(--r-sm);
  background: linear-gradient(100deg, #E9ECF1 30%, #F1F3F6 50%, #E9ECF1 70%) 0 0 / 300% 100%;
  animation: shimmer 1.4s linear infinite;

  &--title { height: 40px; margin-bottom: var(--sp-3); }
  &--short { width: 60%; }
  &--media { height: 420px; margin-top: var(--sp-8); border-radius: var(--r-lg); }
}

@keyframes shimmer {
  to { background-position: -300% 0; }
}
</style>
