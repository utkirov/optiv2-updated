<script setup>
useTitle('О компании', 'Kompaniya haqida')
const { t } = useSite()
const { data, status, error } = await useCatalog('team')
</script>
<template>
  <div class="inside home-wrap company">
    <BannerStrip page="about" />
    <div class="about-lead">
      <h1>{{ t('О компании', 'Kompaniya haqida') }}</h1>
      <p>
        {{
          t(
            'Мы подключаем дома и офисы в Ташкенте к оптоволоконной сети. Инженеры проектируют линии, а служба поддержки помогает абонентам круглосуточно.',
            'Toshkentdagi uy va ofislarni optik tarmoqqa ulaymiz. Muhandislar liniyalarni loyihalaydi, yordam xizmati esa abonentlarga kecha-kunduz yordam beradi.',
          )
        }}
      </p>
    </div>
    <section class="people" id="team">
      <div class="smart-heading">
        <h2>{{ $t('aboutUs.team') }}</h2>
        <SiteLink class="return-link" to="/vacancy"
          >{{ t('Работа в Optikom', 'Optikomda ishlash') }} ↗</SiteLink
        >
      </div>
      <p v-if="!data && status === 'pending'" class="loading-list" role="status">
        {{ t('Загружаем список сотрудников…', 'Xodimlar ro‘yxati yuklanmoqda…') }}
      </p>
      <p v-else-if="!data && error" role="alert">
        {{ t('Не удалось загрузить список сотрудников.', 'Xodimlar ro‘yxati yuklanmadi.') }}
      </p>
      <div v-else class="portraits">
        <figure v-for="(p, i) in data" :key="p.name">
          <StaffPortrait :src="p.image" :size="320" :loading="i < 3 ? 'eager' : 'lazy'" />
          <figcaption>
            <strong>{{ p.name.toLowerCase() }}</strong>{{ p.department }}
          </figcaption>
        </figure>
      </div>
    </section>
    <div class="company-figures">
      <SiteLink to="/coverage"
        ><b>{{ t('Ташкент', 'Toshkent') }}</b
        >{{ t('Карта подключения', 'Ulanish xaritasi') }} ↗</SiteLink
      >
      <SiteLink to="/internet"><b>GPON / FTTx</b>{{ t('Оптоволоконная сеть', 'Optik tarmoq') }} ↗</SiteLink>
      <SiteLink to="/contact"><b>24/7</b>{{ t('Техническая поддержка', 'Texnik yordam') }} ↗</SiteLink>
    </div>
  </div>
</template>
