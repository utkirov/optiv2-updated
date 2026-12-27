<script setup>
defineProps({ error: Object })
const { t } = useSite()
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
        <a href="/" class="action">{{ t('На главную', 'Bosh sahifa') }}</a>
      </div>
      <img src="/media/promo3.webp" alt="" />
    </div>
  </div>
</template>
