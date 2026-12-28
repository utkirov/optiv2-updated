<script setup>
useTitle('Контакты', 'Kontaktlar')
const { t } = useSite()
</script>
<template>
  <div class="inside home-wrap contact-page">
    <div class="contact-intro"><span class="section-sign">OPTIKOM / 24 · 7</span><h1>{{ $t('contact.title') }}</h1>
    <div class="contact-actions"><a href="#inquiry">{{t('Написать в поддержку','Yordam xizmatiga yozish')}} ↓</a><a href="#map">{{t('На карте','Xaritada')}} ↓</a></div>
    </div><div class="tiles three contact-cards">
      <a
        v-for="(url, key) in {
          address: '#map',
          support: 'tel:+998787770001',
          email: 'mailto:info@optikom.uz',
        }"
        :key="key"
        class="surface"
        :href="url"
        ><h3>{{ $t('contact.contacts.' + key + 'Title') }}</h3>
        <p>{{ $t('contact.contacts.' + key + 'Body') }}</p></a
      >
    </div>
    <div class="contact-split"><InquiryForm /><iframe
      id="map"
      :title="t('Карта', 'Xarita')"
      loading="lazy"
      src="https://yandex.com/map-widget/v1/-/CCUFuOEB3B"
      allowfullscreen
    ></iframe></div>
  </div>
</template>
