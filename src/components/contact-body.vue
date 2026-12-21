<template>
  <div class="contacts">
    <ul class="contacts__list">
      <li v-for="item in items" :key="item.key">
        <component :is="item.href ? 'a' : 'div'" :href="item.href" :target="item.external ? '_blank' : null"
                   :rel="item.external ? 'noopener' : null" class="ccard">
          <span class="ccard__icon" :class="`ccard__icon--${item.tone}`">
            <ui-icon :name="item.icon" size="22"/>
          </span>
          <span class="ccard__text">
            <span class="ccard__label">{{ item.label }}</span>
            <strong class="ccard__value">{{ item.value }}</strong>
          </span>
        </component>
      </li>
    </ul>

    <div class="contacts__social">
      <a href="https://t.me/optikomuz" target="_blank" rel="noopener" aria-label="Telegram"><ui-icon name="telegram" size="20"/></a>
      <a href="https://www.instagram.com/optikom.uz/" target="_blank" rel="noopener" aria-label="Instagram"><ui-icon name="instagram" size="20"/></a>
      <a href="https://www.facebook.com/optikom.uz" target="_blank" rel="noopener" aria-label="Facebook"><ui-icon name="facebook" size="20"/></a>
    </div>
  </div>
</template>

<script>
import uiIcon from "@/components/ui/uiIcon";

// Карточки контактов. Карта и форма обращения — отдельно, на странице contacts.vue.
export default {
  name: "contact-body",
  components: {uiIcon},
  computed: {
    items() {
      const c = (k) => this.$t(`contact.contacts.${k}`).trim();
      return [
        {key: 'phone', icon: 'headset', tone: 'brand', label: c('supportTitle'), value: c('supportBody'), href: 'tel:+998787770001'},
        {key: 'tg', icon: 'telegram', tone: 'accent', label: this.$t('contactPage.telegramTitle'), value: '@optikomuz', href: 'https://t.me/optikomuz', external: true},
        {key: 'mail', icon: 'mail', tone: 'accent', label: c('emailTitle'), value: c('emailBody'), href: `mailto:${c('emailBody')}`},
        {key: 'addr', icon: 'pin', tone: 'brand', label: c('addressTitle'), value: c('addressBody')},
      ];
    },
  },
};
</script>

<style lang="scss" scoped>
.contacts {
  &__list {
    display: flex;
    flex-direction: column;
    gap: var(--sp-3);
    margin: var(--sp-8) 0 0;
    padding: 0;
    list-style: none;
  }

  &__social {
    display: flex;
    gap: var(--sp-2);
    margin-top: var(--sp-5);

    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border: 1px solid var(--c-line);
      border-radius: var(--r-md);
      background: var(--c-surface);
      color: var(--c-ink);

      &:hover { border-color: var(--c-line-strong); background: var(--c-bg); color: var(--c-ink); }
      &:focus-visible { outline: none; box-shadow: var(--ring); }
    }
  }
}

.ccard {
  display: flex;
  align-items: center;
  gap: var(--sp-4);
  padding: var(--sp-4);
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  background: var(--c-surface);
  color: var(--c-ink);
  transition: border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease);

  &[href]:hover {
    border-color: var(--c-line-strong);
    box-shadow: var(--shadow-md);
    color: var(--c-ink);

    .ccard__value { color: var(--c-brand); }
  }

  &:focus-visible { outline: none; box-shadow: var(--ring); }

  &__icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: var(--r-md);

    &--brand { background: var(--c-brand-soft); color: var(--c-brand); }
    &--accent { background: var(--c-accent-soft); color: var(--c-accent); }
  }

  &__text { display: flex; flex-direction: column; min-width: 0; }
  &__label { font-size: var(--fs-sm); color: var(--c-muted); }

  &__value {
    font-size: var(--fs-lg);
    font-weight: var(--fw-bold);
    line-height: var(--lh-snug);
    overflow-wrap: anywhere;
    transition: color var(--dur) var(--ease);
  }
}
</style>
