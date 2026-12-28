<script setup>
const { t } = useSite()
useTitle('Домашний интернет в Ташкенте — тарифы и цены', 'Toshkentda uy interneti — tariflar va narxlar')
const { data } = await useCatalog('home')
</script>
<template>
  <div>
    <div class="inside home-wrap broadband">
      <BannerStrip page="internet" />
      <div class="feature product-stage">
        <div class="frequency" aria-hidden="true">
          <i v-for="n in 9" :key="n" :style="{ '--n': n }"></i>
        </div>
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
        <NuxtImg src="/media/router.webp" width="680" alt="Wi-Fi" />
      </div>
      <section>
        <h2>{{ t('Почему Optikom', 'Nega Optikom') }}</h2>
        <div class="tiles">
          <article class="surface" v-for="key in ['first', 'second', 'third', 'fourth']" :key="key">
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
    </div>
    <HomeLanding v-if="data" :catalog="data" plans-only />
    <div class="inside home-wrap broadband">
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
