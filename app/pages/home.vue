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
    <div class="room-view">
      <section class="home">
        <img alt="" class="img-fluid" src="/media/smarthome.webp" fetchpriority="high" />

        <button
          class="first__element"
          :aria-label="devices[0][0]"
          :aria-pressed="current === 0"
          @click="current = 0"
        >
          <img alt="" src="/media/second_item.webp" />
        </button>
        <button
          class="second__element"
          :aria-label="devices[1][0]"
          :aria-pressed="current === 1"
          @click="current = 1"
        >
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
      <section class="device-notes">
        <div class="switch">
          <button
            v-for="(device, i) in devices"
            :key="i"
            :aria-pressed="current === i"
            @click="current = i"
          >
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
    </div>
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

<style scoped>
.home {
  position: relative;
  padding: 0 !important;
}
.img-fluid {
  display: block;
  width: 100%;
  height: auto;
}
.first__element,
.second__element {
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
}
.first__element {
  bottom: 51.5%;
  right: 28%;
}
.second__element {
  bottom: 20%;
  left: 3%;
}
.first__element img,
.second__element img {
  width: clamp(16px, 3vw, 40px);
  display: block;
}
</style>
