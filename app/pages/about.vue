<script setup>
useTitle('О компании', 'Kompaniya haqida')
const { t } = useSite()
const { data } = await useCatalog('team')
</script>
<template>
  <div class="inside home-wrap company">
    <BannerStrip page="about" />
    <div class="feature editorial company-art">
      <LightForm mode="orb" />
      <div class="studio-copy">
        <span class="section-sign">OPTIKOM / {{ t('Ташкент', 'Toshkent') }}</span>
        <h1>{{ t('О компании', 'Kompaniya haqida') }}</h1>
        <p>{{ $t('aboutUs.aboutOptikom') }}</p>
      </div>
    </div>
    <div class="company-figures">
      <SiteLink to="/coverage"
        ><b>{{ t('Ташкент', 'Toshkent') }}</b
        >{{ t('Карта подключения', 'Ulanish xaritasi') }} ↗</SiteLink
      >
      <SiteLink to="/internet"><b>GPON / FTTx</b>{{ t('Оптоволоконная сеть', 'Optik tarmoq') }} ↗</SiteLink>
      <SiteLink to="/contact"><b>24/7</b>{{ t('Техническая поддержка', 'Texnik yordam') }} ↗</SiteLink>
    </div>
    <ul class="steps">
      <li v-for="n in ['first', 'second', 'third']" :key="n">{{ $t('aboutUs.features.' + n) }}</li>
    </ul>
    <section>
      <div class="smart-heading">
        <h2>{{ $t('aboutUs.team') }}</h2>
        <SiteLink class="return-link" to="/vacancy"
          >{{ t('Работа в Optikom', 'Optikomda ishlash') }} ↗</SiteLink
        >
      </div>
      <div class="tiles three">
        <article class="surface member" v-for="p in data" :key="p.name">
          <img :src="p.image" :alt="p.name" decoding="async" loading="lazy" />
          <h3>{{ p.name.toLowerCase() }}</h3>
          <p>{{ p.department }}</p>
        </article>
      </div>
    </section>
  </div>
</template>
