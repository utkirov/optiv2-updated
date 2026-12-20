<template>
  <div class="page">
    <headerMain/>
    <main>
      <page-hero
          :eyebrow="$t('coveragePage.hero.eyebrow')"
          :title="$t('coveragePage.hero.title')"
          :lead="$t('coveragePage.hero.lead')"
          :crumbs="[{ label: $t('headerMin.coverage') }]"
      >
        <template #aside>
          <coverageBody
              ref="checker"
              :districts="districts"
              :streets-by-district="streetsByDistrict"
              :loading="loading"
              :load-error="loadError"
          />
        </template>
      </page-hero>

      <coverageAreas
          :districts="districts"
          :streets-by-district="streetsByDistrict"
          :loading="loading"
          @pick="pick"
      />
      <support/>
    </main>
    <footerMain/>
  </div>
</template>

<script>
import axios from "axios";
import headerMain from "@/components/rp-blocks/headerMain";
import footerMain from "@/components/rp-blocks/footer";
import pageHero from "@/components/ui/pageHero";
import coverageBody from "@/components/coverage-body";
import coverageAreas from "@/components/coverage-areas";
import support from "@/components/support";

// В API сейчас один город — Ташкент (city_id = 1)
const CITY_ID = 1;

export default {
  name: 'coverage',
  components: {
    headerMain, footerMain, pageHero, coverageBody, coverageAreas, support,
  },
  data() {
    return {
      districts: [],
      streetsByDistrict: {},
      loading: true,
      loadError: false,
    };
  },
  async created() {
    const base = `${process.env.VUE_APP_API_BASE}/api/v1/web/addresses`;
    try {
      // API оборачивает список в лишний массив: data: [[...]]
      const res = await axios.get(`${base}/getDistricts?city_id=${CITY_ID}`);
      const districts = (res.data.data && res.data.data[0]) || [];
      const streets = await Promise.all(districts.map(d =>
          axios.get(`${base}/getStreets?district_id=${d.id}`)
              .then(r => (r.data.data && r.data.data[0]) || [])
              .catch(() => [])
      ));
      const map = {};
      districts.forEach((d, i) => {
        map[d.id] = streets[i].slice().sort((a, b) => a.name.localeCompare(b.name, 'ru'));
      });
      this.streetsByDistrict = map;
      this.districts = districts;
    } catch (e) {
      this.loadError = true;
    } finally {
      this.loading = false;
    }
  },
  methods: {
    pick(districtId, streetId) {
      this.$refs.checker.pick(districtId, streetId);
      this.$refs.checker.$el.scrollIntoView({behavior: 'smooth', block: 'center'});
    },
  },
  metaInfo() {
    return {
      title: 'OPTIKOM',
      titleTemplate: `%s | ${this.$t('headerMin.coverage')}`,
    };
  },
}
</script>
