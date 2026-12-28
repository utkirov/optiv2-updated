export const periods = [1, 3, 6, 12]
export const discounts = [0, 5, 15, 30]

export function tariffPrice(price, months, total = false) {
  const index = periods.indexOf(months)
  if (index < 0) throw new RangeError('Unsupported billing period')
  return Math.round(price * (total ? months : 1) * (1 - discounts[index] / 100))
}

export function tariffName(plan) {
  return 'OptiPrime ' + plan.name
}

export function tariffSpeed(plan, separator = ' / ') {
  return plan.fulltime ? plan.speed : [plan.night_speed, plan.daytime_speed].join(separator)
}
