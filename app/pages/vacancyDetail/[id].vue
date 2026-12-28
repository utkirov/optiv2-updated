<script setup>
definePageMeta({ validate: (route) => /^\d+$/.test(route.params.id) })
const { t } = useSite()
const { data } = await useCatalog('job' + useRoute().params.id)
if (!data.value?.id) throw createError({ statusCode: 404 })
useTitle('Вакансия', 'Vakansiya', data)
</script>
<template>
  <article class="inside home-wrap reading role-detail">
    <SiteLink to="/vacancy">← {{ $t('vacancy.title') }}</SiteLink>
    <section class="role-head">
      <span class="section-sign">{{ t('Карьера в Optikom', 'Optikomda karyera') }}</span>
      <h1>{{ data.name }}</h1>
      <a href="#inquiry" class="action">{{ $t('utils.respond') }}</a>
    </section>
    <div class="application">
      <div class="prose" v-html="data.text" />
      <InquiryForm :job="Number(data.id)" />
    </div>
  </article>
</template>
