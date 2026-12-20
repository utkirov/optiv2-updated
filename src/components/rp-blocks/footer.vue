<template>
  <footer class="footer">
    <div class="ui-container">
      <div class="footer__top">
        <div class="footer__brand">
          <router-link :to="{ name: 'home' }" class="footer__logo" aria-label="OPTIKOM">
            <img src="../../assets/optikom.svg" alt="OPTIKOM" width="160" height="40"/>
          </router-link>
          <a class="footer__phone" href="tel:+998787770001">+998 78 777 00 01</a>
          <p class="footer__phone-label">{{ $t('headerMin.support') }}</p>

          <p class="footer__label">{{ $t('home.footer.social') }}</p>
          <div class="footer__social">
            <a href="https://t.me/optikomuz" target="_blank" rel="noopener" aria-label="Telegram">
              <ui-icon name="telegram" size="20"/>
            </a>
            <a href="https://www.instagram.com/optikom.uz/" target="_blank" rel="noopener" aria-label="Instagram">
              <ui-icon name="instagram" size="20"/>
            </a>
            <a href="https://www.facebook.com/optikom.uz" target="_blank" rel="noopener" aria-label="Facebook">
              <ui-icon name="facebook" size="20"/>
            </a>
          </div>
        </div>

        <nav class="footer__col" :aria-label="$t('footer.servicesForHome.title')">
          <h3 class="footer__title">{{ $t('footer.servicesForHome.title') }}</h3>
          <ul>
            <li><router-link :to="{ name: 'internet' }">{{ $t('footer.servicesForHome.internet') }}</router-link></li>
            <li><router-link :to="{ name: 'coverages' }">{{ $t('footer.servicesForHome.coverage') }}</router-link></li>
            <li><router-link :to="{ name: 'tv' }">{{ $t('footer.servicesForHome.tv') }}</router-link></li>
            <li><router-link :to="{ name: 'service' }">{{ $t('footer.servicesForHome.phone') }}</router-link></li>
            <li><router-link :to="{ name: 'service' }">{{ $t('footer.servicesForHome.video') }}</router-link></li>
            <li><router-link :to="{ name: 'service' }">{{ $t('footer.servicesForHome.smartHome') }}</router-link></li>
          </ul>
        </nav>

        <nav class="footer__col" :aria-label="$t('footer.forOffice.title')">
          <h3 class="footer__title">{{ $t('footer.forOffice.title') }}</h3>
          <ul>
            <li><router-link :to="{ name: 'corporates' }">{{ $t('footer.forOffice.internet') }}</router-link></li>
            <li><router-link :to="{ name: 'corporates' }">{{ $t('footer.forOffice.phone') }}</router-link></li>
            <li><router-link :to="{ name: 'corporates' }">{{ $t('footer.forOffice.video') }}</router-link></li>
          </ul>
        </nav>

        <nav class="footer__col" :aria-label="$t('footer.aboutCompany.title')">
          <h3 class="footer__title">{{ $t('footer.aboutCompany.title') }}</h3>
          <ul>
            <li><router-link :to="{ name: 'about' }">{{ $t('footer.aboutCompany.aboutUs') }}</router-link></li>
            <li><router-link :to="{ name: 'contact' }">{{ $t('footer.aboutCompany.contacts') }}</router-link></li>
            <li><router-link :to="{ name: 'news' }">{{ $t('footer.aboutCompany.saleAndNews') }}</router-link></li>
            <li><router-link :to="{ name: 'documents' }">{{ $t('footer.aboutCompany.publicOffer') }}</router-link></li>
            <li><a href="https://gis.uz/" target="_blank" rel="noopener">{{ $t('footer.aboutCompany.uzkom') }}</a></li>
          </ul>
        </nav>

        <div class="footer__col">
          <h3 class="footer__title">{{ $t('footer.servicesForHome.payments') }}</h3>
          <ul class="footer__payments">
            <li><img src="../../assets/payments/click.png" alt="Click" loading="lazy"/></li>
            <li><img src="../../assets/payments/payme.png" alt="Payme" loading="lazy"/></li>
            <li><img src="../../assets/payments/paynet.png" alt="Paynet" loading="lazy"/></li>
            <li><img src="../../assets/payments/kapitalbank.png" alt="Kapitalbank" loading="lazy"/></li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <p>© 2021–{{ year }} Optikom</p>
        <a href="https://optikom.speedtestcustom.com" target="_blank" rel="noopener">Speedtest</a>
      </div>
    </div>
  </footer>
</template>

<script>
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "footermain",
  components: {uiIcon},
  data() {
    return {year: new Date().getFullYear()};
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.footer {
  padding-top: var(--sp-16);
  background: var(--c-dark);
  color: #fff;

  a { transition: color var(--dur) var(--ease); }

  &__top {
    display: grid;
    grid-template-columns: 1.3fr repeat(4, 1fr);
    gap: var(--sp-10) var(--sp-8);
    padding-bottom: var(--sp-12);

    @include down($bp-lg) { grid-template-columns: repeat(3, 1fr); }
    @include down($bp-md) { grid-template-columns: repeat(2, 1fr); }
    @include down(480px) { grid-template-columns: 1fr; }
  }

  &__brand {
    @include down($bp-lg) { grid-column: 1 / -1; }
  }

  &__logo {
    display: inline-flex;
    padding: 10px 14px;
    margin-bottom: var(--sp-6);
    border-radius: var(--r-md);
    background: #fff;

    img { display: block; width: 148px; height: auto; }
  }

  &__phone {
    display: block;
    font-size: 22px;
    font-weight: var(--fw-extrabold);
    color: #fff;

    &:hover { color: #FF8A8D; }
  }

  &__phone-label {
    margin: 2px 0 var(--sp-6);
    font-size: var(--fs-sm);
    color: #98A2B3;
  }

  &__label {
    margin: 0 0 var(--sp-3);
    font-size: var(--fs-sm);
    color: #98A2B3;
  }

  &__social {
    display: flex;
    gap: var(--sp-2);

    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: var(--r-md);
      background: rgba(255, 255, 255, .08);
      color: #fff;

      &:hover { background: rgba(255, 255, 255, .16); color: #fff; }
      &:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(26, 163, 224, .7); }
    }
  }

  &__title {
    margin: 0 0 var(--sp-4);
    font-size: var(--fs-sm);
    font-weight: var(--fw-bold);
    letter-spacing: .06em;
    text-transform: uppercase;
    color: #98A2B3;
  }

  &__col ul {
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);

    a {
      font-size: var(--fs-md);
      color: #E4E8EF;

      &:hover { color: #fff; text-decoration: underline; text-underline-offset: 3px; }
    }
  }

  ul.footer__payments {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 120px));
    gap: var(--sp-2);

    li {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 48px;
      padding: 8px 12px;
      border-radius: var(--r-sm);
      background: #fff;
    }

    img { max-width: 100%; max-height: 100%; object-fit: contain; }
  }

  &__bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--sp-3);
    padding: var(--sp-6) 0;
    border-top: 1px solid rgba(255, 255, 255, .1);
    font-size: var(--fs-sm);
    color: #98A2B3;

    p { margin: 0; }
    a { color: #98A2B3; &:hover { color: #fff; } }
  }
}
</style>
