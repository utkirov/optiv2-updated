export function formatPhone(value) {
  const digits = value.replace(/\D/g, '').replace(/^998/, '').slice(0, 9)
  if (!digits) return ''
  const groups = [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7)]
  return '+998 ' + groups.filter(Boolean).join(' ')
}

// API недоступен — это временная ошибка 503, а не удалённая страница.
export function catalogError(error) {
  return createError({ statusCode: error?.statusCode === 503 ? 503 : 404 })
}

export function tooManyRequests(t) {
  return t(
    'Слишком много заявок подряд. Подождите несколько минут или позвоните +998 78 777 00 01.',
    'Ketma-ket juda ko‘p ariza yuborildi. Bir necha daqiqa kuting yoki +998 78 777 00 01 raqamiga qo‘ng‘iroq qiling.',
  )
}

export function trackEvent(name, params = {}) {
  if (!import.meta.client || !window.gtag) return
  window.gtag('event', name, { ...params, send_to: useRuntimeConfig().public.gaId })
}

export async function sendInquiry(kind, lang, body) {
  const result = await $fetch('/api/request', { method: 'POST', query: { kind, lang }, body, retry: 0 })
  // form_submit GA4 отправляет сам при любом нажатии, generate_lead означает принятую заявку.
  if (result?.ok) trackEvent('generate_lead', { form_kind: kind })
  return result
}
