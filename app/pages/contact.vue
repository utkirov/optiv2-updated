<script setup>
useTitle('Контакты', 'Kontaktlar')
const { t } = useSite()
</script>
<template>
  <div class="inside home-wrap contact-page">
    <h1>{{ $t('contact.title') }}</h1>
    <div class="directory">
      <div>
        <a href="tel:+998787770001"
          ><span>{{ $t('contact.contacts.supportTitle') }} · 24/7</span>+998 78 777 00 01</a
        >
        <a href="mailto:info@optikom.uz"
          ><span>{{ $t('contact.contacts.emailTitle') }}</span
          >info@optikom.uz</a
        >
        <a href="#map"
          ><span>{{ $t('contact.contacts.addressTitle') }}</span
          >{{ $t('contact.contacts.addressBody') }}</a
        >
        <p>
          {{
            t(
              'Перед визитом уточните часы приёма по телефону.',
              'Tashrifdan oldin qabul vaqtini telefon orqali aniqlang.',
            )
          }}
        </p>
        <a class="return-link" href="#inquiry"
          >{{ t('Написать в поддержку', 'Yordam xizmatiga yozish') }} ↓</a
        >
      </div>
      <div class="office-map" id="map">
        <a
          href="https://yandex.com/maps/?text=Optikom&amp;ll=69.210257%2C41.219550&amp;z=16"
          target="_blank"
          rel="noopener"
          >{{ t('Открыть в Яндекс Картах', 'Yandex Xaritalarda ochish') }} ↗</a
        >
        <iframe
          :title="t('Карта', 'Xarita')"
          loading="lazy"
          src="https://yandex.com/map-widget/v1/-/CCUFuOEB3B"
          allowfullscreen
        ></iframe>
      </div>
    </div>
    <InquiryForm />
  </div>
</template>
