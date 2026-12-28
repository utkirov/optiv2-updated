<script setup>
const {t}=useSite()
const { data,error } = await useCatalog('vacancy')
useTitle('Вакансии', 'Vakansiyalar')
</script>
<template>
  <div class="inside home-wrap careers">
    <section class="career-art editorial"><LightForm mode="wave"/><div class="studio-copy"><span class="section-sign">OPTIKOM / {{t('Карьера','Karyera')}}</span><h1>{{ $t('vacancy.title') }}</h1><a class="white-link" href="#positions">{{t('К списку вакансий','Vakansiyalar ro‘yxati')}} ↓</a></div></section>
    <div id="positions" class="list-heading"><h2>{{t('Открытые позиции','Bo‘sh ish o‘rinlari')}}</h2><b>{{data?.list?.length}}</b></div>
    <p v-if="error" role="alert">{{t('Не удалось загрузить вакансии. Повторите попытку позже.','Vakansiyalar yuklanmadi. Keyinroq qayta urinib ko‘ring.')}}</p>
    <p v-else-if="!data?.list?.length">{{t('Сейчас открытых вакансий нет.','Hozircha bo‘sh ish o‘rinlari yo‘q.')}}</p>
    <SiteLink class="job surface" v-for="(v,i) in data?.list" :key="v.id" :to="'/vacancyDetail/' + v.id"
      ><small>{{String(i+1).padStart(2,'0')}}</small><h3>{{ v.name }}</h3>
      <span>{{ $t('utils.more') }} ↗</span></SiteLink
    >
  </div>
</template>
