<script setup>
import { tariffSpeed } from '#shared/tariffs.js'

const props = defineProps({ plans: { type: Array, required: true } })
const emit = defineEmits(['pick'])
const { t } = useSite()
const answers = ref([])
const questions = computed(() =>
  t(
    [
      ['Сколько человек обычно в сети одновременно?', ['Один или двое', 'Трое или четверо', 'Пять и больше']],
      [
        'Чем чаще всего занимаетесь онлайн?',
        [
          'Переписка, музыка и сайты',
          'Видеозвонки, фильмы и игры',
          'Несколько трансляций 4К и большие файлы',
        ],
      ],
      ['Сколько устройств активно одновременно?', ['До трёх', 'От четырёх до семи', 'Восемь и больше']],
    ],
    [
      ['Bir vaqtda necha kishi internetda bo‘ladi?', ['1–2', '3–4', '5 va undan ko‘p']],
      [
        'Internetdan nima uchun foydalanasiz?',
        [
          'Xabarlar, musiqa, saytlar',
          'Videoaloqa, filmlar va o‘yinlar',
          'Bir nechta 4K video va katta fayllar',
        ],
      ],
      ['Bir vaqtda qancha qurilma ishlaydi?', ['3 tagacha', '4–7 ta', '8 ta va undan ko‘p']],
    ],
  ),
)
const recIndex = computed(() => {
  // Второй вопрос, о задачах в сети, весит вдвое больше.
  const score = answers.value.reduce((sum, answer, i) => sum + answer * (i === 1 ? 2 : 1), 0)
  const target = [1, 1, 2, 3, 3, 4, 4, 4, 5][score]
  return Math.max(
    0,
    props.plans.findIndex((plan) => plan.fullName === 'OptiPrime ' + target),
  )
})
const rec = computed(() => props.plans[recIndex.value])
const reason = computed(
  () =>
    t(
      [
        'Для переписки и повседневных задач можно начать со 100 Мбит/с.',
        'Днём скорость достигает 200 Мбит/с. После 18:00 она снижается до 100 Мбит/с.',
        'Для одновременных звонков и просмотра кино подойдут 200 Мбит/с без вечернего снижения.',
        'Для нескольких активных устройств и крупных загрузок стоит рассмотреть 500 Мбит/с.',
        'Для одновременной загрузки больших файлов и просмотра 4K рассмотрите 1 Гбит/с. Проверьте, поддерживает ли роутер эту скорость.',
      ],
      [
        'Xabarlar va kundalik ishlar uchun 100 Mbit/s dan boshlash mumkin.',
        'Kunduzi 200 Mbit/s, soat 18:00 dan keyin 100 Mbit/s.',
        'Videoqo‘ng‘iroqlar va filmlar uchun doimiy 200 Mbit/s.',
        'Bir nechta qurilma va katta fayllar uchun 500 Mbit/s ni ko‘rib chiqing.',
        '4K video va katta fayllar uchun 1 Gbit/s. Router tezligini tekshiring.',
      ],
    )[recIndex.value],
)
</script>
<template>
  <div class="quiz-steps">
    <div v-if="answers.length < 3" :key="answers.length" class="step">
      <progress :value="answers.length + 1" max="3"></progress>
      <p>{{ answers.length + 1 }} / 3</p>
      <h3>{{ questions[answers.length][0] }}</h3>
      <button class="option" v-for="(v, i) in questions[answers.length][1]" :key="i" @click="answers.push(i)">
        {{ v }}
        <SiteIcon name="chevron-right" />
      </button>
    </div>
    <div v-else-if="rec" class="step">
      <p>{{ t('Рекомендуем', 'Tavsiya qilamiz') }}</p>
      <h3>{{ rec.fullName }} · {{ tariffSpeed(rec, '/') }} {{ t('Мбит/с', 'Mbit/s') }}</h3>
      <p>{{ reason }}</p>
      <p>{{ formatMoney(rec.price) }} {{ t('сум/мес.', 'so‘m/oy') }}</p>
      <button class="btn" @click="emit('pick', recIndex)">
        {{ t('Показать тариф', 'Tarifni ko‘rish') }}
        <SiteIcon name="arrow-right" />
      </button>
    </div>
    <p v-if="answers.length === 3 && !rec">
      {{ t('Выберите тариф вручную', 'Tarifni qo‘lda tanlang') }}
    </p>
    <button v-if="answers.length" class="link back" @click="answers.pop()">
      <SiteIcon name="arrow-left" />
      {{ t('Назад', 'Orqaga') }}
    </button>
  </div>
</template>
