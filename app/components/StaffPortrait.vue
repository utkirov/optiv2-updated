<script setup>
const props = defineProps({ src: String, size: Number })
const failed = ref(false)
watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <NuxtImg
    v-if="src && !failed"
    :src="src"
    :width="size"
    format="webp"
    :quality="80"
    densities="1x"
    decoding="async"
    alt=""
    @error="failed = true"
  />
  <img v-else-if="src" :src="src" :width="size" alt="" decoding="async" />
</template>
