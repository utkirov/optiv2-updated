<template>
  <div class="page">
    <headerMain/>
    <main>
      <newsDet/>
      <support/>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain"
import footerMain from "@/components/rp-blocks/footer";
import newsDet from "@/components/news-det";
import support from "@/components/support";

export default {
  name: 'newsDetail',
  components: {headerMain, footerMain, newsDet, support},
}
</script>
