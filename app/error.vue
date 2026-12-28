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
    <div class="feature">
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
      <img src="/media/promo3.webp" alt="" />
    </div>
  </div>
</template>
