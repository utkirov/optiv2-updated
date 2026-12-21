<template>
  <div class="page">
    <headerMain/>
    <main>
      <page-hero
          :eyebrow="$t('offerPage.eyebrow')"
          :title="$t('footer.aboutCompany.publicOffer')"
          :lead="$t('offerPage.lead')"
          :crumbs="[{ label: $t('footer.aboutCompany.publicOffer') }]"
      >
        <template #actions>
          <!-- download заставляет браузер сохранить файл, а не открыть во вкладке -->
          <a :href="pdfUrl" :download="fileName" class="ui-btn ui-btn--lg">
            <ui-icon name="file" size="20"/>
            {{ $t('offer.download') }}
          </a>
          <a :href="pdfUrl" target="_blank" rel="noopener" class="ui-btn ui-btn--secondary ui-btn--lg">
            {{ $t('offer.openInNewTab') }}
            <ui-icon name="arrowUpRight" size="20"/>
          </a>
        </template>
      </page-hero>

      <section class="offer">
        <div class="ui-container">
          <!-- Встроенный просмотрщик. Мобильные браузеры (особенно iOS Safari) PDF
               внутри <object> не показывают — для них внутри есть запасной вариант. -->
          <object :data="pdfUrl" type="application/pdf" class="offer__viewer">
            <div class="offer__fallback">
              <ui-icon name="file" size="40"/>
              <p>{{ $t('offer.cantDisplay') }}</p>
              <a :href="pdfUrl" target="_blank" rel="noopener" class="ui-btn">{{ $t('offer.download') }}</a>
            </div>
          </object>
        </div>
      </section>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain";
import footerMain from "@/components/rp-blocks/footer";
import pageHero from "@/components/ui/pageHero";
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "documents",
  components: {headerMain, footerMain, pageHero, uiIcon},
  data() {
    return {
      pdfUrl: `${process.env.BASE_URL}docs/publichnaya-oferta.pdf`,
      // Имя, под которым файл ляжет в «Загрузки» — понятнее, чем транслит из URL
      fileName: 'Публичная оферта OPTIKOM.pdf',
    };
  },
  metaInfo() {
    return {title: 'OPTIKOM', titleTemplate: `%s | ${this.$t('footer.aboutCompany.publicOffer')}`};
  },
}
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.offer {
  padding-bottom: var(--sp-section);
  background: var(--c-surface);

  &__viewer {
    display: block;
    width: 100%;
    height: 85vh;
    min-height: 560px;
    border: 1px solid var(--c-line);
    border-radius: var(--r-lg);
    background: var(--c-bg);

    @include down($bp-md) { height: auto; min-height: 0; }
  }

  &__fallback {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--sp-4);
    padding: var(--sp-12) var(--sp-6);
    text-align: center;
    color: var(--c-muted);

    .ui-icon { color: var(--c-accent); }
    p { margin: 0; }
  }
}
</style>
