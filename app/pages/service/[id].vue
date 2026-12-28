<script setup>
definePageMeta({ validate: (r) => /^[1-9]\d*$/.test(r.params.id) })
const id = Number(useRoute().params.id)
const { t, locale, localPath } = useSite()
const origin = useState('service-origin', () => null)
const back = computed(() => {
  const state = origin.value
  if (state?.id !== id || state.locale !== locale.value) return '/services#service-list'
  const group = ['install', 'setup', 'tv'].includes(state.group) ? '?group=' + state.group : ''
  return '/services' + group + '#item-' + id
})
const { data } = await useCatalog('services')
const item = computed(() => data.value?.list?.find((x) => x.id === id))
if (!item.value) throw createError({ statusCode: 404 })
useTitle('Услуги', 'Xizmatlar', item)
const group =
  [
    [1, 2],
    [3, 4, 5, 6, 10],
    [7, 8, 9],
  ].find((g) => g.includes(id)) || []
const related = computed(() => data.value.list.filter((s) => s.id !== id && group.includes(s.id)))
const note = computed(
  () =>
    ({
      1: t(
        'Укажите количество телевизоров и расстояние до роутера. Уточните, нужна ли приставка для вашей модели.',
        'Televizorlar soni va routergacha masofani yozing. Modelingiz uchun pristavka kerakligini aniqlang.',
      ),
      2: t(
        'Опишите, на каком устройстве перестал работать IPTV и меняли ли вы роутер.',
        'IPTV qaysi qurilmada ishlamay qolganini va router almashtirilganini yozing.',
      ),
      3: t(
        'Измерьте длину трассы вдоль стен с учётом поворотов. Работы по монтажу рассчитываются отдельно.',
        'Burilishlarni hisobga olib devor bo‘ylab masofani o‘lchang. Montaj alohida hisoblanadi.',
      ),
      4: t(
        'Укажите дату подключения и состояние индикатора LOS. Не разбирайте оптический разъём самостоятельно.',
        'Ulanish sanasi va LOS indikatori holatini yozing. Optik ulagichni o‘zingiz ochmang.',
      ),
      5: t(
        'Напишите модель роутера и в каких комнатах пропадает сигнал. Пароли передавать не нужно.',
        'Router modeli va qaysi xonalarda signal yo‘qolishini yozing. Parolni yubormang.',
      ),
      6: t(
        'Укажите количество комнат и точки подключения. Итоговую стоимость согласуйте до начала работ.',
        'Xonalar soni va ulanish nuqtalarini yozing. Ish boshlanishidan oldin narxni kelishib oling.',
      ),
      10: t(
        'Сначала уточните покрытие нового адреса. Затем согласуйте дату переезда и список оборудования.',
        'Avval yangi manzil qamrovini tekshiring. Keyin ko‘chish sanasi va uskunalarni kelishib oling.',
      ),
    })[id] ||
    t(
      'Назовите действующий тариф и желаемую дату. Уточните время активации и поддержку скорости вашим роутером.',
      'Joriy tarif va kerakli sanani ayting. Faollashish vaqti va router imkoniyatini aniqlang.',
    ),
)
const units = ref(1)
const extra = computed(() =>
  Number(item.value?.text?.match(/(\d[\d \u00a0]*)\s*(?:сум|so[‘’']m)/i)?.[1].replace(/\s/g, '')),
)
const canCount = computed(
  () => item.value?.amount > 0 && ([2, 3].includes(id) || (id === 1 && extra.value > 0)),
)
const subtotal = computed(
  () => item.value.amount + (units.value - 1) * (id === 1 ? extra.value : item.value.amount),
)
const sizeLabel =
  id === 3 ? t('Длина кабеля, м', 'Kabel uzunligi, m') : t('Количество устройств', 'Qurilmalar soni')
const boosts = computed(() => data.value.list.filter((x) => [7, 8, 9].includes(x.id)))
const speed = (s) => s.text?.match(/\d+(?=\s*(?:Мбит|Mbit))/i)?.[0]
const tuning = id >= 7 && id <= 9
const option = ref('')
const address = ref('')
const rooms = ref(1)
const choices = computed(() =>
  id === 4
    ? [
        'LOS · ' + t('горит', 'yonmoqda'),
        'LOS · ' + t('мигает', 'miltillamoqda'),
        'LOS · ' + t('не горит', 'o‘chgan'),
      ]
    : id === 5
      ? [t('Нет Wi-Fi', 'Wi-Fi yo‘q'), t('Слабый сигнал', 'Signal zaif'), t('Новый роутер', 'Yangi router')]
      : [],
)
const heading = computed(
  () =>
    ({
      1: t('Телевизоры и приставки', 'Televizor va pristavkalar'),
      2: t('Повторная настройка', 'Qayta sozlash'),
      3: t('Сколько кабеля понадобится?', 'Qancha kabel kerak?'),
      4: t('Индикатор на терминале', 'Terminal indikatori'),
      5: t('Что происходит с Wi-Fi?', 'Wi-Fi bilan nima bo‘ldi?'),
      6: t('План работ', 'Ishlar rejasi'),
      10: t('Куда переезжаете?', 'Qayerga ko‘chyapsiz?'),
    })[id] || t('Перед подключением', 'Ulanishdan oldin'),
)
const draft = useState('inquiry-draft', () => '')
const details = computed(() =>
  [
    item.value.name,
    canCount.value ? sizeLabel + ' ' + units.value : '',
    option.value,
    id === 6 ? t('Комнат', 'Xonalar') + ' ' + rooms.value : '',
    id === 10 && address.value.trim()
      ? t('Новый адрес', 'Yangi manzil') + ' · ' + address.value.trim()
      : '',
  ]
    .filter(Boolean)
    .join(' · '),
)
function consult() {
  draft.value = details.value
  return navigateTo(localPath('/contact#inquiry'))
}
</script>
<template>
  <div class="inside home-wrap service-page" :class="['model-' + id, { tuning }]" v-if="item">
    <SiteLink class="return-link" :to="back">← {{ t('Каталог услуг', 'Xizmatlar katalogi') }}</SiteLink>
    <div class="workbench">
      <div class="briefing">
        <h1>{{ item.name }}</h1>
        <div class="prose" v-html="item.text" />
      </div>
      <div v-if="tuning" class="speed-face">
        <ServiceDrawing :id="id" />
        <b v-if="speed(item)">{{ speed(item) }} {{ t('Мбит/с', 'Mbit/s') }}</b>
      </div>
      <div v-else-if="id === 3 || id === 6" class="blueprint" aria-hidden="true">
        <svg viewBox="0 0 480 280" fill="none">
          <path
            d="M31 29H449V251H31Z M176 29V97M176 129V166H31M176 166V251M324 29V76M324 112V166H230M324 166H449M324 166V215M324 240V251"
            stroke="#b4d4ff"
            stroke-width="5"
          />
          <path
            d="M176 129a32 32 0 0 0-32-32h32M324 112a36 36 0 0 1 36-36h-36M324 240a25 25 0 0 1-25-25h25"
            stroke="#b4d4ff"
            stroke-width="2"
          />
          <path
            d="M64 199H140V67H271V141H414V213"
            stroke="#ffffff70"
            stroke-width="5"
            stroke-dasharray="5 6"
          />
          <path
            class="trace"
            d="M64 199H140V67H271V141H414V213"
            pathLength="100"
            stroke="#ff675d"
            stroke-width="6"
            fill="none"
            :stroke-dasharray="(id === 3 ? units : rooms * 10) + ' 101'"
          />
          <circle cx="64" cy="199" r="8" fill="white" />
          <circle cx="414" cy="213" r="8" fill="white" />
        </svg>
        <b>{{ id === 3 ? units + t(' м', ' m') : t('Комнат', 'Xonalar') + ' · ' + rooms }}</b>
      </div>
      <div v-else-if="id <= 2" class="screens" aria-hidden="true">
        <div
          class="tv-bank"
          :style="{ '--columns': units === 1 ? 1 : units <= 4 ? 2 : units <= 9 ? 3 : 4 }"
        >
          <div v-for="n in units" :key="n" class="tv-set">
            <img
              v-for="film in 3"
              :key="film"
              :src="'/media/compact/film' + ((n + film + id) % 11) + '.webp'"
              alt=""
              decoding="async"
            />
          </div>
        </div>
        <strong>× {{ units }}</strong>
      </div>
      <div v-else class="hardware">
        <img v-if="id === 5" src="/media/router.webp" alt="" width="400" />
        <ServiceDrawing v-else :id="id" />
      </div>
      <form class="service-cost controls" @submit.prevent="consult">
        <div v-if="tuning" class="gear-selector">
          <SiteLink
            v-for="x in boosts"
            :key="x.id"
            :to="'/service/' + x.id"
            :aria-current="id === x.id ? 'page' : undefined"
            @click="origin?.id === id && (origin.id = x.id)"
          >
            <span>{{ x.name.replace(/^TopGEAR\s*:?\s*/i, '') }}</span><b
              >{{ speed(x) }} {{ t('Мбит/с', 'Mbit/s') }}</b
            ><span>{{ x.price }}</span>
          </SiteLink>
        </div>
        <template v-else>
          <h2>{{ heading }}</h2>
          <div class="unit-picker" v-if="canCount">
            <label
              >{{ sizeLabel }} <b>{{ units }}</b>
              <input type="range" min="1" :max="id === 3 ? 100 : 10" v-model.number="units" />
            </label>
            <output aria-live="polite"
              >{{ t('Итого', 'Jami') }} · {{ subtotal.toLocaleString('ru-RU') }}
              {{ t('сум', 'so‘m') }}</output
            >
          </div>
          <div v-if="choices.length" class="chooser">
            <button
              type="button"
              v-for="x in choices"
              :key="x"
              :aria-pressed="option === x"
              @click="option = option === x ? '' : x"
            >
              {{ x }}
            </button>
          </div>
          <label v-if="id === 6"
            >{{ t('Количество комнат', 'Xonalar soni') }} · {{ rooms
            }}<input type="range" min="1" max="10" v-model.number="rooms"
          /></label>
          <div class="move-to" v-if="id === 10">
            <label
              >{{ t('Новый адрес', 'Yangi manzil')
              }}<input
                v-model="address"
                maxlength="180"
                autocomplete="off"
                :placeholder="t('Улица и дом', 'Ko‘cha va uy')"
            /></label>
            <SiteLink to="/coverage" target="_blank"
              >{{ t('Проверить покрытие', 'Qamrovni tekshirish') }} ↗</SiteLink
            >
          </div>
        </template>
        <div class="work-total">
          <strong>{{ item.price }}</strong><span v-if="canCount">{{
            id === 3
              ? t('за метр', 'har metrga')
              : id === 1
                ? t('за первое устройство', 'birinchi qurilma uchun')
                : t('за устройство', 'har qurilmaga')
          }}</span>
        </div>
        <button type="submit" class="action">{{ t('Перейти к заявке', 'Arizaga o‘tish') }} →</button>
      </form>
    </div>
    <div class="reader">
      <div>
        <h2>{{ t('Перед заявкой', 'Arizadan oldin') }}</h2>
        <p class="prose">{{ note }}</p>
        <SiteLink class="return-link" :to="id === 10 ? '/coverage' : id <= 2 ? '/tv' : '/internet'"
          >{{
            id === 10
              ? t('Зона покрытия', 'Qamrov hududi')
              : id <= 2
                ? t('Телеканалы', 'Telekanallar')
                : t('Скорости и тарифы', 'Tezlik va tariflar')
          }}
          →</SiteLink
        >
      </div>
      <aside v-if="related.length">
        <h2>{{ t('Смежные услуги', 'Boshqa xizmatlar') }}</h2>
        <SiteLink v-for="s in related" :key="s.id" :to="'/service/' + s.id">{{ s.name }} ↗</SiteLink>
      </aside>
    </div>
  </div>
</template>
