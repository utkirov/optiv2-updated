<script setup>
useTitle('Контакты', 'Kontaktlar')
const { t } = useSite()
</script>
<template>
  <div class="inside home-wrap">
    <h1>{{ $t('contact.title') }}</h1>
    <div class="tiles three">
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
    <InquiryForm /><iframe
      id="map"
      :title="t('Карта', 'Xarita')"
      loading="lazy"
      src="https://yandex.com/map-widget/v1/-/CCUFuOEB3B"
      allowfullscreen
    ></iframe>
  </div>
</template>
