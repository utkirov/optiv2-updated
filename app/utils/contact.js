export function formatPhone(value) {
  const digits = value.replace(/\D/g, '').replace(/^998/, '').slice(0, 9)
  if (!digits) return ''
  const groups = [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7)]
  return '+998 ' + groups.filter(Boolean).join(' ')
}

export function sendInquiry(kind, lang, body) {
  return $fetch('/api/request', { method: 'POST', query: { kind, lang }, body, retry: 0 })
}
