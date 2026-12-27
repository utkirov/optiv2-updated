export function useMore(data, type) {
  const { locale, t } = useSite()
  const extra = ref([]),
    page = ref(1),
    busy = ref(false),
    error = ref('')
  const rows = computed(() => [...(data.value?.list || []), ...extra.value])
  const more = computed(() => page.value < (data.value?.lastPage || 1))
  let run = 0
  watch(data, async (first) => {
    if (!first?.list || busy.value || page.value < 2) return
    const id = ++run
    busy.value = true
    const last = Math.min(page.value, first.lastPage || 1)
    const updated = []
    try {
      for (let i = 2; i <= last; i++) {
        if (id !== run) return
        const res = await $fetch('/api/catalog', { query: { kind: type.value + i, lang: locale.value } })
        updated.push(...res.list)
      }
      if (id === run) {
        extra.value = updated
        page.value = last
      }
    } catch {
      if (id === run) error.value = t('Не удалось обновить список.', 'Ro‘yxat yangilanmadi.')
    } finally {
      if (id === run) busy.value = false
    }
  })
  watch([type, locale], () => {
    run++
    extra.value = []
    page.value = 1
    busy.value = false
    error.value = ''
  })
  async function load() {
    if (busy.value || !more.value) return
    const id = run
    busy.value = true
    error.value = ''
    try {
      const response = await $fetch('/api/catalog', {
        query: { kind: type.value + (page.value + 1), lang: locale.value },
      })
      if (run === id) {
        extra.value.push(...response.list)
        page.value++
      }
    } catch {
      if (run === id)
        error.value = t('Не удалось загрузить. Повторите попытку.', 'Yuklanmadi. Qayta urinib ko‘ring.')
    } finally {
      if (run === id) busy.value = false
    }
  }
  return { rows, more, busy, error, load }
}
