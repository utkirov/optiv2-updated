<template>
  <div class="page">
    <headerMain/>
    <main>
      <status-screen code="404" :title="$t('statusPage.notFoundTitle')" :text="$t('statusPage.notFoundText')">
        <template #actions>
          <router-link class="ui-btn ui-btn--lg" :to="{ name: 'home' }">{{ $t('statusPage.toHome') }}</router-link>
          <router-link class="ui-btn ui-btn--secondary ui-btn--lg" :to="{ name: 'internet' }">{{ $t('statusPage.toTariffs') }}</router-link>
        </template>
      </status-screen>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain"
import footerMain from "@/components/rp-blocks/footer";
import statusScreen from "@/components/ui/statusScreen";

export default {
  name: "page404",
  components: {headerMain, footerMain, statusScreen},
  metaInfo() {
    return {title: 'OPTIKOM', titleTemplate: `%s | ${this.$t('statusPage.notFoundTitle')}`};
  },
}
</script>
