<template>
  <section class="tarif">
    <div class="container-fluid">
      <div class="section__title center">
        <h2>
          <router-link to="">
            {{ $t('tariff.title') }}
            <i class="icon-arrow-right"></i>
          </router-link>
        </h2>
      </div>

      <testSwiper
          v-for="(tariffItem, index) in opti"
          :key="index"
          :tariff-data="tariffItem"
          @open-ticket-dialog="handleOpenTicketDialog"
      />

      <p class="note">
        {{ $t('tarifBlock.conditions') }}
      </p>
    </div>

    <vs-dialog v-model="isTicketDialogActive" not-close overflow-hidden>
      <template #header>
        <h3>Подключиться</h3>
      </template>
      <div class="con-content">
        <div class="form">
          <input v-model="name" placeholder="Введите ваше имя" required type="text">
          <input v-model="phone" v-maska="'+998(##)-###-##-##'" placeholder="Введите номер телефона" required type="text">
          <button class="btn" data-cursor-hover @click="postTicket">
            Оставить заявку
          </button>
        </div>
      </div>
    </vs-dialog>

    <vs-dialog v-model="isSuccessDialogActive" not-center width="550px">
      <template #header>
        <h4 style="margin-top: 20px">{{ successMessage }}</h4>
      </template>
      <div class="con-content">
        <p>Пожалуйста запомните номер вашей заявки</p>
      </div>
      <template #footer>
        <div class="con-footer" style="display: flex;justify-content: center">
          <vs-button class="btn body-c" transparent @click="isSuccessDialogActive=false">
            Закрыть
          </vs-button>
        </div>
      </template>
    </vs-dialog>
  </section>
</template>

<script>
import axios from "axios";
import testSwiper from "./testSwiper.vue";
import { maska } from 'maska';

export default {
  name: "TariffBlock",
  components: { testSwiper },
  directives: { maska },
  data() {
    return {
      opti: [],
      isTicketDialogActive: false,
      isSuccessDialogActive: false,
      name: '',
      phone: '',
      selectedTariff: null,
      successMessage: '',
    };
  },
  async created() {
    try {
      // ОБНОВЛЕННЫЙ ЭНДПОИНТ
      const response = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/new/tariffs`);
      this.opti = response.data.data.list;
    } catch (error) { // silent
    }
  },
  methods: {
    handleOpenTicketDialog(tariff) {
      this.selectedTariff = tariff;
      this.isTicketDialogActive = true;
    },
    postTicket() {
      if (!this.name || !this.phone || !this.selectedTariff) {
        alert('Пожалуйста, заполните все поля.');
        return;
      }

      const {name, phone, selectedTariff} = this;

      // Персональные данные идут телом запроса, не в query — иначе оседают в логах и истории браузера
      axios.post(`${process.env.VUE_APP_API_BASE}/api/v1/web/send-ticket`, {
        name,
        phone,
        tariff_name: selectedTariff.name,
        daytime_speed: selectedTariff.currentSpeed,
        period: selectedTariff.period,
        price: selectedTariff.currentPrice,
      })
          .then(response => {
            this.successMessage = response.data.message;
            this.isSuccessDialogActive = true;
            this.isTicketDialogActive = false;
            this.name = '';
            this.phone = '';
            this.selectedTariff = null;
          })
          .catch(function () {
            alert('Произошла ошибка при отправке заявки.');
          });
    },
  },
};
</script>

<style lang="scss" scoped>
.note {
  margin-top: 2.5rem;
  font-size: 0.7rem;
}

.section__title h2 {
  margin-bottom: 60px;
}

.tarif {
  padding: 100px 0;
}

.form {
  width: 100%;
  display: flex;
  flex-direction: column;
  background: white;
  padding: 50px;
  border-radius: 50px;
  max-width: 600px;

  form {
    width: 100%;
  }

  input {
    padding: 25px 30px;
    width: 100%;
    margin-bottom: 30px;
    border: 1px solid #DDDDDE;
    border-radius: 25px;
  }

  ::placeholder {
    color: black;
  }

  textarea {
    width: 100%;
    padding: 25px 30px;
    border: 1px solid #DDDDDE;
    border-radius: 25px;
    margin-bottom: 30px;
  }

  button {
    width: 100%;
    padding: 25px;
    text-align: center;
    justify-content: center;
  }
}
</style>