<template>
  <div class="page">
    <headerMain/>
    <main>
      <page-hero
          :eyebrow="$t('contactPage.eyebrow')"
          :title="$t('contact.title')"
          :lead="$t('contactPage.lead')"
          :crumbs="[{ label: $t('headerMin.contacts') }]"
      >
        <contactBody/>

        <template #aside>
          <div class="map">
            <iframe
                class="map__frame"
                src="https://yandex.com/map-widget/v1/-/CCUFuOEB3B"
                :title="$t('contactPage.mapTitle')"
                loading="lazy"
                allowfullscreen
            ></iframe>
            <a class="ui-btn ui-btn--secondary ui-btn--sm map__link" :href="mapUrl" target="_blank" rel="noopener">
              <ui-icon name="pin" size="18"/>
              {{ $t('contactPage.route') }}
            </a>
          </div>
        </template>
      </page-hero>

      <support
          hide-contacts
          :eyebrow="$t('contactPage.formEyebrow')"
          :title="$t('contactPage.formTitle')"
          :text="$t('contactPage.formText')"
      />
    </main>
    <footerMain/>
  </div>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain";
import footerMain from "@/components/rp-blocks/footer";
import pageHero from "@/components/ui/pageHero";
import uiIcon from "@/components/ui/uiIcon";
import contactBody from "@/components/contact-body";
import support from "@/components/support";

export default {
  name: 'contacts',
  components: {headerMain, footerMain, pageHero, uiIcon, contactBody, support},
  data() {
    return {mapUrl: 'https://yandex.com/maps/org/optikom/63635065331/'};
  },
  metaInfo() {
    return {
      title: 'OPTIKOM',
      titleTemplate: `%s | ${this.$t('headerMin.contacts')}`,
    };
  },
}
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.map {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--c-line);
  border-radius: var(--r-xl);
  background: var(--c-bg);
  box-shadow: var(--shadow-lg);

  &__frame {
    display: block;
    width: 100%;
    height: 560px;
    border: 0;

    @include down($bp-md) { height: 380px; }
  }

  &__link {
    position: absolute;
    left: var(--sp-4);
    bottom: var(--sp-4);
    box-shadow: var(--shadow-md);
  }
}
</style>
