<script setup>
useTitle('Публичная оферта', 'Ommaviy oferta')
const file = '/docs/publichnaya-oferta.pdf'
</script>
<template>
  <div class="inside home-wrap library">
    <div class="paper-head"><span class="paper-symbol" aria-hidden="true">PDF</span><h1>{{ $t('footer.aboutCompany.publicOffer') }}</h1>
    <div class="switch">
      <a :href="file" target="_blank" rel="noopener">{{ $t('offer.openInNewTab') }} ↗</a
      ><a :href="file" download>{{ $t('offer.download') }} ↓</a>
    </div>
    </div><object :aria-label="$t('footer.aboutCompany.publicOffer')" :data="file" type="application/pdf">
      <a :href="file">{{ $t('offer.cantDisplay') }} {{ $t('offer.download') }}</a>
    </object>
  </div>
</template>
