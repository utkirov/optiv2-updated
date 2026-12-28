export function useSite() {
  const { locale, t: translate, setLocale } = useI18n()
  const uz = computed(() => +(locale.value === 'uz'))
  const t = (ru, other) => (uz.value ? other : ru)
  const live = String(useRuntimeConfig().public.submitForms) === 'true'
  function localPath(path) {
    if (
      !path ||
      !path.startsWith('/') ||
      path.startsWith('//') ||
      !uz.value ||
      /^\/uz(?:\/|$)/.test(path)
    )
      return path
    return path === '/' ? '/uz' : '/uz' + path
  }
  return { locale, uz, t, translate, setLocale, live, localPath }
}
export function useCatalog(kind) {
  const { locale } = useI18n()
  const query = computed(() => ({ kind: toValue(kind), lang: locale.value }))
  const result = useFetch('/api/catalog', {
    query,
    key: computed(() => 'catalog-' + query.value.kind + '-' + locale.value),
  })
  let timer,
    last = Date.now()
  const refresh = async () => {
    if (document.hidden || Date.now() - last < 45000 || result.status.value === 'pending') return
    last = Date.now()
    const current = query.value
    const previous = result.data.value
    await result.refresh({ dedupe: 'defer' })
    if (current !== query.value || !result.error.value) return
    if (result.error.value.statusCode === 404) {
      showError({ statusCode: 404 })
    } else if (previous) result.data.value = previous
  }
  onMounted(() => {
    timer = setInterval(refresh, 60000)
    document.addEventListener('visibilitychange', refresh)
  })
  onBeforeUnmount(() => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', refresh)
  })
  return result
}
export function useAccess() {
  const url = useRuntimeConfig().public.checkUrl
  const { localPath } = useSite()
  const failed = useState('networkFailure', () => false)
  const busy = ref(false)
  const access = async (cabinet = false, film) => {
    if (busy.value) return
    busy.value = true
    failed.value = false
    let granted = false
    try {
      const response = await $fetch(url, { timeout: 4500, retry: 0 })
      granted = response?.data?.optiMan === true
    } catch {
      failed.value = true
    } finally {
      busy.value = false
    }
    if (!granted) return navigateTo(localPath(cabinet ? '/optimanCabinet' : '/optiman'))
    const video = /^https:\/\/optimedia\.uz\//.test(film?.url) ? film.url : 'https://optimedia.uz/'
    return navigateTo(cabinet ? 'https://cabinet.optikom.uz/' : video, { external: true })
  }
  return { access, busy, failed }
}
