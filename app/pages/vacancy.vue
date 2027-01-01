<script setup>
const { t } = useSite()
const { data: team } = useCatalog('team')
const { data, error, status } = await useCatalog('vacancy')
useTitle('Вакансии', 'Vakansiyalar')
</script>
<template>
  <div class="inside home-wrap careers">
    <div id="positions" class="openings">
      <div class="opening-heading">
        <h1>{{ t('Вакансии Optikom', 'Optikom vakansiyalari') }}</h1>
        <sup v-if="data?.list?.length">{{ data.list.length }}</sup>
      </div>
      <SiteLink class="team-link" to="/about#team">
        <span aria-hidden="true"
          ><StaffPortrait
            v-for="person in team?.slice(-3)"
            :key="person.name"
            :src="person.image"
            :size="92"
            loading="lazy" /></span
        >{{ t('Команда Optikom', 'Optikom jamoasi') }} →</SiteLink
      >
    </div>
    <p v-if="!data && status === 'pending'" class="loading-list" role="status">
      {{ t('Загружаем вакансии…', 'Vakansiyalar yuklanmoqda…') }}
    </p>
    <p v-else-if="error" role="alert">
      {{
        t(
          'Не удалось загрузить вакансии. Повторите попытку позже.',
          'Vakansiyalar yuklanmadi. Keyinroq qayta urinib ko‘ring.',
        )
      }}
    </p>
    <p v-else-if="!data?.list?.length">
      {{ t('Сейчас открытых вакансий нет.', 'Hozircha bo‘sh ish o‘rinlari yo‘q.') }}
    </p>
    <SiteLink class="position" v-for="v in data?.list" :key="v.id" :to="'/vacancyDetail/' + v.id">
      <h2>{{ v.name }}</h2>
      <span>{{ v.note }}</span>
      <svg
        aria-hidden="true"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <path d="M3 16H28M17 5L28 16L17 27" />
      </svg>
    </SiteLink>
  </div>
</template>
