<script setup>
import { businessQuote } from '#shared/business.js'
const speed = ref(100)
const pcs = ref(10)
const backup = ref(false)
const format = (n) => n.toLocaleString('ru-RU')
const price = computed(() =>
  businessQuote({ speed: speed.value, computers: pcs.value, backup: backup.value }),
)
const quote = computed(
  () =>
    t('Расчёт для офиса', 'Ofis uchun hisob') +
    ' · ' +
    speed.value +
    ' ' +
    t('Мбит/с', 'Mbit/s') +
    ' · ' +
    pcs.value +
    ' ' +
    t('ПК', 'kompyuter') +
    (backup.value ? t(' · резервный канал', ' · zaxira kanal') : ''),
)
useTitle('Для офиса', 'Ofis uchun')
const { t } = useSite()
const draft = ref('')
function requestQuote() {
  draft.value = quote.value + ' · ≈ ' + format(price.value.total) + ' ' + t('сум/мес.', 'so‘m/oy') + '. '
  document.getElementById('inquiry')?.scrollIntoView()
  document.querySelector('#inquiry input[name=name]')?.focus({ preventScroll: true })
}
const extras = computed(() => [
  [
    'telephony',
    'phone',
    t('IP-телефония', 'IP telefoniya'),
    t(
      'Сообщите, сколько линий нужно и какие аппараты вы используете.',
      'Nechta liniya kerakligini va qanday telefonlardan foydalanishingizni ayting.',
    ),
  ],
  [
    'video',
    'camera',
    t('Видеонаблюдение', 'Videokuzatuv'),
    t(
      'Укажите площадь офиса и число точек, за которыми нужно наблюдать.',
      'Ofis maydoni va kuzatiladigan nuqtalar sonini ko‘rsating.',
    ),
  ],
  [
    'colocation',
    'rack',
    'Co-location',
    t(
      'Для размещения сервера подготовьте размеры, мощность и требования к каналу.',
      'Server joylashtirish uchun o‘lcham, quvvat va kanal talablarini tayyorlang.',
    ),
  ],
])
</script>
<template>
  <div class="inside home-wrap business">
    <BannerStrip page="corporates" />
    <div class="business-title">
      <h1>{{ t('Optikom для бизнеса', 'Biznes uchun Optikom') }}</h1>
      <p>
        {{
          t(
            'Интернет, IP-телефония и видеонаблюдение для офиса.',
            'Ofis uchun internet, IP telefoniya va videokuzatuv.',
          )
        }}
      </p>
    </div>
    <section class="office-config" id="office">
      <div>
        <h2>{{ t('Сеть для вашего офиса', 'Ofisingiz uchun tarmoq') }}</h2>
        <p>{{ t('Скорость интернета, Мбит/с', 'Internet tezligi, Mbit/s') }}</p>
        <div class="chooser">
          <button
            v-for="n in [100, 200, 300, 500, 1000]"
            :key="n"
            :aria-pressed="speed === n"
            @click="speed = n"
          >
            {{ n }}
          </button>
        </div>
        <label
          >{{ t('Компьютеров на обслуживании', 'Xizmatdagi kompyuterlar') }} <b>{{ pcs }}</b><input
            type="range"
            min="1"
            max="100"
            v-model.number="pcs"
        /></label>
        <label><input type="checkbox" v-model="backup" /> {{ t('Резервный канал', 'Zaxira kanal') }}</label>
        <output class="quick-total">{{ format(price.total) }} {{ t('сум в месяц', 'so‘m oyiga') }}</output>
        <button type="button" class="action" @click="requestQuote">
          {{ t('Запросить расчёт', 'Hisob so‘rash') }} ↓
        </button>
      </div>
      <div class="estimate" aria-live="polite">
        <h3>{{ t('Ежемесячная смета', 'Oylik hisob') }}</h3>
        <p>
          {{ speed }} {{ t('Мбит/с', 'Mbit/s') }} <b>{{ format(price.line) }}</b>
        </p>
        <p>
          {{ t('Обслуживание', 'Xizmat') }} · {{ pcs }} {{ t('ПК', 'kompyuter') }}
          <b>{{ format(price.support) }}</b>
        </p>
        <p v-if="backup">
          {{ t('Резервный канал', 'Zaxira kanal') }} <b>{{ format(price.reserve) }}</b>
        </p>
        <strong>{{ format(price.total) }}</strong> {{ t('сум в месяц с НДС', 'so‘m oyiga, QQS bilan') }}
        <p>
          {{
            t(
              'Ориентировочная сумма для Standard. Итоговая цена зависит от обследования офиса.',
              'Standard uchun taxminiy hisob. Yakuniy narx ofis tekshiruvidan so‘ng belgilanadi.',
            )
          }}
        </p>
        <a :href="t('https://business.optikom.uz/ru', 'https://business.optikom.uz/uz')"
          >{{ t('Сверить условия в Optikom Business', 'Optikom Business shartlarini ko‘rish') }} ↗</a
        >
      </div>
    </section>
    <section class="guide">
      <h2>{{ t('Что входит в обслуживание', 'Xizmatlar tarkibi') }}</h2>
      <p>
        {{
          t(
            'К интернету можно добавить сопровождение компьютеров, видеонаблюдение и резервную линию. Для расчёта укажите адрес офиса и часы работы, обсудите с оператором стандартный режим поддержки или Premium 24/7.',
            'Internetga kompyuter xizmati, videokuzatuv va zaxira liniyasini qo‘shish mumkin. Hisob uchun ofis manzili va ish vaqtini ko‘rsating. Operator bilan standart yoki Premium 24/7 yordamni muhokama qiling.',
          )
        }}
      </p>
    </section>
    <section class="office-services">
      <article v-for="[id, icon, name, note] in extras" :id="id" :key="id" class="surface tile">
        <ServiceIcon :name="icon" />
        <h3>{{ name }}</h3>
        <p>{{ note }}</p>
      </article>
    </section>
    <InquiryForm :draft="draft" :title="t('Получить расчёт для офиса', 'Ofis uchun hisob olish')" />
  </div>
</template>
