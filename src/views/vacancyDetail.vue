<template>
  <div class="page">
    <headerMain/>
    <main>
      <vacancyDetailBody
          :title="vacancy.name || ''"
          :vacancy_text="vacancy.text || ''"
          :vacancy_id="vacancy.id || null"
          :loading="loading"
          :not-found="notFound"
      />
    </main>
    <footerMain/>
  </div>
</template>

<script>
import axios from "axios";
import headerMain from "@/components/rp-blocks/headerMain";
import footerMain from "@/components/rp-blocks/footer";
import vacancyDetailBody from "@/components/vacancyDetail-body";

export default {
  name: 'vacancyDetail',
  components: {headerMain, footerMain, vacancyDetailBody},
  data() {
    return {vacancy: {}, loading: true, notFound: false};
  },
  async created() {
    // Раньше язык был зашит как 'ru'
    const lang = localStorage.getItem('lang') || 'ru';
    try {
      const res = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getVacancyDetail`, {
        headers: {lang, 'vacancy-id': this.$route.params.id},
      });
      const v = res.data.data;
      if (!v || !v.name) throw new Error('empty');
      this.vacancy = v;
    } catch (e) {
      this.notFound = true;
    } finally {
      this.loading = false;
    }
  },
  metaInfo() {
    return {
      title: this.vacancy.name || 'OPTIKOM',
      titleTemplate: `%s | ${this.$t('headerMin.vacancy')}`,
    };
  },
}
</script>
