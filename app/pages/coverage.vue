<script setup>
useTitle('Зона покрытия', 'Qamrov hududi')
const { data } = await useCatalog('home')
</script>
<template><HomeLanding v-if="data" :catalog="data" coverage-only /></template>
