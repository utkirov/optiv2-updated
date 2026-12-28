<script setup>
useTitle('О компании', 'Kompaniya haqida')
const { t } = useSite()
const { data } = await useCatalog('team')
</script>
<template>
  <div class="inside home-wrap company">
    <BannerStrip page="about" />
    <div class="feature editorial company-art"><LightForm mode="orb"/>
      <div class="studio-copy"><span class="section-sign">OPTIKOM / {{t('Ташкент','Toshkent')}}</span>
        <h1>{{ t('О компании', 'Kompaniya haqida') }}</h1>
        <p>{{ $t('aboutUs.aboutOptikom') }}</p>
      </div>

    </div>
    <ul class="steps">
      <li v-for="n in ['first', 'second', 'third']" :key="n">{{ $t('aboutUs.features.' + n) }}</li>
    </ul>
    <section>
      <h2>{{ $t('aboutUs.team') }}</h2>
      <div class="tiles three">
        <article class="surface member" v-for="p in data" :key="p.name">
          <img :src="p.image" :alt="p.name" loading="lazy" />
          <h3>{{ p.name.toLowerCase() }}</h3>
          <p>{{ p.department }}</p>
        </article>
      </div>
    </section>
  </div>
</template>
