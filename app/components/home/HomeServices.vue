<script setup>
const emit = defineEmits(['details'])
const { t } = useSite()
const services = useHomeServices()
</script>
<template>
  <section id="services" class="wrap block">
    <h2>{{ t('Услуги Optikom', 'Optikom xizmatlari') }}</h2>
    <div class="services">
      <div class="service-route" v-for="(item, i) in services" :key="item.icon">
        <ServiceIcon :name="item.icon" />
        <SiteLink :to="item.link"
          ><strong>{{ item.name }}</strong></SiteLink
        >
        <button
          type="button"
          aria-haspopup="dialog"
          :aria-label="t('Об услуге', 'Xizmat haqida') + ' · ' + item.name"
          @click="emit('details', i)"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 10v7M12 6.5v2" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>
