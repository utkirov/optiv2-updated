<script setup>
useTitle('Интернет и телевидение в Ташкенте', 'Toshkentda internet va televideniye')
const { data } = await useCatalog('home')
</script>
<template><HomeLanding v-if="data" :catalog="data" /></template>
