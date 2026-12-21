<template>
  <transition name="modal">
    <div v-if="value" class="modal" @mousedown.self="close">
      <div
          ref="dialog"
          class="modal__dialog"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          tabindex="-1"
          :style="{ maxWidth: width }"
      >
        <button type="button" class="modal__close" :aria-label="$t('utils.close')" @click="close">
          <ui-icon name="close" size="20"/>
        </button>
        <h2 :id="titleId" class="modal__title">{{ title }}</h2>
        <slot/>
      </div>
    </div>
  </transition>
</template>

<script>
// Модальное окно дизайн-системы. Заменяет vs-dialog из Vuesax:
// закрывается по Esc и клику по фону, держит фокус внутри и возвращает
// его на кнопку, которая окно открыла.
import uiIcon from "@/components/ui/uiIcon";

let uid = 0;

export default {
  name: "uiModal",
  components: {uiIcon},
  props: {
    value: {type: Boolean, default: false},
    title: {type: String, default: ''},
    width: {type: String, default: '480px'},
  },
  data() {
    return {titleId: `modal-title-${++uid}`, returnFocus: null};
  },
  watch: {
    value(open) {
      if (open) {
        this.returnFocus = document.activeElement;
        document.body.classList.add('is-locked');
        document.addEventListener('keydown', this.onKeydown);
        this.$nextTick(() => {
          const first = this.$refs.dialog && this.$refs.dialog.querySelector('input, textarea, select');
          (first || this.$refs.dialog).focus();
        });
      } else {
        this.cleanup();
        if (this.returnFocus && this.returnFocus.focus) this.returnFocus.focus();
      }
    },
  },
  beforeDestroy() {
    this.cleanup();
  },
  methods: {
    close() {
      this.$emit('input', false);
    },
    cleanup() {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', this.onKeydown);
    },
    onKeydown(e) {
      if (e.key === 'Escape') {
        this.close();
        return;
      }
      if (e.key !== 'Tab' || !this.$refs.dialog) return;
      const items = this.$refs.dialog.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled])'
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--sp-4);
  background: rgba(11, 18, 32, .55);
  backdrop-filter: blur(2px);

  &__dialog {
    position: relative;
    width: 100%;
    max-height: calc(100vh - 32px);
    overflow-y: auto;
    padding: var(--sp-8);
    border-radius: var(--r-lg);
    background: var(--c-surface);
    box-shadow: var(--shadow-lg);
    outline: none;

    @media (max-width: 599px) { padding: var(--sp-6); }
  }

  &__close {
    position: absolute;
    top: 12px;
    right: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--c-muted);

    &:hover { background: var(--c-bg); color: var(--c-ink); }
    &:focus-visible { outline: none; box-shadow: var(--ring); }
  }

  &__title {
    margin: 0 40px var(--sp-6) 0;
    font-size: var(--fs-h3);
    font-weight: var(--fw-extrabold);
    line-height: var(--lh-snug);
    color: var(--c-ink);
  }
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity var(--dur) var(--ease);

  .modal__dialog { transition: transform var(--dur) var(--ease); }
}

.modal-enter,
.modal-leave-to {
  opacity: 0;

  .modal__dialog { transform: translateY(12px) scale(.98); }
}
</style>
