<template>
  <main>
    <headerMain/>
    <contactBody/>

    <footerMain/>


  </main>


</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain";
import footerMain from "@/components/rp-blocks/footer";
import contactBody from "@/components/contact-body";


export default {
  name: 'contact',
  components: {
    footerMain, headerMain, contactBody

  },
  metaInfo: {
    // if no subcomponents specify a metaInfo.title, this title will be used
    title: 'OPTIKOM',
    // all titles will be injected into this template
    titleTemplate: '%s | Контакты'
  }
}
</script>

<style lang="scss">
@import "src/scss/vars";


</style>
