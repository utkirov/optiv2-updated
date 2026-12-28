<script setup>
useTitle('Умный дом', 'Aqlli uy')
const { t } = useSite()
const current = ref(0)
const quantity = ref(1)
const room = ref(0)
const rooms = computed(() => [
  t('Гостиная', 'Mehmonxona'),
  t('Спальня', 'Yotoqxona'),
  t('Прихожая', 'Dahliz'),
  t('Офис', 'Ofis'),
])
const devices = computed(() => [
  [
    t('Умная колонка', 'Aqlli karnay'),
    t(
      'Передаёт голосовые команды совместимым устройствам по Wi-Fi.',
      'Wi-Fi orqali mos qurilmalarga ovozli buyruqlar yuboradi.',
    ),
  ],
  [
    t('Умная розетка', 'Aqlli rozetka'),
    t(
      'Позволяет включать и выключать подключённый прибор через приложение.',
      'Ulangan jihozni ilova orqali yoqish va o‘chirish imkonini beradi.',
    ),
  ],
  [
    'TP-Link Tapo',
    t(
      'Wi-Fi камера с ночным видением. Видео и уведомления доступны на телефоне.',
      'Tungi ko‘rish imkoniyatiga ega Wi-Fi kamera. Video va bildirishnomalar telefonda mavjud.',
    ),
  ],
])
const purpose = computed(
  () =>
    t(
      'Уточните цену, наличие и установку оборудования',
      'Narx, mavjudlik va o‘rnatish haqida ma’lumot kerak',
    ) +
    ' · ' +
    devices.value[current.value][0] +
    ' × ' +
    quantity.value +
    ' · ' +
    rooms.value[room.value],
)
</script>
<template>
  <div class="inside home-wrap smartliving">
    <div class="smart-heading">
      <h1>{{ t('Умный дом', 'Aqlli uy') }}</h1>
      <p>{{ t('Выберите устройство на схеме', 'Chizmadan qurilmani tanlang') }}</p>
    </div>
    <section class="home">
      <img alt="" class="img-fluid" src="/media/smarthome.webp" />

      <button
        class="first__element"
        :aria-label="devices[0][0]"
        :aria-pressed="current === 0"
        @click="current = 0"
      >
        <div class="pulse_holder">
          <div class="pulse_marker">
            <div class="pulse_ray pulse_rays2"></div>
            <div class="pulse_ray pulse_rays3"></div>
            <div class="pulse_ray pulse_rays4"></div>
          </div>
        </div>
        <img alt="" src="/media/second_item.webp" />
      </button>
      <button
        class="second__element"
        :aria-label="devices[1][0]"
        :aria-pressed="current === 1"
        @click="current = 1"
      >
        <div class="pulse_holder">
          <div class="pulse_marker">
            <div class="pulse_ray pulse_rays2"></div>
            <div class="pulse_ray pulse_rays3"></div>
            <div class="pulse_ray pulse_rays4"></div>
          </div>
        </div>
        <img alt="" src="/media/first_item.png" />
      </button>
      <button class="tapo" :aria-label="devices[2][0]" :aria-pressed="current === 2" @click="current = 2">
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M14 40h20l-6-8h-8z" fill="#dde0ee" />
          <rect x="9" y="4" width="30" height="30" rx="14" fill="white" />
          <circle cx="24" cy="19" r="11" fill="#1d2445" />
          <circle cx="24" cy="19" r="5" fill="#485b96" />
          <circle cx="22" cy="17" r="2" fill="#edfaff" />
        </svg>
      </button>
    </section>
    <section class="surface device-notes">
      <div class="switch">
        <button v-for="(device, i) in devices" :key="i" :aria-pressed="current === i" @click="current = i">
          {{ device[0] }}
        </button>
      </div>
      <p aria-live="polite">{{ devices[current][1] }}</p>
      <div class="device-options">
        <label
          >{{ t('Помещение', 'Xona')
          }}<select v-model="room">
            <option v-for="(r, i) in rooms" :key="r" :value="i">{{ r }}</option>
          </select></label
        >
        <label
          >{{ t('Количество', 'Soni')
          }}<select v-model="quantity">
            <option v-for="n in 10" :key="n" :value="n">{{ n }}</option>
          </select></label
        >
      </div>
      <div class="device-request">
        <div>
          <h2>{{ devices[current][0] }}</h2>
          <p>
            {{
              t(
                'Стоимость и наличие уточнит оператор. Укажите модель роутера, чтобы проверить совместимость.',
                'Narx va mavjudlikni operator aniqlaydi. Moslikni tekshirish uchun router modelini yozing.',
              )
            }}
          </p>
          <SiteLink v-if="current === 2" class="return-link" to="/article/show/51-tapo"
            >{{ t('О камерах Tapo', 'Tapo kameralari haqida') }} ↗</SiteLink
          >
        </div>
        <SiteLink class="action" :to="'/contact?service=' + encodeURIComponent(purpose) + '#inquiry'"
          >{{ t('Запросить цену', 'Narxni so‘rash') }} →</SiteLink
        >
      </div>
    </section>
    <section class="guide">
      <h2>{{ t('Перед установкой', 'O‘rnatishdan oldin') }}</h2>
      <p>
        {{
          t(
            'Проверьте сигнал Wi-Fi в точке установки и наличие розетки рядом. Для голосового управления сверяйте совместимость модели с вашей колонкой.',
            'O‘rnatish joyida Wi-Fi signalini va yaqin atrofdagi rozetkani tekshiring. Ovozli boshqarish uchun qurilma karnayingizga mosligini aniqlang.',
          )
        }}
      </p>
      <SiteLink class="return-link" to="/services"
        >{{ t('Цены на настройку сети', 'Tarmoqni sozlash narxlari') }} ↗</SiteLink
      >
    </section>
    <ServiceLinks brief />
  </div>
</template>

<style lang="scss" scoped>
.home {
  padding: 0 !important;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  position: relative;

  img {
    width: 100%;
  }

  .first__element {
    position: absolute;
    display: flex;
    justify-content: center;
    bottom: 51.5%;
    right: 28%;

    img {
      width: 60px;
      display: flex;
      //position: absolute;

      transition: transform 0.25s ease;
      @media screen and (max-width: 1400px) {
        width: 2.5rem;
      }
      @media screen and (max-width: 950px) {
        .pulse {
          width: 0.2rem !important;
        }
        width: 2rem;
      }
      @media screen and (max-width: 800px) {
        width: 1.7rem;
      }
      @media screen and (max-width: 650px) {
        width: 1.5rem;
      }
      @media screen and (max-width: 580px) {
        width: 1.2rem;
      }
      @media screen and (max-width: 500px) {
        right: 28%;
        width: 1rem;
      }
      @media screen and (max-width: 430px) {
        right: 28%;
        width: 0.9rem;
      }
      @media screen and (max-width: 380px) {
        right: 28%;
        width: 0.8rem;
      }
    }

    transition: transform 0.25s ease;

    &:hover {
      img {
        transform: scale(1.1);
      }
    }

    &:active {
      transform: scale(0.9);
    }

    @keyframes pulse {
      0% {
        transform: scale(0);
        opacity: 0;
      }
      8% {
        transform: scale(0);
        opacity: 0;
      }
      15% {
        -webkit-transform: scale(0.1);
        opacity: 1;
      }
      30% {
        transform: scale(0.5);
        opacity: 1;
      }
      100% {
        opacity: 0;
        transform: scale(1);
      }
    }

    .pulse_holder {
      display: block;
      position: absolute;
      top: 40%;

      .pulse_marker {
        width: 0.3rem;
        height: 0.3rem;
        background: rgba(84, 99, 255, 1);
        border-radius: 28px;
      }

      .pulse_ray {
        margin: 0 auto;
        border-radius: 100px;
        background-color: transparent;
        border: 2px solid rgba(84, 99, 255, 1);
      }

      .pulse_rays2 {
        position: absolute;
        right: -0.75rem;
        top: -0.75rem;
        z-index: 10;
        width: 1.8rem;
        height: 1.8rem;
        opacity: 0.8;
        animation: pulse 3s ease-in-out infinite;
        animation-delay: 0.2s;
      }

      .pulse_rays3 {
        position: absolute;
        right: -1.65rem;
        top: -1.65rem;
        z-index: 10;
        width: 3.6rem;
        height: 3.6rem;
        opacity: 0.5;

        animation: pulse 3s ease-in-out infinite;
        animation-delay: 0.1s;
      }
      .pulse_rays4 {
        position: absolute;
        right: -2.3rem;
        top: -2.3rem;
        z-index: 10;
        width: 5rem;
        height: 5rem;
        opacity: 0.3;

        animation: pulse 3s ease-in-out infinite;
        animation-delay: 0.3s;
      }
    }
  }

  .second__element {
    position: absolute;
    display: flex;
    justify-content: center;
    bottom: 20%;
    left: 3%;
    .pulse_holder {
      display: block;
      position: absolute;
      top: 40%;

      .pulse_marker {
        width: 0.3rem;
        height: 0.3rem;
        background: rgba(84, 99, 255, 1);
        border-radius: 28px;
      }

      .pulse_ray {
        margin: 0 auto;
        border-radius: 100px;
        background-color: transparent;
        border: 2px solid rgba(84, 99, 255, 1);
      }

      .pulse_rays2 {
        position: absolute;
        right: -0.75rem;
        top: -0.75rem;
        z-index: 10;
        width: 1.8rem;
        height: 1.8rem;
        opacity: 0.8;
        animation: pulse 3s ease-in-out infinite;
        animation-delay: 0.2s;
      }

      .pulse_rays3 {
        position: absolute;
        right: -1.65rem;
        top: -1.65rem;
        z-index: 10;
        width: 3.6rem;
        height: 3.6rem;
        opacity: 0.5;

        animation: pulse 3s ease-in-out infinite;
        animation-delay: 0.1s;
      }
      .pulse_rays4 {
        position: absolute;
        right: -2.3rem;
        top: -2.3rem;
        z-index: 10;
        width: 5rem;
        height: 5rem;
        opacity: 0.3;

        animation: pulse 3s ease-in-out infinite;
        animation-delay: 0.3s;
      }
    }
    @media screen and (max-width: 1400px) {
      .pulse {
        width: 1.2rem !important;
        height: 1.2rem !important;
      }
    }
    @media screen and (max-width: 650px) {
      .pulse {
        width: 0.8rem !important;
        height: 0.8rem !important;
      }
    }
    @media screen and (max-width: 500px) {
      .pulse {
        width: 0.5rem !important;
        height: 0.5rem !important;
      }
    }

    img {
      width: 60px;
      display: flex;
      //position: absolute;

      transition: transform 0.25s ease;
      @media screen and (max-width: 1400px) {
        width: 2rem;
      }
      @media screen and (max-width: 950px) {
        .pulse {
          width: 0.2rem !important;
        }
        width: 2rem;
      }
      @media screen and (max-width: 800px) {
        width: 1.7rem;
      }
      @media screen and (max-width: 650px) {
        width: 1.5rem;
      }
      @media screen and (max-width: 580px) {
        width: 1.2rem;
      }
      @media screen and (max-width: 500px) {
        right: 28%;
        width: 1rem;
      }
      @media screen and (max-width: 430px) {
        right: 28%;
        width: 0.9rem;
      }
      @media screen and (max-width: 380px) {
        right: 28%;
        width: 0.8rem;
      }
    }

    transition: transform 0.25s ease;

    &:hover {
      img {
        transform: scale(1.1);
      }
    }

    &:active {
      transform: scale(0.9);
    }

    .pulse {
      width: 1.4rem;
      height: 1.4rem;
      position: absolute;
      z-index: 99;
      top: 35%;
    }
  }

  .pulse {
    display: block;
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    background: #4c53e9;
    cursor: pointer;
    box-shadow: 0 0 0 0 rgba(84, 99, 255, 0.4);
    animation: pulse 2s infinite;

    @media screen and (max-width: 950px) {
      width: 1.2rem;
      height: 1.2rem;
    }
    @media screen and (max-width: 800px) {
      width: 0.9rem;
      height: 0.9rem;
    }
    @media screen and (max-width: 600px) {
      width: 0.6rem;
      height: 0.6rem;
    }
    @media screen and (max-width: 400px) {
      width: 0.4rem;
      height: 0.4rem;
    }
  }

  @keyframes pulse {
    0% {
      transform: scale(0.8);
      box-shadow: 0 0 0 0 rgba(84, 99, 255, 0.4);
    }
    70% {
      transform: scale(1);
      box-shadow: 0 0 0 20px rgba(84, 99, 255, 0);
    }
    100% {
      transform: scale(0.8);
      box-shadow: 0 0 0 0 rgba(84, 99, 255, 0);
    }
  }
}
</style>
