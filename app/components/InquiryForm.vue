<script setup>
const props = defineProps({ job: Number, title: String, draft: String })
const { t, locale, live } = useSite()
const service = useRoute().query.service
const carried = useState('inquiry-draft', () => '')
const name = ref(''),
  phone = ref(''),
  message = ref(!props.job && typeof service === 'string' ? service.slice(0, 350) + '. ' : ''),
  files = ref([]),
  error = ref(''),
  busy = ref(false),
  result = ref(''),
  trap = ref('')
watch(
  () => props.draft,
  (text) => {
    if (!text) return
    result.value = ''
    message.value = text
  },
)
onMounted(() => {
  if (!props.job && carried.value && !service) message.value = carried.value + '. '
  if (!props.job) carried.value = ''
})
function mask(e) {
  phone.value = formatPhone(e.target.value)
  e.target.value = phone.value
}
async function submit() {
  error.value = ''
  if (busy.value) return
  if (name.value.trim().length < 2 || (!props.job && !message.value.trim())) {
    error.value = t('Проверьте заполненные поля', 'Maydonlarni tekshiring')
    return
  }
  if (
    files.value.length > 5 ||
    files.value.reduce((a, f) => a + f.size, 0) > 10485760 ||
    files.value.some((f) => !/[.](docx?|pdf|png|webp|jpe?g)$/i.test(f.name))
  ) {
    error.value = t(
      'Выберите до 5 файлов PDF, DOC, DOCX, PNG, WebP или JPEG общим размером до 10 МБ.',
      '5 tagacha PDF, DOC, DOCX, PNG, WebP yoki JPEG fayl tanlang. Umumiy hajm 10 MB gacha.',
    )
    return
  }
  if (!live) {
    result.value = [
      props.job ? t('Отклик на вакансию №', 'Vakansiyaga javob №') + props.job : message.value,
      name.value,
      phone.value,
      ...files.value.map((f) => f.name),
    ].join('\n')
    return
  }
  let body = { name: name.value, phone: phone.value, message: message.value, contact_topic: trap.value }
  if (props.job) {
    body = new FormData()
    body.append('name', name.value)
    body.append('phone', phone.value)
    body.append('vacancy_id', props.job)
    body.append('contact_topic', trap.value)
    files.value.forEach((f) => body.append('files', f))
  }
  busy.value = true
  try {
    const response = await sendInquiry(props.job ? 'job' : 'help', locale.value, body)
    result.value = response.message || t('Спасибо! Обращение отправлено.', 'Rahmat! Murojaat yuborildi.')
    name.value = phone.value = message.value = ''
    files.value = []
  } catch (err) {
    error.value =
      err.response?.status === 429
        ? tooManyRequests(t)
        : err.response?.status === 422
          ? t('Проверьте поля формы.', 'Maydonlarni tekshiring.')
          : t(
              'Подтверждение не получено. Уточните статус по телефону +998 78 777 00 01 перед повторной отправкой.',
              'Tasdiq olinmadi. Qayta yuborishdan oldin +998 78 777 00 01 orqali holatni tekshiring.',
            )
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <section class="inquiry surface" id="inquiry">
    <h2>
      {{
        title ||
        (job ? t('Откликнуться', 'Javob berish') : t('Написать в поддержку', 'Yordam xizmatiga yozish'))
      }}
    </h2>
    <form v-if="!result" @submit.prevent="submit">
      <label
        >{{ t('Имя', 'Ism')
        }}<input required minlength="2" maxlength="60" name="name" v-model="name" autocomplete="name"
      /></label>
      <label
        >{{ t('Телефон', 'Telefon')
        }}<input
          required
          type="tel"
          autocomplete="tel"
          name="phone"
          placeholder="+998 90 123 45 67"
          :value="phone"
          @input="mask"
          pattern="[+]998 [0-9]{2} [0-9]{3} [0-9]{2} [0-9]{2}"
      /></label>
      <label v-if="job" class="wide"
        >{{ t('Резюме и вложения до 10 МБ', 'Rezyume va ilovalar 10 MB gacha')
        }}<input
          name="files"
          type="file"
          multiple
          accept=".doc,.docx,.pdf,.png,.jpg,.jpeg,.webp"
          @change="files = Array.from($event.target.files)"
      /></label>
      <label v-else class="wide"
        >{{ t('Сообщение', 'Xabar')
        }}<textarea required maxlength="1500" rows="4" v-model="message"></textarea>
      </label>
      <small class="wide" v-if="live">{{
        t('После отправки данные поступят в Optikom.', 'Yuborilgach, ma’lumotlar Optikomga uzatiladi.')
      }}</small>
      <small class="wide" v-else>{{
        t(
          'Локальный просмотр. Текст и вложения не отправляются.',
          'Mahalliy ko‘rish. Matn va fayllar yuborilmaydi.',
        )
      }}</small>
      <FormGuard v-model="trap" />
      <p role="alert" v-if="error" class="wide">{{ error }}</p>
      <button class="action" :disabled="busy">
        {{ busy ? '…' : live ? t('Отправить', 'Yuborish') : t('Подготовить обращение', 'Matn tayyorlash') }}
      </button>
    </form>
    <div v-if="result" role="status">
      <p style="white-space: pre-wrap">{{ result }}</p>
      <button class="action" v-if="live" @click="result = ''">{{ t('Закрыть', 'Yopish') }}</button>
      <button class="action" v-else @click="result = ''">{{ t('Изменить', 'Tahrirlash') }}</button>
      <a v-if="!live" href="mailto:info@optikom.uz">info@optikom.uz</a>
    </div>
  </section>
</template>
