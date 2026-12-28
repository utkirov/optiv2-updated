<script setup>
definePageMeta({ validate: (r) => /^[1-9]\d*$/.test(r.params.id) })
const id = Number(useRoute().params.id)
const { t } = useSite()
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
const request = computed(
  () => item.value.name + (canCount.value ? ' · ' + sizeLabel + ' ' + units.value : ''),
)
const boosts = computed(() => data.value.list.filter((x) => [7, 8, 9].includes(x.id)))
const speed = (s) => s.text.match(/\d+(?=\s*(?:Мбит|Mbit))/i)?.[0]
</script>
<template>
  <div :class="['inside home-wrap service-page', 'model-' + id]" v-if="item">
    <SiteLink class="return-link" to="/services#service-list"
      >← {{ t('Каталог услуг', 'Xizmatlar katalogi') }}</SiteLink
    >
    <div class="service-sheet">
      <ServiceDrawing :id="id" />
      <div>
        <span class="folio"
          >{{ t('Услуги', 'Xizmatlar') }} /
          {{ id <= 2 ? 'IPTV' : id >= 7 && id <= 9 ? 'TopGEAR' : t('Сеть', 'Tarmoq') }}</span
        >
        <h1>{{ item.name }}</h1>
        <div class="prose" v-html="item.text" />
      </div>
      <div class="service-cost">
        <div>
          <small>{{ t('Стоимость', 'Narx') }}</small> <b>{{ item.price }}</b>
        </div>
        <div class="unit-picker" v-if="canCount">
          <label
            >{{ sizeLabel }} · {{ units
            }}<input type="range" min="1" :max="id === 3 ? 100 : 10" v-model.number="units"
          /></label>
          <output aria-live="polite"
            >{{ t('Итого', 'Jami') }} · {{ subtotal.toLocaleString('ru-RU') }}
            {{ t('сум', 'so‘m') }}</output
          >
        </div>
        <SiteLink class="action" :to="'/contact?service=' + encodeURIComponent(request) + '#inquiry'"
          >{{ t('Обсудить с оператором', 'Operator bilan bog‘lanish') }} →</SiteLink
        >
      </div>
    </div>
    <section class="stages" v-if="id >= 7 && id <= 9">
      <h2>{{ t('Сравните ускорение', 'Tezliklarni solishtiring') }}</h2>
      <SiteLink
        v-for="x in boosts"
        :key="x.id"
        :to="'/service/' + x.id"
        :aria-current="x.id === id ? 'page' : undefined"
      >
        <span>{{ x.name }}</span><b>{{ speed(x) }} {{ t('Мбит/с', 'Mbit/s') }}</b
        ><i :style="{ width: Number(speed(x)) / 5 + '%' }"></i><span>{{ x.price }} ↗</span>
      </SiteLink>
    </section>
    <div class="reader">
      <div>
        <h2>{{ t('Что уточнить при обращении', 'Murojaat uchun ma’lumot') }}</h2>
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
