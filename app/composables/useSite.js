export function useSite() {
  const { locale, t: translate, setLocale } = useI18n()
  const uz = computed(() => +(locale.value === 'uz'))
  const t = (ru, other) => (uz.value ? other : ru)
  const live = String(useRuntimeConfig().public.submitForms) === 'true'
  function localPath(path) {
    if (!path || !path.startsWith('/') || path.startsWith('//') || !uz.value || /^\/uz(?:\/|$)/.test(path))
      return path
    return path === '/' ? '/uz' : '/uz' + path
  }
  return { locale, uz, t, translate, setLocale, live, localPath }
}
// Keep only public responses for fast back/forward navigation in the same tab.
const recent = import.meta.client ? new Map() : null
const inflight = import.meta.client ? new Map() : null
function remember(id, value) {
  if (recent.size >= 48) recent.delete(recent.keys().next().value)
  recent.set(id, { at: Date.now(), value })
}
export function warmCatalog(path, lang) {
  if (!recent || navigator.connection?.saveData) return
  const [clean, qs] = path.split(/[?#]/)
  const params = new URLSearchParams(qs)
  const detail = clean.match(/^\/(article\/show|vacancyDetail)\/(\d+)/)
  let kind = {
    '/tv': 'tv',
    '/services': 'services',
    '/article': 'promo',
    '/about': 'team',
    '/vacancy': 'vacancy',
    '/coverage': 'home',
    '/internet': 'home',
    '/optimedia': 'home',
    '/': 'home',
  }[clean]
  if (clean === '/article' && params.get('type') === 'news') kind = 'news'
  if (clean.startsWith('/service/')) kind = 'services'
  if (detail) kind = (detail[1] === 'vacancyDetail' ? 'job' : 'story') + detail[2]
  if (['tv', 'news', 'promo'].includes(kind) && Number(params.get('page')) > 1)
    kind += Number(params.get('page'))
  if (typeof kind !== 'string') return
  const id = 'catalog-' + kind + '-' + lang
  const prev = recent.get(id)
  if (prev && Date.now() - prev.at < 30000) return
  if (inflight.has(id)) return
  const promise = $fetch('/api/catalog', { query: { kind, lang }, retry: 0 })
  inflight.set(id, promise)
  promise
    .then((value) => {
      if (!recent.has(id) || recent.get(id) === prev) remember(id, value)
    })
    .catch(() => {})
    .finally(() => inflight.delete(id))
}
export function useCatalog(kind) {
  const { locale } = useI18n()
  const query = computed(() => ({ kind: toValue(kind), lang: locale.value }))
  const key = computed(() => 'catalog-' + query.value.kind + '-' + locale.value)
  const result = useFetch('/api/catalog', {
    ...(import.meta.client
      ? { $fetch: (url, options) => inflight.get(key.value) || $fetch(url, options) }
      : {}),
    query,
    key,
    deep: false,
    // SSR still includes these lists. Client navigation can paint the page before they arrive.
    lazy:
      String(toValue(kind)).startsWith('banner') || ['vacancy', 'team', 'packages'].includes(toValue(kind)),
    getCachedData(id, app, ctx) {
      if (app.isHydrating) return app.payload.data[id]
      if (ctx.cause !== 'initial') return
      const entry = recent?.get(id)
      if (entry && Date.now() - entry.at < 30000) return entry.value
    },
  })
  if (recent)
    watch(
      result.data,
      (value) => {
        if (!value || recent.get(key.value)?.value === value) return
        remember(key.value, value)
      },
      { immediate: true },
    )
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
  const route = useRoute()
  const denied = ref(false)
  const failed = useState('networkFailure', () => false)
  const busy = ref(false)
  const access = async (cabinet = false, film) => {
    if (busy.value) return
    const origin = route.path
    denied.value = false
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
    if (route.path !== origin) return
    if (!granted) {
      if (cabinet) return navigateTo(localPath('/optimanCabinet'))
      if (origin === localPath('/optimedia')) {
        denied.value = !failed.value
        return
      }
      return navigateTo(localPath('/optimedia') + (failed.value ? '?access=error' : '?access=network'))
    }
    const video = /^https:\/\/optimedia\.uz\//.test(film?.url) ? film.url : 'https://optimedia.uz/'
    return navigateTo(cabinet ? 'https://cabinet.optikom.uz/' : video, { external: true })
  }
  return { access, busy, failed, denied }
}
