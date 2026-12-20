<template>
  <div class="page">
    <headerMain/>
    <main>
      <page-hero
          :eyebrow="$t('tvPage.hero.eyebrow')"
          :title="$t('tvPage.hero.title')"
          :lead="$t('tvPage.hero.lead')"
          :crumbs="[{ label: $t('headerLinks.tv') }]"
      >
        <template #actions>
          <a class="ui-btn ui-btn--lg" href="#tariffs" @click.prevent="scrollTo('tariffs')">
            {{ $t('home.hero.ctaTariffs') }}
            <ui-icon name="arrowRight" size="20"/>
          </a>
          <a class="ui-btn ui-btn--secondary ui-btn--lg" href="#channels" @click.prevent="scrollTo('channels')">
            <ui-icon name="tv" size="20"/>
            {{ $t('tvPage.hero.ctaChannels') }}
          </a>
        </template>

        <template #aside>
          <!-- Коллаж из логотипов реальных каналов: пока список грузится,
               держим место плитками-заглушками -->
          <div class="wall" aria-hidden="true">
            <span v-for="(c, i) in wall" :key="i" class="wall__cell" :class="{ 'wall__cell--empty': !c }">
              <img v-if="c" :src="c.image" alt="">
            </span>
          </div>
        </template>
      </page-hero>

      <tvCanals :channels="channels" :loading="loading"/>
      <resources/>
      <tariffs/>
      <support/>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import axios from "axios";
import headerMain from "@/components/rp-blocks/headerMain"
import footerMain from "@/components/rp-blocks/footer";
import pageHero from "@/components/ui/pageHero";
import uiIcon from "@/components/ui/uiIcon";
import tvCanals from "@/components/tv-canals";
import resources from "@/components/resources";
import tariffs from "@/components/newTarifBlock.vue";
import support from "@/components/support";
import {secureUrl} from "@/utils/url";

const WALL_SIZE = 12;

export default {
  name: 'tv',
  components: {
    headerMain, footerMain, pageHero, uiIcon, tvCanals, resources, tariffs, support,
  },
  data() {
    return {
      channels: [],
      loading: true,
    };
  },
  computed: {
    wall() {
      const cells = this.channels.slice(0, WALL_SIZE);
      while (cells.length < WALL_SIZE) cells.push(null);
      return cells;
    },
  },
  async created() {
    // API отдаёт каналы страницами по 18. Их немного (около 80), поэтому
    // забираем все сразу: так работает поиск и не нужна кнопка «ещё» с подгрузкой.
    const url = (page) => `${process.env.VUE_APP_API_BASE}/api/v1/web/tv/getList?page=${page}`;
    try {
      const first = await axios.get(url(1));
      const {list, lastPage} = first.data.data;
      const rest = await Promise.all(
          Array.from({length: Math.max(0, (lastPage || 1) - 1)}, (_, i) => axios.get(url(i + 2)))
      );
      const all = list.concat(...rest.map(r => r.data.data.list || []));
      this.channels = all.map(c => ({...c, image: secureUrl(c.image)}));
    } catch (e) {
      // Каналы не загрузились — страница остаётся рабочей без списка
    } finally {
      this.loading = false;
    }
  },
  methods: {
    scrollTo(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
    },
  },
  metaInfo() {
    return {
      title: 'OPTIKOM',
      titleTemplate: `%s | ${this.$t('headerLinks.tv')}`,
    };
  },
}
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.wall {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--sp-3);
  max-width: 520px;
  margin-inline: auto;
  padding: var(--sp-5);
  border-radius: var(--r-xl);
  background:
      radial-gradient(70% 60% at 50% 100%, rgba(26, 163, 224, .3), rgba(26, 163, 224, 0) 70%),
      linear-gradient(160deg, #1A2540 0%, var(--c-dark) 100%);
  box-shadow: var(--shadow-lg);

  @include down($bp-md) { max-width: 440px; }
  @include down($bp-sm) { gap: var(--sp-2); padding: var(--sp-3); }

  &__cell {
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1 / 1;
    padding: 14%;
    border-radius: var(--r-md);
    background: #fff;

    img { max-width: 100%; max-height: 100%; object-fit: contain; }

    &--empty { background: rgba(255, 255, 255, .08); }

    // Лёгкое «шахматное» смещение рядов, чтобы коллаж не выглядел таблицей
    &:nth-child(4n + 2),
    &:nth-child(4n + 4) { transform: translateY(10px); }
  }
}
</style>
