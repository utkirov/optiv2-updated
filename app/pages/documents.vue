<script setup>
useTitle('Публичная оферта', 'Ommaviy oferta')
const { t } = useSite()
const chapters = computed(() => [
  [6, t('Предмет договора', 'Shartnoma predmeti')],
  [7, t('Условия оказания услуг', 'Xizmat ko‘rsatish shartlari')],
  [8, t('Стоимость и оплата', 'Narx va to‘lov')],
  [13, t('Права и обязанности провайдера', 'Provayder huquqlari va majburiyatlari')],
  [15, t('Права и обязанности абонента', 'Abonent huquqlari va majburiyatlari')],
  [19, t('Урегулирование споров', 'Nizolarni hal qilish')],
  [20, t('Срок действия договора', 'Shartnoma muddati')],
])
const file = '/docs/publichnaya-oferta.pdf'
</script>
<template>
  <div class="inside home-wrap library">
    <div class="paper-head">
      <span class="paper-symbol" aria-hidden="true">PDF</span>
      <h1>{{ $t('footer.aboutCompany.publicOffer') }}</h1>
      <p>
        {{
          t(
            'Доступ в интернет и передача данных · ООО «BROSS-TELEKOM»',
            'Internet va ma’lumotlarni uzatish · «BROSS-TELEKOM» MChJ',
          )
        }}
      </p>
      <p>PDF · {{ t('24 страницы на русском языке', '24 sahifa, rus tilida') }}</p>
      <div class="switch">
        <a :href="file" target="_blank" rel="noopener">{{ $t('offer.openInNewTab') }} ↗</a
        ><a :href="file" download>{{ $t('offer.download') }} ↓</a>
      </div>
    </div>
    <div class="book">
      <div>
        <h2>{{ t('Оглавление', 'Mundarija') }}</h2>
        <a
          v-for="[n, label] of chapters"
          :key="n"
          :href="file + '#page=' + n"
          target="_blank"
          rel="noopener"
          >{{ label }} <b>{{ n }} ↗</b></a
        >
      </div>
      <details class="pdf-view">
        <summary>{{ t('Читать документ на сайте', 'Hujjatni saytda o‘qish') }}</summary>
        <object :aria-label="$t('footer.aboutCompany.publicOffer')" :data="file" type="application/pdf">
          <a :href="file">{{ $t('offer.cantDisplay') }} {{ $t('offer.download') }}</a>
        </object>
      </details>
    </div>
  </div>
</template>
