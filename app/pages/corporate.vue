<script setup>
const speed = ref(100)
const pcs = ref(10)
const backup = ref(false)
// Standard SLA, based on the public Optikom Business estimate.
const format = (n) => n.toLocaleString('ru-RU')
const line = computed(() => speed.value * 10000)
const support = computed(() => pcs.value * 50000)
const total = computed(() => line.value + support.value + (backup.value ? 800000 : 0))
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
</script>
<template>
  <div class="inside home-wrap business">
    <BannerStrip page="corporates" />
    <div class="feature product-stage">
      <div class="frequency" aria-hidden="true"><i v-for="n in 9" :key="n" :style="{ '--n': n }"></i></div>
      <div>
        <h1>{{ t('Optikom для бизнеса', 'Biznes uchun Optikom') }}</h1>
        <p>
          {{
            t(
              'Интернет, IP-телефония и видеонаблюдение для офиса.',
              'Ofis uchun internet, IP telefoniya va videokuzatuv.',
            )
          }}
        </p>
        <a href="#office" class="action">{{ t('Подобрать конфигурацию', 'Sozlamalarni tanlash') }} ↓</a>
      </div>
      <OfficeScene />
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
        <SiteLink class="action" :to="'/contact?service=' + encodeURIComponent(quote) + '#inquiry'"
          >{{ t('Запросить расчёт', 'Hisob so‘rash') }} →</SiteLink
        >
      </div>
      <div class="estimate" aria-live="polite">
        <h3>{{ t('Ежемесячная смета', 'Oylik hisob') }}</h3>
        <p>
          {{ speed }} {{ t('Мбит/с', 'Mbit/s') }} <b>{{ format(line) }}</b>
        </p>
        <p>
          {{ t('Обслуживание', 'Xizmat') }} · {{ pcs }} {{ t('ПК', 'kompyuter') }}
          <b>{{ format(support) }}</b>
        </p>
        <p v-if="backup">{{ t('Резервный канал', 'Zaxira kanal') }} <b>800 000</b></p>
        <strong>{{ format(total) }}</strong> {{ t('сум в месяц с НДС', 'so‘m oyiga, QQS bilan') }}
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
    <InquiryForm />
  </div>
</template>
