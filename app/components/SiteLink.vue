<script setup>
const props = defineProps({ to: String })
const { localPath, locale } = useSite()
function warm() {
  warmCatalog(props.to, locale.value)
}
</script>
<template>
  <NuxtLink
    :to="localPath(props.to)"
    prefetch-on="interaction"
    @pointerenter="warm"
    @pointerdown.passive="warm"
    @focus="warm"
    ><slot
  /></NuxtLink>
</template>
