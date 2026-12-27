<script setup>
useTitle('Для офиса', 'Ofis uchun')
const { t } = useSite()
</script>
<template>
  <div class="inside home-wrap">
    <BannerStrip page="corporates" />
    <div class="feature">
      <div>
        <h1>{{ t('Optikom для бизнеса', 'Biznes uchun Optikom') }}</h1>
        <p>
          {{
            t(
              'Интернет, IP-телефония и видеонаблюдение для офиса.',
              'Ofis uchun internet, IP telefoniya va videokuzatuv.',
            )
          }}
        </p>
        <a href="https://business.optikom.uz/" class="action"
          >{{ t('Тарифы для бизнеса', 'Biznes tariflari') }} ↗</a
        >
      </div>
      <img src="/media/support.webp" alt="" />
    </div>
    <ServiceLinks /><InquiryForm />
  </div>
</template>
