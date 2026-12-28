<script setup>
defineProps({ mode: { type: String, default: 'loop' } })
</script>
<template>
  <div class="lightform" :class="mode" aria-hidden="true">
    <img :src="'/media/form-' + mode + '.svg'" width="600" height="440" alt="" decoding="async" />
  </div>
</template>
