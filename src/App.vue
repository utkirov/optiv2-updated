<template>
  <div id="app">
    <transition name="slide-fade" mode="out-in">
      <router-view></router-view>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'App',
  created() {
    // Партнёрская ссылка: optikom.uz/ref=mf ведёт на редирект в админке
    if (this.$route.fullPath === "/ref=mf") {
      window.location.replace(`${process.env.VUE_APP_API_BASE}/api/v1/redirect`);
    }
  },
}
</script>

<style lang="scss">
@import "scss/globalStyles";
</style>
