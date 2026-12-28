export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  if (String(config.public.submitForms) !== 'true')
    throw createError({ statusCode: 403, statusMessage: 'Preview mode' })
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const origin = getHeader(event, 'origin')
  if (
    origin &&
    (origin === 'null' || !URL.canParse(origin) || new URL(origin).host !== getRequestHost(event))
  )
    throw createError({ statusCode: 403 })
  if (Number(getHeader(event, 'content-length')) > 10500000) throw createError({ statusCode: 413 })
  const { kind, lang } = getQuery(event)
  const check = (ok) => {
    if (!ok) throw createError({ statusCode: 422, statusMessage: 'Invalid data' })
  }
  const contact = (name, phone) => {
    check(typeof name === 'string' && name.trim().length >= 2 && name.length <= 60)
    check(typeof phone === 'string' && /^998\d{9}$/.test(phone.replace(/\D/g, '')))
    return {
      name: name.trim(),
      phone: phone.replace(/\D/g, '').replace(/^998(\d{2})(\d{3})(\d{2})(\d{2})$/, '+998($1)-$2-$3-$4'),
    }
  }
  let endpoint = 'postTicket',
    body
  if (kind === 'job') {
    const input = await readFormData(event)
    const data = contact(input.get('name'), input.get('phone'))
    check(/^\d{1,8}$/.test(input.get('vacancy_id')))
    body = new FormData()
    for (const [k, v] of Object.entries(data)) body.append(k, v)
    body.append('vacancy_id', input.get('vacancy_id'))
    const files = input.getAll('files')
    check(files.length <= 5 && files.reduce((a, f) => a + f.size, 0) <= 10 * 1024 * 1024)
    files.forEach((f, i) => {
      check(/\.(pdf|docx?|png|webp|jpe?g)$/i.test(f.name))
      body.append('files', f, f.name)
      if (!i) body.append('file', f, f.name)
    })
    endpoint = 'postVacancy'
  } else {
    const input = await readBody(event)
    check(input && typeof input === 'object')
    body = contact(input.name, input.phone)
    function field(k, max, required = true) {
      const s = input[k]
      check(typeof s === 'string' && s.length <= max && (!required || s.trim()))
      body[k] = s.trim()
    }
    if (kind === 'plan') {
      endpoint = 'send-ticket'
      field('tariff_name', 70)
      check(
        [1, 3, 6, 12].includes(input.period) &&
          Number.isSafeInteger(input.price) &&
          input.price > 0 &&
          /^[0-9 /]{1,15}$/.test(input.daytime_speed),
      )
      // Validate the quoted price against the operator immediately before submitting.
      if (String(config.liveCatalog) === 'true') {
        const response = await $fetch(config.apiBase + '/web/new/tariffs', {
          headers: { lang: lang === 'uz' ? 'uz' : 'ru' },
          timeout: 6000,
          retry: 0,
        }).catch(() => null)
        const plans = response?.data?.list?.find((group) => group.name === 'OptiPrime')?.tariffs
        if (!Array.isArray(plans)) throw createError({ statusCode: 503 })
        const plan = plans.find((item) => 'OptiPrime ' + item.name === body.tariff_name)
        const discount = { 1: 0, 3: 0.05, 6: 0.15, 12: 0.3 }[input.period]
        const speed = plan?.fulltime ? plan.speed : plan?.night_speed + ' / ' + plan?.daytime_speed
        if (
          !plan ||
          Math.round(plan.price * (1 - discount)) !== input.price ||
          speed !== input.daytime_speed
        )
          throw createError({ statusCode: 409, statusMessage: 'Tariff changed' })
      }
      Object.assign(body, {
        price: input.price,
        period: input.period,
        daytime_speed: input.daytime_speed,
      })
    } else if (kind === 'address') {
      field('street', 100)
      field('district', 100)
      field('house', 15)
      field('flat', 15)
      body.tariff_id = ''
      if (input.tariff_name) {
        field('tariff_name', 70)
        check([1, 3, 6, 12].includes(input.period))
        body.period = input.period
      }
    } else {
      check(kind === 'help')
      field('message', 1500)
      body.tariff_id = null
    }
  }
  try {
    const result = await $fetch(config.apiBase + '/web/' + endpoint, {
      method: 'POST',
      redirect: 'error',
      body,
      headers: { lang: lang === 'uz' ? 'uz' : 'ru' },
      retry: 0,
      timeout: 15000,
    })
    if (
      !result ||
      typeof result !== 'object' ||
      result.success === false ||
      result.status === false ||
      result.error ||
      result.errors ||
      (result.code != null && !(Number(result.code) >= 200 && Number(result.code) < 300)) ||
      !(
        result.code != null ||
        result.success === true ||
        result.status === true ||
        result.status === 'success'
      )
    )
      throw Error()
    return { ok: true, message: typeof result.message === 'string' ? result.message.slice(0, 400) : '' }
  } catch {
    throw createError({ statusCode: 502, statusMessage: 'Request failed' })
  }
})
