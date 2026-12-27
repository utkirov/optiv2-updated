<script setup>
useTitle('IP-телевидение', 'IP televideniye')
const { t } = useSite()
const { data } = await useCatalog('tv')
const { rows, more, busy, load, error } = useMore(data, ref('tv'))
</script>
<template>
  <div class="inside home-wrap">
    <BannerStrip page="tv" />
    <h1>{{ $t('tv.title') }}</h1>
    <div class="channels">
      <article class="surface" v-for="channel in rows" :key="channel.id">
        <a href="https://optimedia.uz/" style="display:block">
          <img :src="channel.image" alt="" loading="lazy" /><b>{{ channel.name }}</b>
        </a>
      </article>
    </div>
    <p role="alert" v-if="error">{{ error }}</p>
    <div class="switch">
      <button v-if="more" :disabled="busy" @click="load">
        {{ busy ? '…' : t('Показать ещё', 'Yana ko‘rsatish') }}</button
      ><a href="https://optimedia.uz/">{{ t('Открыть Optimedia', 'Optimedia’ni ochish') }} ↗</a>
    </div>
  </div>
</template>
