<template>
  <div class="page">
    <headerMain/>
    <main>
      <page-hero
          :eyebrow="$t('internetPage.hero.eyebrow')"
          :title="$t('internetPage.hero.title')"
          :lead="$t('internetPage.hero.lead')"
          :crumbs="[{ label: $t('headerLinks.internet') }]"
      >
        <template #actions>
          <a class="ui-btn ui-btn--lg" href="#tariffs" @click.prevent="scrollTo('tariffs')">
            {{ $t('home.hero.ctaTariffs') }}
            <ui-icon name="arrowRight" size="20"/>
          </a>
          <router-link class="ui-btn ui-btn--secondary ui-btn--lg" :to="{ name: 'coverages' }">
            <ui-icon name="pin" size="20"/>
            {{ $t('home.hero.ctaCoverage') }}
          </router-link>
        </template>

        <template #aside>
          <div class="device">
            <img :src="routerImg" alt="" class="device__img" width="611" height="611">
            <ul class="device__badges">
              <li><ui-icon name="globe" size="18"/>{{ $t('internetPage.hero.badge1') }}</li>
              <li><ui-icon name="speed" size="18"/>{{ $t('internetPage.hero.badge2') }}</li>
              <li><ui-icon name="check" size="18"/>{{ $t('internetPage.hero.badge3') }}</li>
            </ul>
          </div>
        </template>
      </page-hero>

      <tariffs/>
      <internetWhy/>
      <internetConnect/>
      <services
          :only="['IPTV', 'mediaPortal', 'smartHome']"
          :eyebrow="$t('internetPage.more.eyebrow')"
          :title="$t('internetPage.more.title')"
      />
      <support/>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain"
import footerMain from "@/components/rp-blocks/footer";
import pageHero from "@/components/ui/pageHero";
import uiIcon from "@/components/ui/uiIcon";
import tariffs from "@/components/newTarifBlock.vue";
import internetWhy from "@/components/internet-why";
import internetConnect from "@/components/internet-connect";
import services from "@/components/services";
import support from "@/components/support";

export default {
  name: 'internet',
  components: {
    headerMain, footerMain, pageHero, uiIcon, tariffs, internetWhy, internetConnect, services, support,
  },
  data() {
    return {routerImg: 'img/router.webp'};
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
      titleTemplate: `%s | ${this.$t('headerLinks.internet')}`,
    };
  },
}
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.device {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1 / 1;
  max-width: 520px;
  margin-inline: auto;
  border-radius: var(--r-xl);
  background:
      radial-gradient(70% 60% at 50% 70%, rgba(26, 163, 224, .35), rgba(26, 163, 224, 0) 70%),
      linear-gradient(160deg, #1A2540 0%, var(--c-dark) 100%);
  box-shadow: var(--shadow-lg);
  overflow: hidden;

  @include down($bp-md) { max-width: 420px; width: 100%; }

  // На телефоне плашки уходят под фото, чтобы не закрывать роутер
  @include down($bp-sm) {
    flex-direction: column;
    aspect-ratio: auto;

    .device__img { aspect-ratio: 4 / 3; object-position: 50% 35%; }
    .device__badges { position: static; padding: var(--sp-3); gap: 6px; }
    .device__badges li { padding: 6px 10px; font-size: var(--fs-xs); }
  }

  // Фото со своим тёмным фоном — показываем его целиком, на всю карточку
  &__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__badges {
    position: absolute;
    left: var(--sp-5);
    right: var(--sp-5);
    bottom: var(--sp-5);
    display: flex;
    flex-wrap: wrap;
    gap: var(--sp-2);
    margin: 0;
    padding: 0;
    list-style: none;

    li {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      border-radius: var(--r-pill);
      background: rgba(255, 255, 255, .12);
      backdrop-filter: blur(6px);
      color: #fff;
      font-size: var(--fs-sm);
      font-weight: var(--fw-bold);

      .ui-icon { color: #7FD3F5; }
    }
  }
}
</style>
