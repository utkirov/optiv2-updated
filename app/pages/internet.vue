<script setup>
const { t } = useSite()
const { data } = await useCatalog('home')
useTitle(
  'Домашний интернет в Ташкенте — тарифы и цены',
  'Toshkentda uy interneti — tariflar va narxlar',
  null,
  data,
)
const entry = computed(
  () =>
    (data.value?.plans || [])
      .filter((p) => Number(p.price) > 0 && Number(p.speed) > 0)
      .sort((a, b) => Number(a.price) - Number(b.price))[0],
)
const topSpeed = computed(() => Math.max(...(data.value?.plans || []).map((p) => Number(p.speed) || 0)))
const strands = Array.from({ length: 76 }, (_, i) => {
  const v = i / 75
  const x = Math.round(64 + 218 * v + ((i * 79) % 157) + 62 * Math.sin(i * 1.6))
  const y = Math.round(54 + v * 423 + Math.sin(i * 13) * 31)
  return {
    x,
    y,
    line: 'M940 ' + (60 + v * 186) + ' C565 ' + (650 + v * 96) + ' 557 ' + (y - 96) + ' ' + x + ' ' + y,
    hot: i % 13 === 1,
    radius: 1.4 + (i % 5) * 0.65,
  }
})
</script>
<template>
  <div>
    <section class="lightline">
      <div class="home-wrap">
        <svg class="strand-art" viewBox="0 0 900 560" aria-hidden="true" fill="none">
          <defs>
            <linearGradient id="glass">
              <stop stop-color="#eeffff" />
              <stop offset=".27" stop-color="#67cdff" />
              <stop offset=".7" stop-color="#5357f5" />
              <stop offset="1" stop-color="#a2cdff" />
            </linearGradient>
            <radialGradient id="flare">
              <stop stop-color="white" />
              <stop offset=".22" stop-color="#80eaff" stop-opacity=".8" />
              <stop offset="1" stop-color="#1353ff" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="spark">
              <stop stop-color="white" />
              <stop offset=".17" stop-color="#ff807a" />
              <stop offset="1" stop-color="#eb2850" stop-opacity="0" />
            </radialGradient>
          </defs>
          <g v-for="(f, i) in strands" :key="i">
            <path
              :d="f.line"
              :stroke="f.hot ? '#ff786d' : 'url(#glass)'"
              :stroke-width="f.radius * 0.55"
              :opacity="0.32 + (i % 7) * 0.1"
            />
            <path
              v-if="i % 7 === 0"
              class="pulse"
              :d="f.line"
              stroke="white"
              stroke-width="2"
              pathLength="100"
              stroke-dasharray="4 105"
              :style="{ animationDelay: i * 14 + 'ms' }"
            />
            <circle :cx="f.x" :cy="f.y" :r="f.radius * 8" :fill="f.hot ? 'url(#spark)' : 'url(#flare)'" />
            <circle :cx="f.x" :cy="f.y" :r="f.radius * 0.84" fill="#fff" />
          </g>
        </svg>
        <div class="offer">
          <p class="place">
            {{ t('Ташкент', 'Toshkent') }} <span>/</span> GPON / FTTx
            <template v-if="topSpeed > 0"
              ><span>/</span>{{ t('до ' + topSpeed + ' Мбит/с', topSpeed + ' Mbit/s gacha') }}</template
            >
          </p>
          <h1>{{ t('Домашний интернет в Ташкенте', 'Toshkentda uy interneti') }}</h1>
          <p class="rate" v-if="entry">
            {{
              t(
                'До ' + topSpeed.toLocaleString('ru-RU') + ' Мбит/с',
                topSpeed.toLocaleString('ru-RU') + ' Mbit/s gacha',
              )
            }}
            ·
            {{
              t(
                'от ' + Number(entry.price).toLocaleString('ru-RU') + ' сум/мес.',
                'oyiga ' + Number(entry.price).toLocaleString('ru-RU') + ' so‘mdan',
              )
            }}
          </p>
          <p>
            {{
              t(
                'Телевидение и видеоклуб входят в OptiPrime.',
                'Televideniye va videoklub OptiPrime tarkibida.',
              )
            }}
          </p>
          <div class="go">
            <a href="#plans">{{ t('Выбрать тариф', 'Tarif tanlash') }} ↓</a>
            <SiteLink to="/coverage">{{ t('Проверить адрес', 'Manzilni tekshirish') }} →</SiteLink>
          </div>
        </div>
      </div>
    </section>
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
      <BannerStrip page="internet" />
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

<style scoped>
.lightline {
  background:
    radial-gradient(ellipse 48% 80% at 89% 69%, #2746d4, transparent 75%),
    linear-gradient(110deg, #080f24 20%, #101b49 80%, #141d57);
  color: #fff;
  overflow: hidden;
}
.lightline .home-wrap {
  position: relative;
}
.offer {
  position: relative;
  padding: clamp(48px, 5vw, 82px) 0;
}
.offer p {
  font-size: clamp(15px, 1.22vw, 19px);
  line-height: 1.5;
  color: #d4defd;
  margin: 6px 0;
}
.offer .place {
  font-size: 14px;
  letter-spacing: 0.05em;
  font-weight: 550;
  margin: 0;
}
.place span {
  padding: 0 10px;
  color: #91bfff;
}
.offer h1 {
  font-size: clamp(56px, 7.65vw, 116px);
  line-height: 0.94;
  letter-spacing: -0.069em;
  font-weight: 640;
  margin: 24px 0 30px;
  color: white;
}
.offer h1 span {
  color: #ff575b;
}
.offer .rate {
  font-size: clamp(18px, 1.8vw, 27px);
  letter-spacing: -0.035em;
  color: white;
  font-weight: 540;
}
.strand-art {
  position: absolute;
  top: 0;
  left: 45%;
  width: 76%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
.go {
  display: flex;
  align-items: center;
  gap: 26px;
  margin-top: 32px;
}
.go a {
  font-weight: 580;
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  font-size: 16px;
  color: white;
}
.go a:first-child {
  background: white;
  color: #111936;
  padding: 0 26px;
  border-radius: var(--r-pill);
  min-height: 56px;
}
.go a:first-child:hover {
  background: #d9f4ff;
}
.go a + a:hover {
  text-decoration: underline;
  text-underline-offset: 5px;
}
.pulse {
  stroke-dashoffset: 6;
}
@media (prefers-reduced-motion: no-preference) {
  .pulse {
    animation: signal-ray 1.2s ease-out backwards;
  }
}
@keyframes signal-ray {
  from {
    stroke-dashoffset: -100;
  }
  to {
    stroke-dashoffset: 6;
  }
}
@media (max-width: 820px) {
  .strand-art {
    left: 53%;
    width: 93%;
  }
  .go {
    gap: 16px;
  }
}
@media (max-width: 680px) {
  .lightline {
    background: radial-gradient(ellipse 65% 35% at 80% 93%, #2746d4, transparent), #0c1536;
  }
  .offer {
    padding: 32px 0 clamp(140px, 41vw, 215px);
  }
  .offer h1 {
    font-size: clamp(48px, 15vw, 80px);
    margin: 20px 0;
  }
  .offer .rate {
    font-size: clamp(16px, 4.9vw, 23px);
  }
  .offer .place {
    font-size: clamp(11px, 3.2vw, 14px);
    letter-spacing: 0;
  }
  .place span {
    padding: 0 4px;
  }
  .go {
    margin-top: 16px;
    gap: 14px;
    flex-wrap: wrap;
  }
  .go a,
  .go a:first-child {
    font-size: clamp(13px, 3.6vw, 16px);
    min-height: 46px;
  }
  .go a:first-child {
    padding: 0 14px;
  }
  .strand-art {
    left: 6%;
    width: 108%;
    top: auto;
    bottom: -16vw;
    height: auto;
    transform: rotate(-13deg);
  }
}
</style>
