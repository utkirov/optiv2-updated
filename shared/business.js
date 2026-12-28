// Стандартный SLA, сум в месяц с НДС. Источник: https://business.optikom.uz/ru
export const businessRates = { megabit: 10000, computer: 50000, backup: 800000 }

export function businessQuote({ speed, computers, backup }) {
  const line = speed * businessRates.megabit
  const support = computers * businessRates.computer
  const reserve = backup ? businessRates.backup : 0
  return { line, support, reserve, total: line + support + reserve }
}
