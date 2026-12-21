<template>
  <div class="page">
    <headerMain/>
    <main>
      <status-screen icon="lock" :title="$t('statusPage.optimanTitle')" :text="$t('statusPage.optimanText')">
        <template #actions>
          <router-link class="ui-btn ui-btn--lg" :to="{ name: 'coverages' }">{{ $t('statusPage.connect') }}</router-link>
          <router-link class="ui-btn ui-btn--secondary ui-btn--lg" :to="{ name: 'home' }">{{ $t('statusPage.toHome') }}</router-link>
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

// Сюда ведёт кнопка «Ресурсы» и постеры Optimedia, если /api/v1/check
// сказал, что посетитель не в сети Optikom
export default {
  name: "optiMan",
  components: {headerMain, footerMain, statusScreen},
  metaInfo() {
    return {title: 'OPTIKOM', titleTemplate: `%s | ${this.$t('statusPage.optimanTitle')}`};
  },
}
</script>
