<script setup>
useTitle('Личный кабинет', 'Shaxsiy kabinet')
const { access, busy, failed } = useAccess()
const { t } = useSite()
</script>
<template>
  <div class="inside home-wrap gate">
    <div class="feature gate-art">
      <div>
        <h1>{{ t('Личный кабинет', 'Shaxsiy kabinet') }}</h1>
        <p v-if="failed" role="alert">
          {{
            t(
              'Не удалось проверить сеть. Проверьте соединение и повторите попытку.',
              'Tarmoqni tekshirib bo‘lmadi. Ulanishni tekshirib, qayta urinib ko‘ring.',
            )
          }}
        </p>
        <p v-else>
          {{
            t(
              'Личный кабинет доступен в сети Optikom и через официальное приложение.',
              'Shaxsiy kabinet Optikom tarmog‘ida va rasmiy ilovada mavjud.',
            )
          }}
        </p>
        <button class="action" :disabled="busy" @click="access(true)">
          {{
            busy ? t('Проверяем сеть…', 'Tarmoq tekshirilmoqda…') : t('Проверить снова', 'Qayta tekshirish')
          }}
        </button>
        <div class="switch">
          <a href="https://apps.apple.com/us/app/my-optikom/id1630306585">App Store ↗</a
          ><a href="https://play.google.com/store/apps/details?id=uz.optikom.app">Google Play ↗</a>
        </div>
        <div class="gate-links">
          <SiteLink to="/contact">{{ t('Поддержка', 'Yordam') }} ↗</SiteLink
          ><SiteLink to="/">{{ t('На главную', 'Bosh sahifa') }}</SiteLink>
        </div>
      </div>
      <img src="/media/promo6.webp" alt="" />
    </div>
  </div>
</template>
