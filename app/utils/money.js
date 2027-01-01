const format = new Intl.NumberFormat('ru')
export function formatMoney(value) {
  return format.format(Math.round(value))
}
