<script setup>
// Скрытое поле-ловушка для ботов и согласие на обработку данных.
// Согласие появляется, когда задан адрес политики NUXT_PUBLIC_PRIVACY_URL.
const trap = defineModel({ type: String, default: '' })
const { t, live } = useSite()
const policy = useRuntimeConfig().public.privacyUrl
</script>
<template>
  <span class="form-trap" aria-hidden="true">
    <input v-model="trap" name="contact_topic" type="text" tabindex="-1" autocomplete="off" />
  </span>
  <label v-if="live && policy" class="consent wide">
    <input type="checkbox" required />
    <span
      >{{ t('Согласен на обработку персональных данных.', 'Shaxsiy ma’lumotlarni qayta ishlashga roziman.') }}
      <a :href="policy" target="_blank" rel="noopener">{{
        t('Политика обработки персональных данных', 'Shaxsiy ma’lumotlarni qayta ishlash siyosati')
      }}</a></span
    >
  </label>
</template>
