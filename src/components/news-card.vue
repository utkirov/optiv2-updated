<template>
  <article class="ncard" :class="{ 'ncard--featured': featured }">
    <div class="ncard__media">
      <img v-if="article.poster" :src="article.poster" :alt="''" loading="lazy">
    </div>
    <div class="ncard__body">
      <time v-if="article.dateLabel" class="ncard__date" :datetime="article.dateIso">{{ article.dateLabel }}</time>
      <h3 class="ncard__title">
        <!-- Ссылка растянута на всю карточку через ::after -->
        <router-link :to="{ name: 'newsDetail', params: { id: article.id, slug: article.slug } }" class="ncard__link">
          {{ article.title }}
        </router-link>
      </h3>
      <p v-if="article.excerpt" class="ncard__excerpt">{{ article.excerpt }}</p>
    </div>
  </article>
</template>

<script>
export default {
  name: "news-card",
  props: {
    article: {type: Object, required: true},
    featured: {type: Boolean, default: false},
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.ncard {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  background: var(--c-surface);
  transition: box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease), border-color var(--dur) var(--ease);

  &:hover {
    border-color: var(--c-line-strong);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);

    .ncard__media img { transform: scale(1.03); }
    .ncard__title { color: var(--c-brand); }
  }

  &:focus-within { box-shadow: var(--ring); }

  // Постеры в админке и квадратные, и широкие: 4:3 с привязкой к верху
  // сохраняет заголовок на квадратных баннерах и почти не режет широкие
  &__media {
    aspect-ratio: 4 / 3;
    overflow: hidden;
    background: var(--c-bg);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      transition: transform .5s var(--ease);
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: var(--sp-2);
    padding: var(--sp-5) var(--sp-6) var(--sp-6);
  }

  &__date {
    font-size: var(--fs-sm);
    font-weight: var(--fw-semibold);
    color: var(--c-muted);
  }

  &__title {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    font-size: var(--fs-lg);
    font-weight: var(--fw-bold);
    line-height: var(--lh-snug);
    color: var(--c-ink);
    transition: color var(--dur) var(--ease);
  }

  &__link {
    color: inherit;

    &::after { content: ""; position: absolute; inset: 0; }
    &:hover { color: inherit; }
    &:focus-visible { outline: none; }
  }

  &__excerpt {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    font-size: var(--fs-sm);
    line-height: var(--lh-normal);
    color: var(--c-muted);
  }

  // Первая статья — крупно, картинка слева
  &--featured {
    @include up($bp-md) {
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);

      .ncard__media { aspect-ratio: 4 / 3; }
      .ncard__body { justify-content: center; padding: var(--sp-10); }
      .ncard__title { font-size: var(--fs-h3); -webkit-line-clamp: 4; }
      .ncard__excerpt { font-size: var(--fs-md); -webkit-line-clamp: 4; }
    }
  }
}
</style>
