// Админка отдаёт ссылки на картинки по http и с двойным слешем —
// на https-сайте браузер такие блокирует как смешанный контент.
export function secureUrl(url) {
  if (!url) return url;
  return url.replace(/^http:\/\//, 'https://').replace(/([^:])\/{2,}/g, '$1/');
}
