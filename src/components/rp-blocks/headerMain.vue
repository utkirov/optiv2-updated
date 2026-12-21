<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled }">
    <!-- Верхняя строка: разделы о компании. Сворачивается при прокрутке,
         чтобы закреплённая шапка занимала меньше места. -->
    <div class="topbar">
      <div class="ui-container topbar__inner">
        <nav class="topbar__nav" :aria-label="$t('headerMin.aboutUs')">
          <router-link :to="{ name: 'homePage' }">{{ $t('headerMin.forHome') }}</router-link>
          <!-- Ведёт на отдельный сайт для бизнеса, а не на внутренний маршрут -->
          <a :href="businessUrl">{{ $t('headerMin.forOffice') }}</a>
          <router-link :to="{ name: 'coverages' }">{{ $t('headerMin.coverage') }}</router-link>
          <router-link :to="{ name: 'about' }">{{ $t('headerMin.aboutUs') }}</router-link>
          <router-link :to="{ name: 'contact' }">{{ $t('headerMin.contacts') }}</router-link>
          <router-link :to="{ name: 'vacancy' }">{{ $t('headerMin.vacancy') }}</router-link>
          <a href="https://optikom.speedtestcustom.com" target="_blank" rel="noopener">Speedtest</a>
        </nav>
        <change-language/>
      </div>
    </div>

    <div class="mainbar">
      <div class="ui-container mainbar__inner">
        <router-link :to="{ name: 'home' }" class="logo" aria-label="OPTIKOM">
          <img src="../../assets/optikom.svg" alt="OPTIKOM" width="160" height="40"/>
        </router-link>

        <nav class="mainnav" :aria-label="$t('home.nav.menu')">
          <router-link :to="{ name: 'internet' }">{{ $t('headerLinks.internet') }}</router-link>
          <router-link :to="{ name: 'tv' }">{{ $t('headerLinks.tv') }}</router-link>
          <!-- Ресурсы доступны только из сети Optikom, поэтому сначала
               спрашиваем /api/v1/check, а не ведём сразу на optimedia.uz -->
          <button type="button" class="mainnav__btn" @click="checkOptiMan('https://optimedia.uz')">
            {{ $t('headerLinks.resources') }}
          </button>
          <router-link :to="{ name: 'news' }" :class="{ 'router-link-active': $route.name === 'newsDetail' }">
            {{ $t('headerLinks.saleAndNews') }}
          </router-link>
          <router-link :to="{ name: 'service' }">{{ $t('headerLinks.services') }}</router-link>
        </nav>

        <div class="mainbar__actions">
          <a class="support" :href="phoneHref">
            <span class="support__num">{{ phone }}</span>
            <span class="support__label">{{ $t('headerMin.support') }}</span>
          </a>

          <button type="button" class="ui-btn ui-btn--secondary ui-btn--sm cabinet" @click="checkCabinet('https://cabinet.optikom.uz/')">
            <ui-icon name="user" size="18"/>
            <span class="cabinet__text">{{ $t('headerLinks.personalCabinet') }}</span>
          </button>

          <a class="icon-btn mob-only" :href="phoneHref" :aria-label="$t('home.nav.callUs')">
            <ui-icon name="phone" size="20"/>
          </a>
          <button
              type="button"
              class="icon-btn mob-only"
              :aria-label="$t('home.nav.menu')"
              aria-controls="mobile-menu"
              :aria-expanded="burger ? 'true' : 'false'"
              @click="openBurger"
          >
            <ui-icon name="menu" size="22"/>
          </button>
        </div>
      </div>
    </div>

    <!-- Мобильное меню -->
    <transition name="drawer">
      <div v-if="burger" id="mobile-menu" class="drawer" role="dialog" aria-modal="true" :aria-label="$t('home.nav.menu')">
        <div class="drawer__head">
          <router-link :to="{ name: 'home' }" class="logo" @click.native="closeBurger">
            <img src="../../assets/optikom.svg" alt="OPTIKOM" width="140" height="35"/>
          </router-link>
          <button ref="closeBtn" type="button" class="icon-btn" :aria-label="$t('utils.close')" @click="closeBurger">
            <ui-icon name="close" size="22"/>
          </button>
        </div>

        <nav class="drawer__main">
          <router-link :to="{ name: 'internet' }">{{ $t('headerLinks.internet') }}</router-link>
          <router-link :to="{ name: 'tv' }">{{ $t('headerLinks.tv') }}</router-link>
          <button type="button" @click="checkOptiMan('https://optimedia.uz')">{{ $t('headerLinks.resources') }}</button>
          <router-link :to="{ name: 'news' }">{{ $t('headerLinks.saleAndNews') }}</router-link>
          <router-link :to="{ name: 'service' }">{{ $t('headerLinks.services') }}</router-link>
        </nav>

        <nav class="drawer__secondary">
          <router-link :to="{ name: 'homePage' }">{{ $t('headerMin.forHome') }}</router-link>
          <a :href="businessUrl">{{ $t('headerMin.forOffice') }}</a>
          <router-link :to="{ name: 'coverages' }">{{ $t('headerMin.coverage') }}</router-link>
          <router-link :to="{ name: 'about' }">{{ $t('headerMin.aboutUs') }}</router-link>
          <router-link :to="{ name: 'contact' }">{{ $t('headerMin.contacts') }}</router-link>
          <router-link :to="{ name: 'vacancy' }">{{ $t('headerMin.vacancy') }}</router-link>
          <a href="https://optikom.speedtestcustom.com" target="_blank" rel="noopener">Speedtest</a>
        </nav>

        <div class="drawer__foot">
          <button type="button" class="ui-btn ui-btn--block" @click="checkCabinet('https://cabinet.optikom.uz/')">
            <ui-icon name="user" size="20"/>
            {{ $t('headerLinks.personalCabinet') }}
          </button>
          <a class="ui-btn ui-btn--secondary ui-btn--block" :href="phoneHref">
            <ui-icon name="phone" size="20"/>
            {{ phone }}
          </a>
          <change-language/>
        </div>
      </div>
    </transition>
  </header>
</template>

<script>
import axios from "axios";
import ChangeLanguage from "@/components/changeLanguage";
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "headerMain",
  components: {ChangeLanguage, uiIcon},
  data() {
    return {
      burger: false,
      scrolled: false,
      businessUrl: "https://business.optikom.uz",
      phone: "+998 78 777 00 01",
      phoneHref: "tel:+998787770001",
    };
  },
  watch: {
    // Переход по ссылке внутри меню закрывает его
    $route() {
      this.closeBurger();
    },
  },
  mounted() {
    this.onScroll();
    window.addEventListener("scroll", this.onScroll, {passive: true});
    document.addEventListener("keydown", this.onKeydown);
  },
  beforeDestroy() {
    window.removeEventListener("scroll", this.onScroll);
    document.removeEventListener("keydown", this.onKeydown);
    document.body.classList.remove("is-locked");
  },
  methods: {
    onScroll() {
      this.scrolled = window.scrollY > 24;
    },
    onKeydown(e) {
      if (e.key === "Escape" && this.burger) this.closeBurger();
    },
    openBurger() {
      this.burger = true;
      document.body.classList.add("is-locked");
      this.$nextTick(() => this.$refs.closeBtn && this.$refs.closeBtn.focus());
    },
    closeBurger() {
      this.burger = false;
      document.body.classList.remove("is-locked");
    },
    safeNavigate(url) {
      try {
        const parsed = new URL(url)
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
          window.location.href = url
        }
      } catch (e) {
        // невалидный URL — игнорируем
      }
    },
    // Ресурсы и кабинет открываются только из сети Optikom.
    // Если проверить не удалось — показываем страницу с объяснением.
    async isOptiMan() {
      try {
        const res = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/check`);
        return res.data.data.optiMan === true;
      } catch (e) {
        return false;
      }
    },
    async checkOptiMan(url) {
      if (await this.isOptiMan()) this.safeNavigate(url);
      else window.location.href = "/optiman";
    },
    async checkCabinet(url) {
      if (await this.isOptiMan()) this.safeNavigate(url);
      else window.location.href = "/optimanCabinet";
    },
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

$nav-bp: 1100px;

.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--c-surface);
  border-bottom: 1px solid var(--c-line);
  transition: box-shadow var(--dur) var(--ease);

  &.is-scrolled { box-shadow: var(--shadow-md); }
}

/* --- Верхняя строка ---------------------------------------------------- */
.topbar {
  max-height: 44px;
  overflow: hidden;
  border-bottom: 1px solid var(--c-line);
  background: var(--c-bg);
  transition: max-height var(--dur) var(--ease), border-color var(--dur) var(--ease);

  .is-scrolled & { max-height: 0; border-color: transparent; }

  @include down($nav-bp) { display: none; }

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 44px;
  }

  &__nav {
    display: flex;
    flex-wrap: wrap;
    gap: var(--sp-6);

    a {
      font-size: var(--fs-sm);
      font-weight: var(--fw-medium);
      color: var(--c-muted);
      transition: color var(--dur) var(--ease);

      &:hover,
      &.router-link-exact-active { color: var(--c-ink); }
    }
  }
}

/* --- Основная строка --------------------------------------------------- */
.mainbar__inner {
  display: flex;
  align-items: center;
  gap: var(--sp-8);
  min-height: var(--header-h);

  @include down($nav-bp) { min-height: 64px; gap: var(--sp-4); }
}

.logo {
  display: inline-flex;
  flex: none;

  img { display: block; width: 160px; height: auto; }

  @include down($bp-sm) { img { width: 132px; } }
}

.mainnav {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  margin-right: auto;

  @include down($nav-bp) { display: none; }

  a,
  &__btn {
    position: relative;
    padding: 10px 12px;
    border: 0;
    border-radius: var(--r-sm);
    background: none;
    color: var(--c-ink);
    font: inherit;
    font-size: 15px;
    font-weight: var(--fw-semibold);
    white-space: nowrap;
    transition: background-color var(--dur) var(--ease), color var(--dur) var(--ease);

    &:hover { background: var(--c-bg); }
    &:focus-visible { outline: none; box-shadow: var(--ring); }
  }

  a.router-link-active::after {
    content: "";
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: -14px;
    height: 3px;
    border-radius: 3px 3px 0 0;
    background: var(--c-brand);
  }
}

.mainbar__actions {
  display: flex;
  align-items: center;
  gap: var(--sp-4);

  @include down($nav-bp) { margin-left: auto; gap: var(--sp-2); }
}

.support {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  line-height: 1.25;

  &__num { font-size: 16px; font-weight: var(--fw-extrabold); color: var(--c-ink); white-space: nowrap; }
  &__label { font-size: var(--fs-xs); color: var(--c-muted); }

  &:hover .support__num { color: var(--c-brand); }

  @include down(1280px) { display: none; }
}

.cabinet {
  @include down($nav-bp) {
    min-height: 44px;
    width: 44px;
    padding: 0;
    .cabinet__text { display: none; }
  }
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1.5px solid var(--c-line-strong);
  border-radius: var(--r-sm);
  background: var(--c-surface);
  color: var(--c-ink);

  &:hover { background: var(--c-bg); color: var(--c-ink); }
  &:focus-visible { outline: none; box-shadow: var(--ring); }
}

.mob-only {
  @include up($nav-bp) { display: none; }
}

/* --- Мобильное меню ---------------------------------------------------- */
.drawer {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  flex-direction: column;
  padding: 0 var(--gutter) var(--sp-6);
  overflow-y: auto;
  background: var(--c-surface);

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 64px;
    margin-bottom: var(--sp-4);
  }

  &__main {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--c-line);

    a,
    button {
      display: flex;
      padding: 16px 0;
      border: 0;
      border-bottom: 1px solid var(--c-line);
      background: none;
      color: var(--c-ink);
      font: inherit;
      font-size: 20px;
      font-weight: var(--fw-bold);
      text-align: left;

      &.router-link-active { color: var(--c-brand); }
    }
  }

  &__secondary {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--sp-3) var(--sp-4);
    padding: var(--sp-6) 0;

    a {
      font-size: var(--fs-md);
      font-weight: var(--fw-medium);
      color: var(--c-ink-2);
    }
  }

  &__foot {
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
    margin-top: auto;

    .lang { align-self: flex-start; margin-top: var(--sp-2); }
  }
}

.drawer-enter-active,
.drawer-leave-active { transition: opacity var(--dur) var(--ease), transform var(--dur) var(--ease); }
.drawer-enter,
.drawer-leave-to { opacity: 0; transform: translateY(-8px); }
</style>

<style lang="scss">
/* Блокировка прокрутки страницы под открытым мобильным меню */
body.is-locked { overflow: hidden; }
</style>
