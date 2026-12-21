<template>
  <div class="page">
    <headerMain/>
    <main>
      <page-hero
          :eyebrow="$t('aboutPage.eyebrow')"
          :title="$t('aboutPage.title')"
          :lead="$t('aboutUs.aboutOptikom')"
          :crumbs="[{ label: $t('headerMin.aboutUs') }]"
      >
        <template #actions>
          <router-link class="ui-btn ui-btn--lg" :to="{ name: 'contact' }">
            {{ $t('aboutPage.ctaContacts') }}
            <ui-icon name="arrowRight" size="20"/>
          </router-link>
          <router-link class="ui-btn ui-btn--secondary ui-btn--lg" :to="{ name: 'coverages' }">
            <ui-icon name="pin" size="20"/>
            {{ $t('aboutPage.ctaCoverage') }}
          </router-link>
        </template>

        <template #aside>
          <div class="brand">
            <img src="../assets/optikom.svg" alt="" class="brand__logo" width="420" height="105">
            <dl class="brand__facts">
              <div v-for="n in 3" :key="n">
                <dt>{{ $t(`home.hero.fact${n}Value`) }}</dt>
                <dd>{{ $t(`home.hero.fact${n}Label`) }}</dd>
              </div>
            </dl>
          </div>
        </template>
      </page-hero>

      <aboutInfo/>
      <aboutTeam/>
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
import aboutInfo from "@/components/about-info";
import aboutTeam from "@/components/about-team";
import support from "@/components/support";

export default {
  name: 'about',
  components: {headerMain, footerMain, pageHero, uiIcon, aboutInfo, aboutTeam, support},
  metaInfo() {
    return {
      title: 'OPTIKOM',
      titleTemplate: `%s | ${this.$t('headerMin.aboutUs')}`,
    };
  },
}
</script>

<style lang="scss" scoped>
.brand {
  display: flex;
  flex-direction: column;
  gap: var(--sp-8);
  padding: clamp(24px, 4vw, 48px);
  border: 1px solid var(--c-line);
  border-radius: var(--r-xl);
  background: var(--c-surface);
  box-shadow: var(--shadow-lg);

  &__logo { width: 100%; max-width: 380px; height: auto; }

  &__facts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--sp-4);
    margin: 0;
    padding-top: var(--sp-6);
    border-top: 1px solid var(--c-line);

    dt {
      font-size: clamp(22px, 1vw + 14px, 28px);
      font-weight: var(--fw-extrabold);
      letter-spacing: -.02em;
      color: var(--c-ink);
    }

    dd {
      margin: 2px 0 0;
      font-size: var(--fs-sm);
      line-height: var(--lh-snug);
      color: var(--c-muted);
    }
  }
}
</style>
