<script setup>
defineProps({ cabinet: Boolean })
const { access, busy, failed } = useAccess()
const { t } = useSite()
</script>
<template>
  <div class="inside home-wrap gate" :class="{ cinemaGate: !cabinet }">
    <div class="feature gate-art">
      <div>
        <h1>{{ cabinet ? t('Личный кабинет', 'Shaxsiy kabinet') : 'Optimedia' }}</h1>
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
              cabinet
                ? 'Личный кабинет доступен в сети Optikom и через официальное приложение.'
                : 'Optimedia доступна только в сети Optikom.',
              cabinet
                ? 'Shaxsiy kabinet Optikom tarmog‘ida va rasmiy ilovada mavjud.'
                : 'Optimedia faqat Optikom tarmog‘ida ishlaydi.',
            )
          }}
        </p>
        <button class="action" :disabled="busy" @click="access(cabinet)">
          {{
            busy ? t('Проверяем сеть…', 'Tarmoq tekshirilmoqda…') : t('Проверить снова', 'Qayta tekshirish')
          }}
        </button>
        <div class="switch" v-if="cabinet">
          <a href="https://apps.apple.com/us/app/my-optikom/id1630306585">App Store ↗</a
          ><a href="https://play.google.com/store/apps/details?id=uz.optikom.app">Google Play ↗</a>
        </div>
        <div class="gate-links">
          <SiteLink to="/contact">{{ t('Поддержка', 'Yordam') }} ↗</SiteLink
          ><SiteLink to="/">{{ t('На главную', 'Bosh sahifa') }}</SiteLink>
        </div>
      </div>
      <img :src="cabinet ? '/media/promo6.webp' : '/media/promo7.webp'" alt="" />
    </div>
  </div>
</template>
