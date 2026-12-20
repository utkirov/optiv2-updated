<template>
  <section v-if="loading || team.length" class="ui-section team">
    <div class="ui-container">
      <div class="ui-head">
        <div class="ui-head__text">
          <span class="ui-eyebrow">{{ $t('aboutPage.teamEyebrow') }}</span>
          <h2 class="ui-h2">{{ $t('aboutUs.team') }}</h2>
        </div>
      </div>

      <ul class="team__grid">
        <template v-if="loading">
          <li v-for="n in 6" :key="n" class="person person--skeleton" aria-hidden="true"></li>
        </template>
        <template v-else>
          <li v-for="(person, i) in team" :key="i" class="person">
            <div class="person__photo" :class="`person__photo--${i % 2 ? 'accent' : 'brand'}`">
              <img :src="person.image" :alt="person.name" loading="lazy">
            </div>
            <h3 class="person__name">{{ person.name }}</h3>
            <p class="person__role">{{ person.department }}</p>
          </li>
        </template>
      </ul>
    </div>
  </section>
</template>

<script>
import axios from "axios";
import {secureUrl} from "@/utils/url";

// В админке имена записаны капсом («МУЗАФФАР АБДУЛЛАЕВ») —
// приводим к обычному написанию «Музаффар Абдуллаев».
function titleCase(str) {
  return String(str || '')
      .toLocaleLowerCase('ru')
      .replace(/(^|[\s-])(\S)/g, (m, sep, ch) => sep + ch.toLocaleUpperCase('ru'));
}

export default {
  name: "about-team",
  data() {
    return {team: [], loading: true};
  },
  async created() {
    const lang = localStorage.getItem('lang') || 'ru';
    try {
      const res = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getEmployeeList?lang=${lang}`);
      this.team = (res.data.data || []).map(p => ({
        ...p,
        name: titleCase(p.name),
        department: (p.department || '').replace(/\s*\|\s*/g, ' · '),
        image: secureUrl(p.image),
      }));
    } catch (e) {
      // без команды блок просто не показывается
    } finally {
      this.loading = false;
    }
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.team {
  background: var(--c-surface);

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--sp-8) var(--sp-5);
    margin: 0;
    padding: 0;
    list-style: none;

    @include down($bp-md) { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--sp-6) var(--sp-3); }
  }
}

.person {
  &--skeleton {
    aspect-ratio: 4 / 5;
    border-radius: var(--r-lg);
    background: linear-gradient(100deg, #E9ECF1 30%, #F1F3F6 50%, #E9ECF1 70%) 0 0 / 300% 100%;
    animation: shimmer 1.4s linear infinite;
  }

  // Фото с прозрачным фоном — ставим на мягкую подложку в цветах бренда
  &__photo {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    aspect-ratio: 4 / 4.2;
    margin-bottom: var(--sp-4);
    overflow: hidden;
    border-radius: var(--r-lg);

    &--brand { background: linear-gradient(180deg, #FDF2F2 0%, #F9DADB 100%); }
    &--accent { background: linear-gradient(180deg, #EEF7FC 0%, #D3ECF8 100%); }

    img {
      width: 86%;
      height: auto;
      max-height: 96%;
      object-fit: contain;
      object-position: bottom;
    }
  }

  &__name {
    margin: 0;
    font-size: var(--fs-lg);
    font-weight: var(--fw-bold);
    color: var(--c-ink);

    @include down($bp-sm) { font-size: var(--fs-md); }
  }

  &__role {
    margin: 2px 0 0;
    font-size: var(--fs-sm);
    line-height: var(--lh-snug);
    color: var(--c-muted);
  }
}

@keyframes shimmer {
  to { background-position: -300% 0; }
}
</style>
