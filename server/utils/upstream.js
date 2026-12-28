// Публичные данные Optikom: кеш, ограничение ожидания и защита от зависшего API.
const FRESH = 45_000 // ответ считается свежим
const RELAXED = 120_000 // для редко меняющихся списков
const USABLE = 3_600_000 // дольше устаревший ответ не показываем
const REQUEST_TIMEOUT = 8_000 // сам запрос может завершиться в фоне
const WAIT_EMPTY = 2_500 // сколько страница ждёт, если есть только встроенная копия
const WAIT_STALE = 800 // сколько ждёт, если есть устаревший ответ
const WAIT_REQUIRED = 6_000 // когда показать взамен нечего
const COOLDOWN = 15_000 // пауза после первого зависания
const MAX_ENTRIES = 256
const MAX_BACKGROUND = 32
const relaxedPaths = new Set(['getEmployeeList', 'getBanners', 'tv/getList', 'getArticleList'])

const cache = new Map()
const pending = new Map()
const slowUntil = new Map()

function start(id, base, path, query, headers) {
  if (pending.has(id)) return pending.get(id)
  const request = $fetch(base + '/web/' + path, { query, headers, timeout: REQUEST_TIMEOUT, retry: 0 })
    .then((res) => {
      slowUntil.delete(base)
      if (Number(res?.code) === 404) throw createError({ statusCode: 404 })
      if (res?.data == null || Number(res.code) >= 400) throw Error('Empty upstream response')
      cache.delete(id)
      if (cache.size >= MAX_ENTRIES) cache.delete(cache.keys().next().value)
      cache.set(id, { data: res.data, time: Date.now() })
      return { data: res.data, source: 'live' }
    })
    .catch((err) => {
      if (err.statusCode === 404 || err.response?.status === 404) {
        cache.delete(id)
        return { data: null, source: 'missing' }
      }
      return null
    })
    .finally(() => pending.delete(id))
  pending.set(id, request)
  return request
}

function within(promise, ms) {
  let timer
  const limit = new Promise((resolve) => (timer = setTimeout(resolve, ms, 'timeout')))
  return Promise.race([promise, limit]).finally(() => clearTimeout(timer))
}

export async function readPublic(event, base, path, query, headers, required = false) {
  const id = JSON.stringify([base, path, query, headers])
  const old = cache.get(id)
  const age = old ? Date.now() - old.time : Infinity
  if (age < FRESH) return { data: old.data, source: 'cache' }

  const saved = age < USABLE ? { data: old.data, source: 'stale' } : { data: null, source: 'fallback' }
  const paused = Date.now() < (slowUntil.get(base) || 0)
  if (paused && !required && !pending.has(id) && pending.size >= MAX_BACKGROUND) return saved

  const request = start(id, base, path, query, headers)
  // На serverless-платформе фоновое обновление должно пережить отправку ответа.
  event.waitUntil?.(request)

  if (age < RELAXED && relaxedPaths.has(path)) return { data: old.data, source: 'cache' }
  if (paused && !required) return saved

  const result = await within(request, required ? WAIT_REQUIRED : saved.data ? WAIT_STALE : WAIT_EMPTY)
  if (result === 'timeout') {
    slowUntil.set(base, Date.now() + COOLDOWN)
    return saved
  }
  return result || saved
}
