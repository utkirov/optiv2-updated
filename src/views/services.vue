<template>
  <div class="page">
    <headerMain/>
    <main>
      <page-hero
          :eyebrow="$t('servicesPage.hero.eyebrow')"
          :title="$t('servicesPage.hero.title')"
          :lead="$t('servicesPage.hero.lead')"
          :crumbs="[{ label: $t('headerLinks.services') }]"
      >
        <template #actions>
          <a class="ui-btn ui-btn--lg" href="#lead" @click.prevent="order('')">
            {{ $t('servicesPage.hero.cta') }}
            <ui-icon name="arrowRight" size="20"/>
          </a>
          <a class="ui-btn ui-btn--secondary ui-btn--lg" href="tel:+998787770001">
            <ui-icon name="phone" size="20"/>
            +998 78 777 00 01
          </a>
        </template>
      </page-hero>

      <service-items @order="order"/>
      <support ref="lead"/>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain";
import footerMain from "@/components/rp-blocks/footer";
import pageHero from "@/components/ui/pageHero";
import uiIcon from "@/components/ui/uiIcon";
import serviceItems from "@/components/serviceItems";
import support from "@/components/support";

export default {
  name: 'services',
  components: {headerMain, footerMain, pageHero, uiIcon, serviceItems, support},
  methods: {
    // «Заказать» у услуги: подставляем её название в сообщение формы
    // и прокручиваем к ней — человеку остаётся ввести имя и телефон
    order(name) {
      const lead = this.$refs.lead;
      if (name && lead) {
        lead.sent = false;
        lead.message = this.$t('servicesPage.orderMessage', {name});
      }
      if (lead) {
        lead.$el.scrollIntoView({behavior: 'smooth', block: 'start'});
        const input = lead.$el.querySelector('input');
        if (input) setTimeout(() => input.focus({preventScroll: true}), 500);
      }
    },
  },
  metaInfo() {
    return {
      title: 'OPTIKOM',
      titleTemplate: `%s | ${this.$t('headerLinks.services')}`,
    };
  },
}
</script>
