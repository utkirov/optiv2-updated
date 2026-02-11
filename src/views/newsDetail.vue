<template>
  <main>
    <headerMain/>
    <bigSlider/>
    <newsDet/>


    <footerMain/>


  </main>


</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain"
import bigSlider from "@/components/bigSlider";
import footerMain from "@/components/rp-blocks/footer";
import newsDet from "@/components/news-det";


export default {
  name: 'news',
  components: {
    headerMain, bigSlider, footerMain, newsDet

  }
}
</script>

<style lang="scss">
@import "src/scss/vars";


</style>
