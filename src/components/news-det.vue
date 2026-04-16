<template>
  <section>
    <div class="container-fluid">
      <article>
        <div class="article__poster">
          <img :alt=name :src="poster">
        </div>
        <h1>{{ name }}</h1>
        <!-- ИЗМЕНЕНИЕ: используем v-html -->
        <div class="article__content" v-html="text"></div>
      </article>
    </div>
  </section>
</template>

<script>
import axios from "axios";
import { sanitizeHtml } from "@/utils/sanitize";

export default {
  name: "news-det",
  data: function () {
    return {
      name: "",
      text: "",
      poster: "",
    }
  },
  async created() {
    let routeId = this.$route.params.id;
    const lang = localStorage.getItem('lang') || 'ru';
    try {
      const DATA_FROM_API = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getArticleDetail/id=${routeId}`, {
        params: { lang: lang },
        headers: { 'lang': lang }
      });
      let news = DATA_FROM_API.data.data;
      this.name = news.name;
      this.text = sanitizeHtml(news.text);
      this.poster = news.poster;
    } catch (e) {
      // silent — страница покажет пустой контент
    }
  },
}
</script>

<style lang="scss" scoped>
@import "src/scss/vars";

section {
  padding: 100px;
  article {
    max-width: 1000px; margin: 0 auto; background: $colorWhite; padding: 50px; border-radius: 50px; display: block;
    .article__poster { display: flex; justify-content: center; }
    img { width: 100%; max-width: 500px; margin: 0 auto 30px auto; border-radius: 25px; }
  }
  h1 { font-style: normal; font-weight: 700; font-size: 1.8rem; line-height: 128%; letter-spacing: -0.025em; color: $colorBlack; }
  
  /* Стилизация контента новости */
  .article__content {
    font-weight: 500; font-size: 1rem; line-height: 180%; letter-spacing: -0.025em; color: $colorBlack;
    
    /* Используем ::v-deep для стилизации тегов внутри v-html */
    ::v-deep img { max-width: 100%; height: auto; border-radius: 10px; margin: 15px 0; }
    ::v-deep p { margin-bottom: 15px; }
    ::v-deep ul { list-style: disc; padding-left: 20px; margin-bottom: 15px; }
    ::v-deep li { margin-bottom: 5px; }
    ::v-deep a { color: $colorBlue; text-decoration: underline; }
    ::v-deep h2, ::v-deep h3 { margin-top: 20px; margin-bottom: 10px; font-weight: 600; }
  }

  @media screen and (max-width: 1000px) { article { padding: 50px; h1 { font-size: 2rem; } .article__content { font-size: 1.1rem; } } }
  @media screen and (max-width: 500px) { article { padding: 25px; border-radius: 25px; img { border-radius: 12.5px; } h1 { font-size: 1.2rem; } .article__content { font-size: 0.8rem; } } }
}
</style>