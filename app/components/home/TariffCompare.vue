<script setup>
defineProps({ plans: { type: Array, required: true }, selected: Number })
const emit = defineEmits(['select'])
const { t } = useSite()
</script>
<template>
  <div class="comparison">
    <p>{{ t('Скорость днём и вечером, Мбит/с', 'Kunduzgi va kechki tezlik, Mbit/s') }}</p>
    <div class="coltitles">
      <span>{{ t('Тариф', 'Tarif') }}</span><span>00–18</span><span>18–24</span
      ><span>{{ t('сум/мес.', 'so‘m/oy') }}</span>
    </div>
    <button
      v-for="(item, i) in plans"
      :key="i"
      :aria-pressed="String(i === selected)"
      @click="emit('select', i)"
    >
      <span>{{ item.fullName }}</span><span>{{ item.speed || item.night_speed }}</span
      ><span>{{ item.speed || item.daytime_speed }}</span
      ><b>{{ formatMoney(item.price).replace(/\s/g, ' ') }}</b>
    </button>
    <p>
      {{ t('Выберите строку, чтобы открыть тариф.', 'Tarifni ko‘rish uchun qatorni tanlang.') }}
    </p>
  </div>
</template>
