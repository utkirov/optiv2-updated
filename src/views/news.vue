<template>
  <div class="page">
    <headerMain/>
    <main>
      <page-hero
          :eyebrow="$t('newsPage.eyebrow')"
          :title="$t('news.title')"
          :lead="$t('newsPage.lead')"
          :crumbs="[{ label: $t('headerLinks.saleAndNews') }]"
      />
      <newsItem/>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain"
import footerMain from "@/components/rp-blocks/footer";
import pageHero from "@/components/ui/pageHero";
import newsItem from "@/components/news-item";

export default {
  name: 'news',
  components: {headerMain, footerMain, pageHero, newsItem},
  metaInfo() {
    return {
      title: 'OPTIKOM',
      titleTemplate: `%s | ${this.$t('headerLinks.saleAndNews')}`,
    };
  },
}
</script>
