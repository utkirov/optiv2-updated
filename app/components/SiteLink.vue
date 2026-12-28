<script setup>
const props=defineProps({to:String})
const { localPath }=useSite()
</script>
<template><NuxtLink :to="localPath(props.to)" :prefetch="false"><slot /></NuxtLink></template>
