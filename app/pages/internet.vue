<script setup>
const { t } = useSite()
useTitle('Домашний интернет в Ташкенте — тарифы и цены', 'Toshkentda uy interneti — tariflar va narxlar')
const { data } = await useCatalog('home')
</script>
<template>
  <div>
    <div class="inside home-wrap broadband">
      <BannerStrip page="internet" />
      <div class="broadband-title">
        <div>
          <h1>{{ t('Домашний интернет', 'Uy interneti') }}</h1>
          <p>
            {{
              t(
                'До 1 Гбит/с по оптоволокну, ТВ и видеоклуб в одном тарифе.',
                '1 Gbit/s gacha optik internet, TV va videoklub bitta tarifda.',
              )
            }}
          </p>
          <a href="#plans" class="action">{{ t('Выбрать тариф', 'Tarif tanlash') }}</a>
        </div>
        <svg
          class="fibre"
          aria-hidden="true"
          viewBox="0 0 460 240"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <g stroke="var(--blue)" stroke-width="1.6">
            <path
              v-for="i in 15"
              :key="i"
              :d="
                'M0 ' +
                (104 + i * 2) +
                ' C150 ' +
                (102 + i * 2) +
                ' 147 ' +
                i * 15 +
                ' 275 ' +
                i * 15 +
                ' S395 ' +
                (104 + i * 2) +
                ' 460 ' +
                (104 + i * 2)
              "
              :opacity="0.18 + i * 0.04"
            />
          </g>
          <path d="M0 120H460" stroke="var(--accent)" stroke-width="3" />
          <g fill="var(--bg)" stroke="var(--ink)" stroke-width="3">
            <path d="M40 103h65v34H40z M105 109h26v22h-26zM15 112h25v16H15z M72 103V93h28v10" />
            <path d="M420 103h-65v34h65z M355 109h-26v22h26zM445 112h-25v16h25z" />
          </g>
          <path
            d="M48 110v20m8-20v20m8-20v20m332-20v20m8-20v20m8-20v20"
            stroke="var(--blue)"
            stroke-width="3"
          />
          <circle cx="230" cy="120" r="7" fill="var(--accent)" stroke="var(--bg)" stroke-width="2" />
        </svg>
      </div>
    </div>
    <HomeLanding v-if="data" :catalog="data" plans-only />
    <div class="inside home-wrap broadband">
      <section>
        <h2>{{ t('Почему Optikom', 'Nega Optikom') }}</h2>
        <div class="reasons">
          <article class="reason" v-for="key in ['first', 'second', 'third', 'fourth']" :key="key">
            <h3>{{ $t('internet.additions.' + key + '.title') }}</h3>
            <p>
              {{
                key === 'third'
                  ? t(
                      'Резервное питание для роутера можно приобрести отдельно.',
                      'Router uchun zaxira quvvatini alohida xarid qilish mumkin.',
                    )
                  : $t('internet.additions.' + key + '.body')
              }}
            </p>
          </article>
        </div>
      </section>
      <section class="fiber-guide">
        <div>
          <h2>{{ t('Как сигнал доходит до дома', 'Signal uyga qanday yetadi') }}</h2>
          <p>
            {{
              t(
                'При GPON оптическая линия идёт до терминала в квартире. В сетях FTTx точка перехода на другой кабель зависит от схемы дома. Технологию для вашего адреса уточнит оператор.',
                'GPON orqali optik liniya xonadondagi terminalga yetadi. FTTx tarmog‘ida kabel turi uyning ulanish sxemasiga bog‘liq. Manzilingizdagi texnologiyani operator aniqlaydi.',
              )
            }}
          </p>
          <SiteLink class="return-link" to="/coverage"
            >{{ t('Уточнить подключение', 'Ulanishni tekshirish') }} ↗</SiteLink
          >
        </div>
        <div class="signal">
          <b>GPON</b><i></i><b>Wi-Fi</b>
          <p>
            {{
              t(
                'Для проверки скорости подключите компьютер к роутеру кабелем. На Wi-Fi влияют стены, расстояние и другие сети.',
                'Tezlikni tekshirish uchun kompyuterni routerga kabel orqali ulang. Devorlar, masofa va boshqa tarmoqlar Wi-Fi tezligiga ta’sir qiladi.',
              )
            }}
          </p>
        </div>
      </section>
      <ServiceLinks brief />
      <section>
        <h2>{{ $t('internet.connect.title') }}</h2>
        <ol class="steps">
          <li v-for="key in ['first', 'second', 'third']" :key="key">
            <h3>{{ $t('internet.connect.steps.' + key + '.title') }}</h3>
            <p>
              {{
                key === 'second'
                  ? t(
                      'Согласуйте с оператором дату и стоимость работ.',
                      'Operator bilan ish vaqti va narxini kelishib oling.',
                    )
                  : $t('internet.connect.steps.' + key + '.body')
              }}
            </p>
          </li>
        </ol>
      </section>
      <InquiryForm />
    </div>
  </div>
</template>
