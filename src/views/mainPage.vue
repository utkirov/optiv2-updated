<template>
  <div class="page">
    <headerMain/>
    <main>
      <homeHero/>
      <tariffs/>
      <services/>
      <resources/>
      <support/>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain"
import homeHero from "@/components/home/homeHero";
import tariffs from "@/components/newTarifBlock";
import services from "@/components/services";
import resources from "@/components/resources";
import support from "@/components/support";
import footerMain from "@/components/rp-blocks/footer";

export default {
  name: 'Home',
  components: {
    headerMain, homeHero, tariffs, services, resources, support, footerMain,
  },
  metaInfo: {
    title: 'OPTIKOM',
  },
}
</script>
