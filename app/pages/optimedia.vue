<script setup>
const { t } = useSite()
useTitle(
  'Optimedia — фильмы и телевидение для абонентов Optikom',
  'Optimedia — Optikom abonentlari uchun filmlar va TV',
)
const { access, busy, failed, denied } = useAccess()
const route = useRoute()
const notice = ref(route.query.access)
const { data } = await useCatalog('home')
const films = computed(() => data.value?.films || [])
const selected = ref(0)
watch(films, (list) => {
  if (!list[selected.value]) selected.value = 0
})
const current = computed(() => films.value[selected.value] || films.value[0])
const rail = ref(null)
const tried = ref(false)
const localFilms = [8464, 9681, 9787, 9790, 9954, 9260, 9253, 9254, 8465, 8236, 3514]
function poster(film, small = false) {
  const id = localFilms.findIndex((n) => film.url === 'https://optimedia.uz/films/' + n)
  if (id < 0) return film.poster?.startsWith('media/') ? '/' + film.poster : film.poster
  return small ? '/media/compact/film' + id + '.webp' : '/media/poster' + id + (id === 10 ? '.jfif' : '.webp')
}
function choose(index) {
  selected.value = (index + films.value.length) % films.value.length
  const row = rail.value
  const card = row.children[selected.value]
  row.scrollTo({
    left: card.offsetLeft - (row.clientWidth - card.offsetWidth) / 2,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
async function open(film) {
  notice.value = ''
  tried.value = true
  await access(false, film)
}
const error = computed(() => notice.value === 'error' || (tried.value && failed.value))
</script>
<template>
  <div class="theatre">
    <section class="screen">
      <div class="home-wrap">
        <div class="stage">
          <div class="intro">
            <h1>
              <img src="/media/optimedia.svg" alt="" width="188" height="34" /><span>{{
                t('Optimedia: фильмы и телеканалы', 'Optimedia: filmlar va telekanallar')
              }}</span>
            </h1>
            <div v-if="current" aria-live="polite">
              <h2 class="now-playing" :class="{ lengthy: current.name?.length > 22 }">
                {{ current.name }}
              </h2>
              <p class="credits">
                <span v-if="current.year">{{ current.year }}</span><span v-if="current.age">{{
                  current.age
                }}</span
                ><span v-if="current.quality">{{ current.quality }}</span>
              </p>
            </div>
            <p class="audience">
              {{ t('Для абонентов в сети Optikom', 'Optikom tarmog‘idagi abonentlar uchun') }}
            </p>
            <div class="ctas">
              <button v-if="current" class="media-access" :disabled="busy" @click="open(current)">
                <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
                  <path fill="currentColor" d="M4 2L18 10L4 18Z" />
                </svg>
                {{ busy ? t('Проверяем…', 'Tekshirilmoqda…') : t('Смотреть', 'Tomosha qilish') }}
              </button>
              <button :disabled="busy" @click="open()">{{ t('Весь каталог', 'Barcha filmlar') }} ↗</button>
            </div>
            <p v-if="!busy && (denied || error || notice === 'network')" role="status" class="media-feedback">
              {{
                error
                  ? t(
                      'Не удалось проверить сеть. Повторите попытку.',
                      'Tarmoqni tekshirib bo‘lmadi. Qayta urinib ko‘ring.',
                    )
                  : t(
                      'Подключитесь к домашней сети Optikom и нажмите ещё раз.',
                      'Optikom uy tarmog‘iga ulanib, qayta bosing.',
                    )
              }}
              <SiteLink to="/internet#plans">{{ t('Тарифы', 'Tariflar') }} →</SiteLink>
            </p>
          </div>
          <div v-if="current" class="art" aria-hidden="true">
            <img
              class="preview"
              v-for="offset in [2, 1]"
              :key="offset"
              :src="poster(films[(selected + offset) % films.length], true)"
              alt=""
            />
            <img class="key-art" :key="current.url" :src="poster(current)" fetchpriority="high" alt="" />
          </div>
        </div>
        <div v-if="films.length > 1" class="picker">
          <div class="controls">
            <h2>{{ t('Ещё в видеоклубе', 'Videoklubda yana') }}</h2>
            <span>{{ String(selected + 1).padStart(2, '0') }} / {{ films.length }}</span>
            <button @click="choose(selected - 1)" :aria-label="t('Предыдущий фильм', 'Oldingi film')">
              ←
            </button>
            <button
              class="next-film"
              @click="choose(selected + 1)"
              :aria-label="t('Следующий фильм', 'Keyingi film')"
            >
              →
            </button>
          </div>
          <div class="shelf" ref="rail">
            <button
              v-for="(film, i) in films"
              :key="film.url"
              :aria-label="film.name"
              :aria-pressed="i === selected"
              @click="choose(i)"
            >
              <img :src="poster(film, true)" loading="lazy" alt="" />
            </button>
          </div>
        </div>
      </div>
    </section>
    <section class="viewing home-wrap">
      <div>
        <h2>{{ t('Как смотреть', 'Qanday ko‘rish mumkin') }}</h2>
        <SiteLink to="/internet#plans">{{ t('Выбрать OptiPrime', 'OptiPrime tanlash') }} →</SiteLink>
      </div>
      <div class="guide">
        <details open>
          <summary>{{ t('Что входит в подписку?', 'Obunaga nimalar kiradi?') }}</summary>
          <p>
            {{
              t(
                'В тарифах OptiPrime есть видеоклуб и телевидение. Выберите фильм выше или посмотрите список каналов.',
                'OptiPrime tariflariga videoklub va TV kiradi. Yuqoridan film tanlang yoki kanallar ro‘yxatini ko‘ring.',
              )
            }}
          </p>
          <SiteLink to="/tv#channels">{{ t('Телеканалы', 'Telekanallar') }} →</SiteLink>
        </details>
        <details>
          <summary>{{ t('Как открыть фильм?', 'Filmni qanday ochaman?') }}</summary>
          <p>
            {{
              t(
                'Подключите устройство к домашней сети Optikom. Выберите постер и нажмите «Смотреть». После проверки сети фильм откроется на optimedia.uz.',
                'Qurilmani Optikom uy tarmog‘iga ulang. Posterni tanlab, «Tomosha qilish» tugmasini bosing. Tarmoq tekshirilgach, film optimedia.uz saytida ochiladi.',
              )
            }}
          </p>
        </details>
        <details>
          <summary>{{ t('Почему каталог не открывается?', 'Nega katalog ochilmayapti?') }}</summary>
          <p>
            {{
              t(
                'Проверьте, не переключился ли телефон на мобильный интернет. Если вы в домашней сети и ошибка повторяется, свяжитесь с поддержкой.',
                'Telefon mobil internetga o‘tmaganini tekshiring. Agar uy tarmog‘ida ham xato takrorlansa, yordam xizmatiga murojaat qiling.',
              )
            }}
          </p>
          <SiteLink to="/contact">{{ t('Связаться с поддержкой', 'Yordam xizmati') }} →</SiteLink>
        </details>
      </div>
    </section>
  </div>
</template>
<style scoped>
.screen {
  overflow: hidden;
  background: radial-gradient(ellipse 47% 57% at 76% 25%, #284264, transparent), #090a11;
  color: #fff;
  padding: clamp(38px, 4vw, 68px) 0 42px;
}
.stage,
.viewing {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 4%;
}
.intro {
  min-width: 0;
}
.intro h1 {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  font-size: 16px;
  letter-spacing: 0;
  font-weight: 490;
  color: #ccd4e8;
  line-height: 1.3;
  margin: 0 0 34px;
}
.intro h1 img {
  width: clamp(145px, 14vw, 210px);
  height: auto;
  filter: brightness(0) invert(1);
}
.now-playing {
  margin: 0;
  line-height: 1.01;
  font-size: clamp(46px, 6.2vw, 92px);
  font-weight: 630;
  letter-spacing: -0.065em;
  overflow-wrap: anywhere;
  text-wrap: balance;
}
.now-playing.lengthy {
  font-size: clamp(30px, 4vw, 57px);
}
.credits,
.ctas,
.controls {
  display: flex;
  align-items: center;
  gap: 14px;
}
.credits {
  color: #e4ebff;
  margin: 20px 0 38px;
  font-weight: 540;
}
.credits span + span {
  border: 1px solid #717584;
  padding: 2px 7px;
  border-radius: var(--r-xs);
  font-size: 14px;
}
.audience,
.media-feedback {
  font-size: 16px;
  color: #ced3e2;
  line-height: 1.5;
  margin: 16px 0;
}
.ctas {
  gap: 24px;
  flex-wrap: wrap;
}
.screen button {
  color: inherit;
  font-size: 16px;
  font-weight: 550;
  cursor: pointer;
  min-height: 44px;
}
.ctas button {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0;
}
.ctas .media-access {
  background: #f8faff;
  border-radius: var(--r-pill);
  color: #101320;
  padding: 0 26px;
  height: 54px;
}
.media-feedback a,
.viewing a {
  color: var(--blue);
  font-weight: 580;
}
.media-feedback a {
  color: white;
  text-decoration: underline;
}
.art {
  height: clamp(330px, 34vw, 504px);
  position: relative;
  isolation: isolate;
}
.art img {
  position: absolute;
  height: 100%;
  aspect-ratio: 2/3;
  object-fit: cover;
  left: 16%;
  border-radius: var(--r-s);
  box-shadow: -14px 8px 44px #0008;
}
.art .preview {
  left: 44%;
  transform: rotate(13deg) scale(0.81);
  opacity: 0.58;
}
.art .preview:nth-child(2) {
  left: 31%;
  transform: rotate(6deg) scale(0.91);
  opacity: 0.85;
}
.art .key-art {
  transform: rotate(-4deg);
}
@media (prefers-reduced-motion: no-preference) {
  .key-art {
    animation: unfold 0.32s ease-out;
  }
}
@keyframes unfold {
  from {
    opacity: 0.5;
    transform: translateX(20px) rotate(0);
  }
}
.picker {
  margin-top: clamp(35px, 4.3vw, 72px);
}
.controls {
  gap: 10px;
}
.controls h2 {
  margin: 0 auto 0 0;
  letter-spacing: -0.04em;
  font-weight: 540;
  font-size: clamp(22px, 2vw, 31px);
}
.controls span {
  margin-right: 12px;
  color: #bbc3db;
  font-variant-numeric: tabular-nums;
}
.controls button {
  border-radius: 50%;
  width: 44px;
  font-size: 22px;
  border: 1px solid #666a77;
}
.controls button:hover,
.ctas .media-access:hover {
  background: #dce7ff;
  color: #111322;
}
.ctas button + button:hover {
  text-decoration: underline;
}
.shelf {
  display: flex;
  overflow: auto;
  position: relative;
  gap: 12px;
  padding: 16px 3px;
  scrollbar-color: #596074 #14151b;
  scrollbar-width: thin;
}
.shelf button {
  flex: 0 0 clamp(108px, calc((100% - 120px) / 11), 140px);
  padding: 3px;
  border: 2px solid transparent;
  border-radius: var(--r-s);
}
.shelf button[aria-pressed='true'] {
  border-color: #fff;
}
.shelf button:hover {
  border-color: #a6ceff;
}
.shelf img {
  display: block;
  width: 100%;
  aspect-ratio: 2/3;
  object-fit: cover;
  border-radius: var(--r-xs);
}
.viewing {
  padding-block: clamp(44px, 7vw, 105px);
  align-items: start;
}
.viewing h2 {
  font-size: clamp(36px, 4.6vw, 68px);
  letter-spacing: -0.06em;
  margin: 0 0 22px;
  line-height: 1.02;
}
.guide details {
  border-bottom: 1px solid var(--line);
  padding: 20px 0;
}
.guide details:first-child {
  padding-top: 0;
}
.guide summary {
  cursor: pointer;
  font-size: clamp(18px, 1.5vw, 23px);
  font-weight: 550;
  letter-spacing: -0.03em;
}
.guide p {
  font-size: 16px;
  color: var(--soft);
  line-height: 1.55;
  margin: 14px 0;
}
@media (max-width: 950px) {
  .now-playing {
    font-size: 5.9vw;
  }
  .art img {
    left: 6%;
  }
  .art .preview {
    left: 36%;
  }
  .art .preview:nth-child(2) {
    left: 22%;
  }
  .ctas {
    gap: 16px;
  }
  .ctas button {
    font-size: 14px;
  }
  .ctas .media-access {
    padding: 0 18px;
  }
}
@media (max-width: 720px) {
  .stage,
  .viewing {
    display: flex;
    flex-direction: column;
    gap: 25px;
  }
  .screen {
    background: radial-gradient(ellipse 77% 34% at 58% 20%, #284264, transparent), #090a11;
    padding: 30px 0 20px;
  }
  .intro {
    text-align: center;
    width: 100%;
  }
  .art {
    order: -1;
    height: clamp(194px, 57vw, 264px);
    width: clamp(275px, 80vw, 375px);
  }
  .art img {
    left: 11%;
  }
  .art .preview {
    left: 42%;
  }
  .art .preview:nth-child(2) {
    left: 27%;
  }
  .intro h1,
  .ctas,
  .credits {
    justify-content: center;
    gap: 12px;
  }
  .intro h1 {
    font-size: 14px;
    margin-bottom: 14px;
  }
  .intro h1 img {
    width: 124px;
  }
  .now-playing {
    font-size: clamp(34px, 9vw, 49px);
  }
  .credits {
    margin: 12px 0;
  }
  .audience {
    font-size: 14px;
    margin: 10px 0;
  }
  .ctas .media-access {
    height: 46px;
  }
  .controls {
    gap: 6px;
  }
  .controls span {
    display: none;
  }
  .controls h2 {
    font-size: 18px;
  }
  .shelf {
    gap: 6px;
  }
  .shelf button {
    flex-basis: 98px;
  }
  .viewing {
    align-items: stretch;
    gap: 34px;
  }
}
</style>
