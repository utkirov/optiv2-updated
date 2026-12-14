<template>
  <section>
    <vs-dialog v-model="active1" not-close overflow-hidden>
      <template #header>
        <h3>
          Подключиться
        </h3>
      </template>
      <div class="con-content">
        <div class="form">
          <input v-model="name" placeholder="Введите ваше имя" required type="text">
          <input v-model="phone" v-maska="'+998(##)-###-##-##'" placeholder="Введите номер телефона" required
                 type="text">

          <p v-if="error" class="form__error">{{ error }}</p>

          <button class="btn" data-cursor-hover :disabled="sending" @click="postTicket()">
            {{ sending ? $t('utils.sending') : 'Оставить заявку' }}
          </button>
        </div>
      </div>
    </vs-dialog>
    <vs-dialog v-model="active2" not-center width="550px">
      <template #header>
        <h4 style="margin-top: 20px">
          {{ mes }}
        </h4>
      </template>


      <div class="con-content">
        <p>
          Пожалуйста запомните номер вашей заявки
        </p>
      </div>

      <template #footer>
        <div class="con-footer" style="display: flex;justify-content: center">
          <vs-button class="btn body-c" transparent @click="active2=false, active=false">
            Закрыть
          </vs-button>
        </div>
      </template>
    </vs-dialog>
    <div class="tariff-slider">
      <button :id="`swiper-prev-${_uid}`" class="tariff-slider__nav tariff-slider__nav--prev" aria-label="Назад">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <div ref="testSwiper" class="swiper">
        <div class="swiper-wrapper">
          <div v-for="(tariffItem, index) of tariffData.tariffs" :key="index" class="swiper-slide">
            <new-tarif-item :tariff-item="tariffItem" :tariffName="tariffData.name" :tariffIndex="index" @sendTicket="sendTicket" />
          </div>
        </div>
      </div>
      <button :id="`swiper-next-${_uid}`" class="tariff-slider__nav tariff-slider__nav--next" aria-label="Вперёд">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>
    </div>
  </section>
</template>

<script>
import Swiper from "swiper";
import { Navigation } from "swiper";
import NewTarifItem from "@/components/newTarifItem";
import {maska} from 'maska'
import axios from "axios";

export default {
  data: function () {
    return {
      name: '',
      phone:'',
      mes: '',
      active1: false,
      active2: false,
      selectedTariff: [],
      error: '',
      sending: false
    }
  },
  components: {NewTarifItem},
  props: {
    tariffData: {
      type: Object,
    },
    componentKey: {
      type: String
    }
  },
  directives: {maska},
  mounted() {
    this.$nextTick(() => {
    new Swiper(this.$refs.testSwiper, {
      modules: [Navigation],
      spaceBetween: 30,
      navigation: {
        nextEl: `#swiper-next-${this._uid}`,
        prevEl: `#swiper-prev-${this._uid}`,
      },
      breakpoints: {
        0:    { slidesPerView: 1.05, spaceBetween: 15 },
        400:  { slidesPerView: 1.2,  spaceBetween: 15 },
        800:  { slidesPerView: 2.2  },
        1400: { slidesPerView: 4    }
      }
    })
    }) // $nextTick
  },
  methods: {
    sendTicket(tariff) {
      this.selectedTariff = tariff
      this.active1 = true
    },
    postTicket() {
      this.error = ''
      this.sending = true
      // Персональные данные идут телом запроса, не в query — иначе оседают в логах и истории браузера
      axios.post(`${process.env.VUE_APP_API_BASE}/api/v1/web/send-ticket`, {
        name: this.name,
        phone: this.phone,
        tariff_name: this.selectedTariff.name,
        daytime_speed: this.selectedTariff.currentSpeed,
        period: this.selectedTariff.period,
        price: this.selectedTariff.currentPrice,
      })
          .then(response => {
            this.mes = response.data.message
            this.active2 = true
            this.active1 = false
          })
          .catch(() => {
            this.error = this.$t('utils.sendError')
          })
          .finally(() => {
            this.sending = false
          });
    },
  }
}
</script>

<style lang="scss">
/* Equal-height tariff cards — unscoped so it reaches Swiper internals */
.swiper-wrapper { align-items: stretch !important; }
.swiper-slide  { height: auto !important; }
</style>

<style  scoped lang="scss">
@import "src/scss/vars";


.tariff-slider {
  position: relative;

  &__nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #fff;
    border: none;
    box-shadow: 0 4px 16px rgba(92, 103, 255, 0.18);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    color: #5c67ff;

    svg { width: 20px; height: 20px; }

    &:hover {
      background: #5c67ff;
      color: #fff;
      box-shadow: 0 6px 20px rgba(92, 103, 255, 0.35);
    }

    &--prev { left: -22px; }
    &--next { right: -22px; }

    &.swiper-button-disabled {
      opacity: 0.35;
      pointer-events: none;
    }

    @media (max-width: 600px) {
      display: none;
    }
  }
}

.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 8px 0;

  input {
    width: 100%;
    padding: 14px 20px;
    background: #f4f5fc;
    border: 1.5px solid transparent;
    border-radius: 14px;
    font-size: 0.95rem;
    color: #1a1a2e;
    outline: none;
    transition: all 0.2s ease;

    &::placeholder { color: #9fa3b8; }
    &:focus {
      background: #fff;
      border-color: #5c67ff;
      box-shadow: 0 0 0 4px rgba(92, 103, 255, 0.10);
    }
  }

  &__error {
    color: #e53935;
    font-size: 0.85rem;
    margin: 0;
    padding-left: 4px;
  }

  button {
    margin-top: 4px;
    padding: 14px 24px;
    width: 100%;
    justify-content: center;
    border-radius: 14px;
    font-size: 1rem;
    font-weight: 600;
  }
}
</style>