export function mediaUrl(url) {
  return (url || '').replace(/^http:\/\/admin\.optikom\.uz\//, 'https://admin.optikom.uz/')
}
// Во встроенной копии каталога путь записан без начального слеша.
export function posterUrl(url) {
  return mediaUrl(url).replace(/^media\//, '/media/')
}
