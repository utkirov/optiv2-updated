<template>
  <section class="status">
    <div class="ui-container status__inner">
      <div class="status__badge" :class="{ 'status__badge--code': code }" aria-hidden="true">
        <span v-if="code">{{ code }}</span>
        <ui-icon v-else :name="icon" size="40"/>
      </div>

      <h1 class="ui-h1 status__title">{{ title }}</h1>
      <p v-if="text" class="ui-lead status__text">{{ text }}</p>

      <div v-if="$slots.actions" class="status__actions">
        <slot name="actions"/>
      </div>

      <slot/>
    </div>
  </section>
</template>

<script>
// Экран-сообщение: 404 и «доступ закрыт». Раньше на этих страницах был
// фон из разбросанных по экрану слов «Интернет», «Умный дом», «P Телефония».
import uiIcon from "@/components/ui/uiIcon";

export default {
  name: "statusScreen",
  components: {uiIcon},
  props: {
    code: {type: String, default: ''},
    icon: {type: String, default: 'globe'},
    title: {type: String, required: true},
    text: {type: String, default: ''},
  },
};
</script>

<style lang="scss" scoped>
@import "src/scss/mixins";

.status {
  display: flex;
  align-items: center;
  min-height: calc(100vh - 160px);
  padding-block: var(--sp-section);
  background:
      radial-gradient(50% 60% at 50% 0%, rgba(26, 163, 224, .12), rgba(26, 163, 224, 0) 70%),
      radial-gradient(40% 50% at 50% 100%, rgba(215, 38, 44, .08), rgba(215, 38, 44, 0) 70%),
      var(--c-surface);

  &__inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: calc(720px + var(--gutter) * 2);
    text-align: center;
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 96px;
    height: 96px;
    margin-bottom: var(--sp-8);
    border-radius: var(--r-xl);
    background: var(--c-brand-soft);
    color: var(--c-brand);

    &--code {
      width: auto;
      height: auto;
      padding: 0;
      background: none;

      span {
        font-size: clamp(96px, 14vw, 168px);
        font-weight: var(--fw-extrabold);
        line-height: 1;
        letter-spacing: -.05em;
        background: linear-gradient(135deg, var(--c-brand) 0%, var(--c-accent-bright) 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
    }
  }

  &__text { max-width: 560px; }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--sp-3);
    margin-top: var(--sp-8);

    @include down($bp-sm) {
      width: 100%;
      ::v-deep .ui-btn { flex: 1 1 100%; }
    }
  }
}
</style>
