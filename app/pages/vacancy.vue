<script setup>
const { data } = await useCatalog('vacancy')
useTitle('Вакансии', 'Vakansiyalar')
</script>
<template>
  <div class="inside home-wrap">
    <h1>{{ $t('vacancy.title') }}</h1>
    <NuxtLink class="job surface" v-for="v in data?.list" :key="v.id" :to="'/vacancyDetail/' + v.id"
      ><h3>{{ v.name }}</h3>
      <span>{{ $t('utils.more') }} →</span></NuxtLink
    >
  </div>
</template>
