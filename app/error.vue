<script setup>
const props = defineProps({ error: Object })
const uz = /^\/uz(?:\/|$)/.test(props.error?.data?.path || props.error?.url || useRequestURL().pathname)
const t = (ru, other) => (uz ? other : ru)
useHead({
  htmlAttrs: { lang: uz ? 'uz' : 'ru' },
  title: t('Ошибка страницы', 'Sahifa xatosi') + ' · Optikom',
  meta: [{ name: 'robots', content: 'noindex,follow' }],
})
</script>
<template>
  <div class="inside home-wrap">
    <div class="lost-line">
      <div>
        <b>Optikom</b>
        <h1>{{ error.statusCode }}</h1>
        <p>
          {{
            error.statusCode === 404
              ? t('Страница не найдена', 'Sahifa topilmadi')
              : t('Не удалось открыть страницу', 'Sahifa ochilmadi')
          }}
        </p>
        <a :href="uz ? '/uz' : '/'" class="action">{{ t('На главную', 'Bosh sahifa') }}</a>
        <a class="help-line" :href="uz ? '/uz/contact' : '/contact'">{{ t('Поддержка', 'Yordam') }} ↗</a>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 420 280"
        fill="none"
        stroke="currentColor"
        stroke-width="6"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M8 210H56Q98 210 98 168V140H149M412 70H355Q318 70 318 107V140H270" />
        <path
          d="M124 124H159V113H188V167H159V156H124ZM295 124H260V113H231V167H260V156H295Z"
          fill="var(--panel)"
        />
        <path d="M159 124V157M260 124V157M188 130H198M188 150H198" stroke="var(--blue)" />
        <path d="M209 86V59M189 94L175 73M229 94L243 73M209 190V213" stroke="var(--accent)" />
      </svg>
    </div>
  </div>
</template>
