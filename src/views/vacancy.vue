<template>
  <div class="page">
    <headerMain/>
    <main>
      <page-hero
          :eyebrow="$t('vacancyPage.eyebrow')"
          :title="$t('vacancyPage.title')"
          :lead="$t('vacancyPage.lead')"
          :crumbs="[{ label: $t('headerMin.vacancy') }]"
      />
      <vacancy__body/>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain";
import footerMain from "@/components/rp-blocks/footer";
import pageHero from "@/components/ui/pageHero";
import vacancy__body from "@/components/vacancy__body";

export default {
  name: 'vacancy',
  components: {headerMain, footerMain, pageHero, vacancy__body},
  metaInfo() {
    return {
      title: 'OPTIKOM',
      titleTemplate: `%s | ${this.$t('headerMin.vacancy')}`,
    };
  },
}
</script>
