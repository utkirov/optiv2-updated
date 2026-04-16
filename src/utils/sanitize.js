/**
 * Удаляет потенциально опасные теги и атрибуты из HTML строки.
 * Использует нативный DOMParser — без внешних зависимостей.
 */
export function sanitizeHtml(html) {
  if (!html) return ''
  const doc = new DOMParser().parseFromString(html, 'text/html')
  // Удаляем опасные теги целиком
  doc.querySelectorAll('script, style, iframe, object, embed, form').forEach(el => el.remove())
  // Удаляем on* атрибуты и javascript: href
  doc.querySelectorAll('*').forEach(el => {
    Array.from(el.attributes).forEach(attr => {
      if (
        attr.name.startsWith('on') ||
        (attr.name === 'href' && attr.value.toLowerCase().startsWith('javascript:')) ||
        (attr.name === 'src' && attr.value.toLowerCase().startsWith('javascript:'))
      ) {
        el.removeAttribute(attr.name)
      }
    })
  })
  return doc.body.innerHTML
}
