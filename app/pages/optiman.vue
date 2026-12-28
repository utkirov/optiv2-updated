<script setup>
const { localPath } = useSite()
await navigateTo(localPath('/optimedia'), { redirectCode: 301, replace: true })
</script>
<template><div /></template>
