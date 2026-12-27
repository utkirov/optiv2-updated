<script setup>
useTitle('Интернет в ритме дома', 'Internet uy ritmida')
const { data } = await useCatalog('home')
</script>
<template><HomeLanding v-if="data" :catalog="data" /></template>
