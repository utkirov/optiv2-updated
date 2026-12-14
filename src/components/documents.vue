<template>
  <section>
    <headerMain/>
    <section class="offer">
      <div class="container">
        <div class="offer__head">
          <h1>{{ $t('footer.aboutCompany.publicOffer') }}</h1>
          <div class="offer__actions">
            <a :href="pdfUrl" target="_blank" rel="noopener" class="btn white" data-cursor-hover>
              {{ $t('offer.openInNewTab') }}
            </a>
            <!-- download заставляет браузер сохранить файл, а не открыть во вкладке -->
            <a :href="pdfUrl" :download="fileName" class="btn blue" data-cursor-hover>
              {{ $t('offer.download') }}
            </a>
          </div>
        </div>

        <!-- Встроенный просмотрщик. Мобильные браузеры (особенно iOS Safari) PDF
             внутри <object> не показывают — для них ниже всегда есть ссылка. -->
        <object :data="pdfUrl" type="application/pdf" class="offer__viewer">
          <div class="offer__fallback">
            <p>{{ $t('offer.cantDisplay') }}</p>
            <a :href="pdfUrl" target="_blank" rel="noopener" class="btn blue" data-cursor-hover>
              {{ $t('offer.download') }}
            </a>
          </div>
        </object>
      </div>
    </section>
    <footerMain/>
  </section>
</template>

<script>
import headerMain from "@/components/rp-blocks/headerMain";
import footerMain from "@/components/rp-blocks/footer";

export default {
  name: "documents",
  components: {
    headerMain, footerMain
  },
  data() {
    return {
      pdfUrl: `${process.env.BASE_URL}docs/publichnaya-oferta.pdf`,
      // Имя, под которым файл ляжет в «Загрузки» — понятнее, чем транслит из URL
      fileName: 'Публичная оферта OPTIKOM.pdf'
    }
  },
  metaInfo: {
    title: 'OPTIKOM',
    titleTemplate: '%s | Публичная оферта'
  }
}
</script>

<style lang="scss" scoped>
@import "src/scss/vars";

.offer {
  padding: 40px 0 80px;

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    flex-wrap: wrap;
    margin-bottom: 30px;

    h1 {
      font-size: 2rem;
      font-weight: 700;
      color: $colorBlack;
      margin: 0;
    }
  }

  &__actions {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;

    .btn {
      white-space: nowrap;
    }
  }

  &__viewer {
    width: 100%;
    height: 85vh;
    min-height: 500px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 20px;
    background: #fff;
  }

  &__fallback {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    height: 100%;
    padding: 40px;
    text-align: center;

    p { margin: 0; color: $colorBlack; }
  }

  @media screen and (max-width: 600px) {
    &__head h1 { font-size: 1.5rem; }
    &__viewer { height: 70vh; }

    /* На узком экране кнопки в столбик и на всю ширину — так в них проще попасть */
    &__actions {
      width: 100%;

      .btn {
        flex: 1 1 100%;
        justify-content: center;
        text-align: center;
      }
    }
  }
}
</style>
