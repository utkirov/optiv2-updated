<template>
  <div class="page">
    <headerMain/>
    <main>
      <status-screen icon="user" :title="$t('statusPage.cabinetTitle')" :text="$t('statusPage.cabinetText')">
        <div class="stores">
          <a class="store" href="https://apps.apple.com/us/app/my-optikom/id1630306585" target="_blank" rel="noopener">
            <i class="icon-icons8-app-store" aria-hidden="true"></i>
            <span><small>{{ $t('statusPage.storeDownload') }}</small>App Store</span>
          </a>
          <a class="store" href="https://play.google.com/store/apps/details?id=uz.optikom.app" target="_blank" rel="noopener">
            <i class="icon-icons8-google-play" aria-hidden="true"></i>
            <span><small>{{ $t('statusPage.storeDownload') }}</small>Google Play</span>
          </a>
        </div>
        <router-link class="ui-btn ui-btn--ghost cabinet-home" :to="{ name: 'home' }">{{ $t('statusPage.toHome') }}</router-link>
      </status-screen>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain";
import footerMain from "@/components/rp-blocks/footer";
import statusScreen from "@/components/ui/statusScreen";

// Сюда ведёт «Личный кабинет», если посетитель не в сети Optikom
export default {
  name: "cabinetOptiman",
  components: {headerMain, footerMain, statusScreen},
  metaInfo() {
    return {title: 'OPTIKOM', titleTemplate: `%s | ${this.$t('headerLinks.personalCabinet')}`};
  },
};
</script>

<style lang="scss" scoped>
.stores {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--sp-3);
  margin-top: var(--sp-8);
}

.store {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-3);
  min-width: 200px;
  padding: 12px 20px;
  border-radius: var(--r-md);
  background: var(--c-ink);
  color: #fff;
  text-align: left;
  transition: background-color var(--dur) var(--ease), transform var(--dur-fast) var(--ease);

  &:hover { background: #1E2940; color: #fff; }
  &:active { transform: translateY(1px); }
  &:focus-visible { outline: none; box-shadow: var(--ring); }

  i { font-size: 28px; }

  span {
    display: flex;
    flex-direction: column;
    font-size: var(--fs-lg);
    font-weight: var(--fw-bold);
    line-height: 1.2;
  }

  small {
    font-size: var(--fs-xs);
    font-weight: var(--fw-medium);
    opacity: .75;
  }
}

.cabinet-home { margin-top: var(--sp-4); }
</style>
