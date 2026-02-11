<!--<template>-->
<!--  <section class="tarif">-->
<!--    <vs-dialog v-model="active" not-close overflow-hidden>-->
<!--      <template #header>-->
<!--        <h3>{{ $t('utils.connect') }}</h3>-->
<!--      </template>-->
<!--      <div class="con-content">-->
<!--        <div class="form">-->
<!--          <form @submit="form" action="#!">-->
<!--            <input-->
<!--              v-model="name"-->
<!--              mask="\+\1 (111) 111-1111"-->
<!--              :placeholder="$t('utils.input.name')"-->
<!--              required-->
<!--              type="text"-->
<!--            />-->
<!--            <input-->
<!--              v-model="phone"-->
<!--              v-maska="'+998(##)-###-##-##'"-->
<!--              :placeholder="$t('utils.input.phone')"-->
<!--              required-->
<!--              type="text"-->
<!--            />-->

<!--            <button class="btn" data-cursor-hover>{{ $t('utils.input.createApplication') }}</button>-->
<!--          </form>-->
<!--        </div>-->
<!--      </div>-->
<!--    </vs-dialog>-->
<!--    <vs-dialog v-model="active2" not-center width="550px">-->
<!--      <template #header>-->
<!--        <h4 style="margin-top: 20px">-->
<!--          {{ mes }}-->
<!--        </h4>-->
<!--      </template>-->

<!--      <div class="con-content">-->
<!--        <p>{{ $t('utils.remember') }}</p>-->
<!--      </div>-->

<!--      <template #footer>-->
<!--        <div class="con-footer" style="display: flex; justify-content: center">-->
<!--          <vs-button-->
<!--            class="btn body-c"-->
<!--            transparent-->
<!--            @click="(active2 = false), (active = false)"-->
<!--          >-->
<!--            {{ $t('utils.close') }}-->
<!--          </vs-button>-->
<!--        </div>-->
<!--      </template>-->
<!--    </vs-dialog>-->
<!--    <div class="container-fluid">-->
<!--      <div class="section__title center">-->
<!--        <h2>-->
<!--          <router-link to="">-->
<!--            {{ $t('tarifBlock.title') }}-->
<!--          </router-link>-->
<!--        </h2>-->
<!--      </div>-->

<!--    -->

<!--      <span class="btn-toggle">-->
<!--        <button-->
<!--          :class="{ blue: optiProBtn, white: optiBtn }"-->
<!--          class="btn"-->
<!--          @click="changeType(1)"-->
<!--        >-->
<!--          OptiFULL-->
<!--        </button>-->

<!--        <button-->
<!--          :class="{ blue: optiBtn, white: optiProBtn }"-->
<!--          class="btn"-->
<!--          @click="changeType(2)"-->
<!--        >-->
<!--          OptiPRO-->
<!--        </button>-->
<!--      </span>-->

<!--      <div v-show="optiBtn" class="swiper opti">-->
<!--        <div class="swiper-wrapper tarif__block">-->
<!--          <div-->
<!--            v-for="(tarifItem, index) in opti"-->
<!--            :key="index"-->
<!--            class="swiper-slide"-->
<!--          >-->
<!--            <article-->
<!--              :class="{ popular: tarifItem.tag === 'popular' }"-->
<!--              class="tarif__item"-->
<!--            >-->
<!--              <div class="tarif__item-title">-->
<!--                <h3>-->
<!--                  {{ tarifItem.name }}-->
<!--                </h3>-->
<!--              </div>-->
<!--              <div class="tarif__item-speed speed">-->
<!--                <div class="speed__item">-->
<!--                  <div class="speed__item-block">-->
<!--                    <h5>-->
<!--                      {{ tarifItem.speed_before }}-->
<!--                      <small> Мбит/с </small>-->
<!--                    </h5>-->
<!--                  </div>-->
<!--                  <div class="speed__item-text">-->
<!--                    <p>-->
<!--                      {{ tarifItem.time_before }}-->
<!--                    </p>-->
<!--                  </div>-->
<!--                </div>-->
<!--                <div class="speed__item">-->
<!--                  <div class="speed__item-block">-->
<!--                    <div-->
<!--                      :style="{ height: (index + 1) * 10 + 50 + '%' }"-->
<!--                      class="speed__item-block-bg"-->
<!--                    ></div>-->
<!--                    <h5>-->
<!--                      {{ tarifItem.speed_after }}-->
<!--                      <small> Мбит/с </small>-->
<!--                    </h5>-->
<!--                  </div>-->
<!--                  <div class="speed__item-text">-->
<!--                    <p>-->
<!--                      {{ tarifItem.time_after }}-->
<!--                    </p>-->
<!--                  </div>-->
<!--                </div>-->
<!--              </div>-->
<!--              <div class="tarif__item-cost">-->
<!--                <h4>-->
<!--                  {{ tarifItem.price }}-->
<!--                  <small> сум/мес </small>-->
<!--                </h4>-->
<!--              </div>-->
<!--              <div class="tarif__item-info">-->
<!--                <ul>-->
<!--                  <li>-->
<!--                    <small>{{ $t('tarifBlock.tarifItem.technology') }}</small>-->
<!--                    <h6> GPON/FTTx</h6>-->
<!--                  </li>-->
<!--                  <li>-->
<!--                    <h6> {{ $t('tarifBlock.tarifItem.infinityTraffic') }} </h6>-->
<!--                  </li>-->
<!--                  <li>-->
<!--                    <small>{{ $t('tarifBlock.tarifItem.tasixSpeed') }}</small>-->
<!--                    <h6> 200 Мбит/с </h6>-->
<!--                  </li>-->
<!--                  <li>-->
<!--                    <small>{{ $t('tarifBlock.tarifItem.freeIPTV') }}</small>-->
<!--                    <h6>{{ $t('tarifBlock.tarifItem.channels') }}</h6>-->
<!--                  </li>-->
<!--                </ul>-->
<!--              </div>-->
<!--              <div class="tarif__item-btn">-->
<!--                <button-->
<!--                  class="btn"-->
<!--                  data-cursor-hover-->
<!--                  @click="(active = !active), (tarifIndex = tarifItem.id)"-->
<!--                >-->
<!--                  {{ $t('tarifBlock.connect') }}-->
<!--                </button>-->
<!--              </div>-->
<!--            </article>-->
<!--          </div>-->
<!--        </div>-->
<!--        <div class="swiper-pagination"></div>-->
<!--      </div>-->
<!--      <div v-show="optiProBtn" class="swiper optiPro">-->
<!--        <div class="swiper-wrapper tarif__block">-->
<!--          <div-->
<!--            v-for="(tarifItem, index) in optiPro"-->
<!--            :key="index"-->
<!--            class="swiper-slide"-->
<!--          >-->
<!--            <article-->
<!--              :class="{ popular: tarifItem.tag === 'popular' }"-->
<!--              class="tarif__item"-->
<!--            >-->
<!--              <div class="popular-title d-none">-->
<!--                <span> Популярный </span>-->
<!--              </div>-->
<!--              <div class="tarif__item-title">-->
<!--                <h3>-->
<!--                  {{ tarifItem.name }}-->
<!--                </h3>-->
<!--              </div>-->
<!--              <div class="tarif__item-speed speed">-->
<!--                <div class="speed__item">-->
<!--                  <div class="speed__item-block">-->
<!--                    <div-->
<!--                      :style="{ height: 100 + '%', width: 100 + '%' }"-->
<!--                      class="speed__item-block-bg"-->
<!--                    ></div>-->
<!--                    <h5>-->
<!--                      {{ tarifItem.speed_before }}-->
<!--                      <small> Мбит/с </small>-->
<!--                    </h5>-->
<!--                  </div>-->
<!--                  <div class="speed__item-text">-->
<!--                    <p>-->
<!--                      {{ tarifItem.time_before }}-->
<!--                    </p>-->
<!--                  </div>-->
<!--                </div>-->
<!--                <div class="speed__item">-->
<!--                  <div class="speed__item-block">-->
<!--                    <div-->
<!--                      :style="{ height: (index + 1) * 10 + 50 + '%' }"-->
<!--                      class="speed__item-block-bg"-->
<!--                    ></div>-->
<!--                    <h5>-->
<!--                      {{ tarifItem.speed_after }}-->
<!--                      <small> Мбит/с </small>-->
<!--                    </h5>-->
<!--                  </div>-->
<!--                  <div class="speed__item-text">-->
<!--                    <p>-->
<!--                      {{ tarifItem.time_after }}-->
<!--                    </p>-->
<!--                  </div>-->
<!--                </div>-->
<!--              </div>-->
<!--              <div class="tarif__item-cost">-->
<!--                <h4>-->
<!--                  {{ tarifItem.price }}-->
<!--                  <small> сум/мес </small>-->
<!--                </h4>-->
<!--              </div>-->
<!--              <div class="tarif__item-info">-->
<!--                <ul>-->
<!--                  <li>-->
<!--                    <small>{{ $t('tarifBlock.tarifItem.technology') }}</small>-->
<!--                    <h6> GPON/FTTx</h6>-->
<!--                  </li>-->
<!--                  <li>-->
<!--                    <h6> {{ $t('tarifBlock.tarifItem.infinityTraffic') }} </h6>-->
<!--                  </li>-->
<!--                  <li>-->
<!--                    <small>{{ $t('tarifBlock.tarifItem.tasixSpeed') }}</small>-->
<!--                    <h6> 200 Мбит/с </h6>-->
<!--                  </li>-->
<!--                  <li>-->
<!--                    <small>{{ $t('tarifBlock.tarifItem.freeIPTV') }}</small>-->
<!--                    <h6>{{ $t('tarifBlock.tarifItem.channels') }}</h6>-->
<!--                  </li>-->
<!--                </ul>-->
<!--              </div>-->
<!--              <div class="tarif__item-btn">-->
<!--                <button-->
<!--                    class="btn"-->
<!--                    data-cursor-hover-->
<!--                    @click="(active = !active), (tarifIndex = tarifItem.id)"-->
<!--                >-->
<!--                  {{ $t('tarifBlock.connect') }}-->
<!--                </button>-->
<!--              </div>-->
<!--            </article>-->
<!--          </div>-->
<!--        </div>-->
<!--        <div class="swiper-pagination"></div>-->
<!--      </div>-->
<!--    </div>-->
<!--  </section>-->
<!--</template>-->

<!--<script>-->
<!--import Swiper, { Navigation, Pagination } from "swiper";-->
<!--import axios from "axios";-->
<!--import { maska } from "maska";-->


<!--export default {-->
<!--  name: "tariffs",-->
<!--  data: function () {-->
<!--    return {-->
<!--      optiBtn: false,-->
<!--      optiProBtn: true,-->
<!--      active: false,-->
<!--      name: "",-->
<!--      phone: "",-->
<!--      message: "",-->
<!--      active2: false,-->
<!--      input1: "",-->
<!--      input2: "",-->
<!--      mes: "",-->
<!--      optiPro: [],-->
<!--      opti: [],-->
<!--      tarifIndex: 0,-->
<!--    };-->
<!--  },-->
<!--  directives: { maska },-->
<!--  mounted() {-->
<!--    new Swiper(".opti", {-->
<!--      slidesPerView: 1,-->
<!--      spaceBetween: 10,-->
<!--      pagination: {-->
<!--        el: ".swiper-pagination",-->
<!--        clickable: true,-->
<!--      },-->

<!--      breakpoints: {-->
<!--        550: {-->
<!--          slidesPerView: 2,-->
<!--        },-->
<!--        820: {-->
<!--          slidesPerView: 3,-->
<!--        },-->
<!--        900: {-->
<!--          spaceBetween: 30,-->
<!--        },-->
<!--        1200: {-->
<!--          slidesPerView: 3,-->
<!--        },-->
<!--        1350: {-->
<!--          slidesPerView: 4,-->
<!--        },-->
<!--        1600: {-->
<!--          slidesPerView: 5,-->
<!--        },-->
<!--      },-->
<!--      modules: [Navigation, Pagination],-->
<!--    });-->
<!--    new Swiper(".optiPro", {-->
<!--      slidesPerView: 1,-->
<!--      spaceBetween: 10,-->
<!--      pagination: {-->
<!--        el: ".swiper-pagination",-->
<!--        clickable: true,-->
<!--      },-->

<!--      breakpoints: {-->
<!--        550: {-->
<!--          slidesPerView: 2,-->
<!--        },-->

<!--        820: {-->
<!--          slidesPerView: 2,-->
<!--          spaceBetween: 30,-->
<!--        },-->
<!--        1200: {-->
<!--          slidesPerView: 3,-->
<!--        },-->
<!--        1350: {-->
<!--          slidesPerView: 3,-->
<!--          spaceBetween: 50,-->
<!--        },-->
<!--        1600: {-->
<!--          slidesPerView: 3,-->
<!--          spaceBetween: 100,-->
<!--        },-->
<!--      },-->
<!--      modules: [Navigation, Pagination],-->
<!--    });-->
<!--  },-->
<!--  methods: {-->
<!--    form(e) {-->
<!--      console.log(this.tarifIndex);-->
<!--      axios-->
<!--        .post(-->
<!--          "https://admin.optikom.uz/api/v1/web/postTicket",-->
<!--          {-->
<!--            name: this.name,-->
<!--            phone: this.phone,-->
<!--            message: this.message,-->
<!--            tariff_id: parseInt(this.tarifIndex),-->
<!--          },-->
<!--          {-->
<!--            headers: {-->
<!--              lang: "ru",-->
<!--            },-->
<!--          }-->
<!--        )-->
<!--        .then(-->
<!--          (response) => (-->
<!--            (this.mes = response.data.message), (this.active2 = true)-->
<!--          )-->
<!--        )-->
<!--        .catch(function (error) {-->
<!--          console.log(error);-->
<!--        });-->

<!--      e.preventDefault();-->
<!--    },-->

<!--    changeType(id) {-->
<!--      if (id === 1) {-->
<!--        this.optiProBtn = true;-->
<!--        this.optiBtn = false;-->
<!--        this.uploadNews();-->
<!--      } else {-->
<!--        this.optiBtn = true;-->
<!--        this.optiProBtn = false;-->
<!--        this.uploadNews();-->
<!--      }-->
<!--    },-->
<!--  },-->
<!--  async created() {-->
<!--    const DATA_FROM_API = await axios.get(-->
<!--      `https://admin.optikom.uz/api/v1/web/getInetList`,-->
<!--      {}-->
<!--    );-->
<!--    this.opti = DATA_FROM_API.data.data[1].list;-->
<!--    this.optiPro = DATA_FROM_API.data.data[0].list;-->

<!--    console.log(this.opti);-->
<!--    console.log(this.optiPro);-->
<!--  },-->
<!--};-->
<!--</script>-->

<!--<style lang="scss">-->
<!--@import "src/scss/vars";-->

<!--//.tarif {-->
<!--//  padding: 100px 0;-->
<!--//-->
<!--//  &__btn {-->
<!--//    margin: 40px 0 20px 0;-->
<!--//    display: flex;-->
<!--//    justify-content: center;-->
<!--//  }-->
<!--//-->
<!--//  .swiper-wrapper {-->
<!--//    padding: 48px 40px 40px 0 !important;-->
<!--//  }-->
<!--//-->
<!--//  .tarif__item {-->
<!--//    background: $colorWhite;-->
<!--//    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.05);-->
<!--//    border-radius: 30px;-->
<!--//    padding: 20px;-->
<!--//    @extend .transition;-->
<!--//-->
<!--//    &.popular {-->
<!--//      border: 2px solid $colorRed;-->
<!--//      position: relative;-->
<!--//-->
<!--//      .popular-title {-->
<!--//        position: absolute;-->
<!--//        width: 100%;-->
<!--//        top: -20px;-->
<!--//        left: 0;-->
<!--//        display: inline-flex !important;-->
<!--//        justify-content: center;-->
<!--//-->
<!--//        span {-->
<!--//          padding: 8px 15px;-->
<!--//          background: $colorRed;-->
<!--//          display: inline-flex !important;-->
<!--//          color: $colorWhite;-->
<!--//          font-weight: 400;-->
<!--//          font-size: 0.8rem;-->
<!--//          line-height: 120%;-->
<!--//          text-align: center;-->
<!--//          border-radius: 8px;-->
<!--//        }-->
<!--//      }-->
<!--//    }-->
<!--//-->
<!--//    &:hover {-->
<!--//      transform: translateY(-30px);-->
<!--//      box-shadow: 0 25px 20px rgba(0, 0, 0, 0.05);-->
<!--//-->
<!--//      .tarif__item-btn {-->
<!--//        button {-->
<!--//          background: $colorBlue;-->
<!--//          color: #fff;-->
<!--//        }-->
<!--//      }-->
<!--//    }-->
<!--//    &-info {-->
<!--//      ul {-->
<!--//        display: flex;-->
<!--//        flex-direction: column;-->
<!--//        li {-->
<!--//          text-align: center;-->
<!--//          margin-bottom: 5px;-->
<!--//          small {-->
<!--//            font-weight: bold;-->
<!--//            font-size: 0.8rem;-->
<!--//          }-->
<!--//-->
<!--//        }-->
<!--//      }-->
<!--//    }-->
<!--//    &-title {-->
<!--//      h3 {-->
<!--//        font-weight: 700;-->
<!--//        font-size: 1.4rem;-->
<!--//        line-height: 120%;-->
<!--//        text-align: center;-->
<!--//        letter-spacing: -0.025em;-->
<!--//        color: $colorBlack;-->
<!--//      }-->
<!--//    }-->
<!--//-->
<!--//    &-speed.speed {-->
<!--//      display: flex;-->
<!--//      margin-top: 25px;-->
<!--//      justify-content: center;-->
<!--//-->
<!--//      .speed__item {-->
<!--//        background: $colorWhite;-->
<!--//        //padding: 20px;-->
<!--//-->
<!--//        &:first-child {-->
<!--//          margin-right: 20px;-->
<!--//-->
<!--//          .speed__item-block {-->
<!--//            &-bg {-->
<!--//              border-radius: 20px !important;-->
<!--//            }-->
<!--//          }-->
<!--//        }-->
<!--//-->
<!--//        &-block {-->
<!--//          width: 100px;-->
<!--//          height: 100px;-->
<!--//          //border: 4px solid $colorGray;-->
<!--//          border-radius: 20px;-->
<!--//          display: flex;-->
<!--//          align-items: center;-->
<!--//          justify-content: center;-->
<!--//          margin: 0 auto;-->
<!--//          padding: 5px;-->
<!--//          position: relative;-->
<!--//          //overflow: hidden;-->
<!--//          z-index: 2;-->
<!--//          background: $bodyColor;-->
<!--//-->
<!--//          &-bg {-->
<!--//            top: 0;-->
<!--//            left: 0;-->
<!--//            width: 50%;-->
<!--//            max-height: 100%;-->
<!--//            position: absolute;-->
<!--//            border-radius: 20px 0 0 20px !important;-->
<!--//            background: $colorBlue;-->
<!--//            z-index: -99;-->
<!--//            box-shadow: 0 0 10px rgba(54, 99, 255, 0.5);-->
<!--//          }-->
<!--//-->
<!--//          &::before {-->
<!--//            content: "";-->
<!--//            position: absolute;-->
<!--//            left: 5%;-->
<!--//            top: 5%;-->
<!--//            width: 90%;-->
<!--//            height: 90%;-->
<!--//            background: $colorWhite;-->
<!--//            z-index: -9;-->
<!--//            border-radius: 15px;-->
<!--//          }-->
<!--//-->
<!--//          h5 {-->
<!--//            display: flex;-->
<!--//            justify-content: center;-->
<!--//            flex-direction: column;-->
<!--//            text-align: center;-->
<!--//            font-weight: 700;-->
<!--//            font-size: 1.6rem;-->
<!--//            line-height: 106.4%;-->
<!--//            color: $colorBlack;-->
<!--//            margin: 0;-->
<!--//-->
<!--//            small {-->
<!--//              font-weight: 400;-->
<!--//              font-size: 0.7rem;-->
<!--//              line-height: 17px;-->
<!--//              text-align: center;-->
<!--//            }-->
<!--//          }-->
<!--//        }-->
<!--//-->
<!--//        &-text {-->
<!--//          margin-top: 5px;-->
<!--//-->
<!--//          p {-->
<!--//            margin: 0;-->
<!--//            font-weight: 400;-->
<!--//            font-size: 0.7rem;-->
<!--//            line-height: 15px;-->
<!--//            text-align: center;-->
<!--//            color: #828282;-->
<!--//          }-->
<!--//        }-->
<!--//      }-->
<!--//    }-->
<!--//-->
<!--//    &-cost {-->
<!--//      margin: 25px 0;-->
<!--//-->
<!--//      h4 {-->
<!--//        font-family: "Orbitron", sans-serif;-->
<!--//        font-weight: 700;-->
<!--//        font-size: 36px;-->
<!--//        line-height: 120%;-->
<!--//        text-align: center;-->
<!--//        color: $colorBlack;-->
<!--//        display: flex;-->
<!--//        flex-direction: column;-->
<!--//        justify-content: center;-->
<!--//-->
<!--//        small {-->
<!--//          font-family: "Montserrat";-->
<!--//          font-style: normal;-->
<!--//          font-weight: 400;-->
<!--//          font-size: 16px;-->
<!--//          line-height: 120%;-->
<!--//          text-align: center;-->
<!--//          letter-spacing: -0.025em;-->
<!--//          color: $colorBlack;-->
<!--//        }-->
<!--//      }-->
<!--//    }-->
<!--//-->
<!--//    &-btn {-->
<!--//      display: flex;-->
<!--//-->
<!--//      button {-->
<!--//        display: flex;-->
<!--//        width: 100%;-->
<!--//        justify-content: center;-->
<!--//        text-align: center;-->
<!--//        border: none;-->
<!--//-->
<!--//        &:hover {-->
<!--//          background: $colorBlue;-->
<!--//          color: $colorWhite;-->
<!--//        }-->
<!--//      }-->
<!--//    }-->
<!--//  }-->
<!--//-->
<!--//  @media screen and (max-width: 900px) {-->
<!--//    .tarif__item {-->
<!--//      .speed {-->
<!--//        &__item {-->
<!--//          &-block {-->
<!--//            width: 90px !important;-->
<!--//            height: 90px !important;-->
<!--//          }-->
<!--//        }-->
<!--//      }-->
<!--//    }-->
<!--//  }-->
<!--//}-->
<!--</style>-->
