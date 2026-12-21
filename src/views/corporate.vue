<template>
  <div class="page">
    <headerMain/>
    <main>
      <page-hero
          :eyebrow="$t('corporatePage.eyebrow')"
          :title="$t('corporatePage.title')"
          :lead="$t('corporatePage.lead')"
          :crumbs="[{ label: $t('headerMin.forOffice') }]"
      >
        <template #actions>
          <a class="ui-btn ui-btn--lg" :href="businessUrl">
            {{ $t('corporatePage.ctaSite') }}
            <ui-icon name="arrowUpRight" size="20"/>
          </a>
          <a class="ui-btn ui-btn--secondary ui-btn--lg" href="#lead" @click.prevent="toLead">
            {{ $t('corporatePage.ctaLead') }}
          </a>
        </template>

        <template #aside>
          <div class="office">
            <img src="../assets/optikom.svg" alt="" class="office__logo" width="200" height="50">
            <ul class="office__list">
              <li v-for="item in offer" :key="item.key">
                <span class="office__icon"><ui-icon :name="item.icon" size="22"/></span>
                {{ $t(`footer.forOffice.${item.key}`) }}
              </li>
            </ul>
            <a class="office__link" :href="businessUrl">
              business.optikom.uz
              <ui-icon name="arrowUpRight" size="18"/>
            </a>
          </div>
        </template>
      </page-hero>

      <services
          :only="['internet', 'IPPhone', 'security', 'coLocation']"
          :eyebrow="$t('corporatePage.servicesEyebrow')"
          :title="$t('corporatePage.servicesTitle')"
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
import services from "@/components/services";
import support from "@/components/support";

// Основной сайт для компаний — business.optikom.uz (туда же ведёт «Для офиса»
// в шапке). Эта страница — короткая витрина с переходом туда и заявкой.
export default {
  name: 'corporate',
  components: {headerMain, footerMain, pageHero, uiIcon, services, support},
  data() {
    return {
      businessUrl: 'https://business.optikom.uz',
      // Направления для офиса — те же, что в подвале сайта
      offer: [
        {key: 'internet', icon: 'globe'},
        {key: 'phone', icon: 'ipPhone'},
        {key: 'video', icon: 'shield'},
      ],
    };
  },
  methods: {
    toLead() {
      const el = document.getElementById('lead');
      if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
    },
  },
  metaInfo() {
    return {title: 'OPTIKOM', titleTemplate: `%s | ${this.$t('headerMin.forOffice')}`};
  },
}
</script>

<style lang="scss" scoped>
.office {
  display: flex;
  flex-direction: column;
  gap: var(--sp-6);
  padding: clamp(24px, 4vw, 40px);
  border-radius: var(--r-xl);
  background:
      radial-gradient(70% 60% at 100% 0%, rgba(26, 163, 224, .25), rgba(26, 163, 224, 0) 70%),
      linear-gradient(160deg, #1A2540 0%, var(--c-dark) 100%);
  box-shadow: var(--shadow-lg);
  color: #fff;

  &__logo {
    align-self: flex-start;
    width: 180px;
    height: auto;
    padding: 10px 14px;
    border-radius: var(--r-md);
    background: #fff;
    box-sizing: content-box;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
    margin: 0;
    padding: 0;
    list-style: none;

    li {
      display: flex;
      align-items: center;
      gap: var(--sp-4);
      padding: var(--sp-4);
      border: 1px solid rgba(255, 255, 255, .1);
      border-radius: var(--r-lg);
      background: rgba(255, 255, 255, .04);
      font-size: var(--fs-lg);
      font-weight: var(--fw-bold);
    }
  }

  &__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: var(--r-md);
    background: rgba(255, 255, 255, .1);
    color: #7FD3F5;
  }

  &__link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    align-self: flex-start;
    font-weight: var(--fw-bold);
    color: #fff;
    border-bottom: 1.5px solid rgba(255, 255, 255, .4);

    &:hover { color: #fff; border-color: #fff; }
  }
}
</style>
