<script setup>
const { locale, uz, t } = useSite()
const { access } = useAccess()
const menu = ref(false)
const burger = ref(null)
const menuPanel = ref(null)
function cycleMenu(event) {
  if (!menu.value) return
  const links = [...menuPanel.value.querySelectorAll('a,button')].filter((el) => el.getClientRects().length)
  const controls = [burger.value, ...links]
  const i = controls.indexOf(document.activeElement)
  if (i < 0) return
  event.preventDefault()
  controls[(i + (event.shiftKey ? -1 : 1) + controls.length) % controls.length].focus()
}
function resizeMenu() {
  if (menu.value && !burger.value?.offsetWidth) dismiss()
}
onMounted(() => window.addEventListener('resize', resizeMenu))
onBeforeUnmount(() => window.removeEventListener('resize', resizeMenu))
const activeRoute = useRoute()
const content = ref(null)
watch(
  () => activeRoute.path,
  (_, previous, onCleanup) => {
    dismiss()
    if (
      !import.meta.client ||
      !previous ||
      activeRoute.hash ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const animations = []
    const frame = requestAnimationFrame(() => {
      const main = content.value
      if (!main?.animate) return
      const easing = 'cubic-bezier(.2,.72,.24,1)'
      animations.push(
        main.animate([{ opacity: 0.74 }, { opacity: 1 }], { id: 'page-enter', duration: 210, easing }),
      )
      const title = main.querySelector('h1')
      if (title)
        animations.push(
          title.animate([{ translate: '0 12px' }, { translate: '0 0' }], {
            id: 'page-heading',
            duration: 310,
            easing,
          }),
        )
    })
    onCleanup(() => {
      cancelAnimationFrame(frame)
      animations.forEach((a) => a.cancel())
    })
  },
  { flush: 'post' },
)
function closeMenu() {
  if (menu.value) {
    dismiss()
    burger.value?.focus()
  }
}
const color = useColorMode()
const dark = computed(() => color.preference === 'dark')
function changeTheme() {
  color.preference = dark.value ? 'light' : 'dark'
}
const languageLink = computed(() => {
  const target = activeRoute.path.replace(/^\/uz(?=\/|$)/, '') || '/'
  const path = uz.value ? target : target === '/' ? '/uz' : '/uz' + target
  return path + (activeRoute.fullPath.slice(activeRoute.path.length) || '')
})
function dismiss() {
  menu.value = false
}
const O = '/',
  B = '/corporate'
const top = [
  ['Для дома', 'Uy uchun', '/'],
  ['Для офиса', 'Ofis uchun', '/corporate'],
  ['Зона покрытия', 'Qamrov hududi', '/coverage'],
  ['О нас', 'Biz haqimizda', O + 'about'],
  ['Контакты', 'Kontaktlar', O + 'contact'],
  ['Вакансии', 'Vakansiyalar', O + 'vacancy'],
  ['Speedtest', 'Speedtest', 'https://optikom.speedtestcustom.com/'],
]
const cols = [
  [
    ['Услуги для дома', 'Uy uchun'],
    ['Интернет', 'Internet', '/internet'],
    top[2],
    ['Телевидение', 'Televideniye', O + 'tv'],
    ['Optimedia', 'Optimedia', '/optimedia'],
    ['Телефония', 'Telefoniya', O + 'services'],
    ['Видеонаблюдение', 'Videokuzatuv', O + 'article/show/51-tapo'],
    ['Умный дом', 'Aqlli uy', O + 'home'],
  ],
  [
    ['О компании', 'Kompaniya'],
    top[3],
    top[4],
    ['Акции и новости', 'Aksiyalar va yangiliklar', O + 'article'],
    ['Публичная оферта', 'Ommaviy oferta', O + 'documents'],
    top[5],
  ],
  [
    top[1],
    ['Интернет', 'Internet', B + '#office'],
    ['Телефония', 'Telefoniya', B + '#telephony'],
    ['Видеонаблюдение', 'Videokuzatuv', B + '#video'],
  ],
]
</script>
<template>
  <div id="app" @click="dismiss" @keydown.esc="closeMenu">
    <a class="skip-link" href="#content">{{ t('К содержимому', 'Mazmunga o‘tish') }}</a>
    <div class="strip">
      <div class="home-wrap line">
        <SiteLink v-for="item in top" :key="item[0]" :to="item[2]">{{ item[uz] }}</SiteLink>
        <SiteLink class="hot" to="tel:+998787770001">+998 78 777 00 01</SiteLink
        ><span>{{ t('Поддержка', 'Yordam') }} 24/7</span>
      </div>
    </div>
    <header @keydown.tab="cycleMenu">
      <div class="home-wrap line">
        <SiteLink class="brand" to="/"
          ><img src="/media/optikom.svg" alt="Optikom" width="180" height="52"
        /></SiteLink>
        <nav ref="menuPanel" :aria-label="t('Навигация', 'Navigatsiya')" :class="{ shown: menu }" id="menu">
          <SiteLink to="/internet">{{ t('Интернет', 'Internet') }}</SiteLink>
          <SiteLink to="/tv">{{ t('Телевидение', 'Televideniye') }}</SiteLink>
          <SiteLink to="/optimedia">Optimedia</SiteLink>
          <SiteLink to="/article">{{ t('Акции и новости', 'Aksiyalar va yangiliklar') }}</SiteLink>
          <SiteLink to="/services">{{ t('Услуги', 'Xizmatlar') }}</SiteLink>
          <SiteLink class="smallNav" v-for="item in top" :key="item[0]" :to="item[2]">{{
            item[uz]
          }}</SiteLink>
          <SiteLink class="smallNav" to="tel:+998787770001">+998 78 777 00 01</SiteLink>
        </nav>
        <div class="tools">
          <button
            @click="changeTheme"
            :aria-label="dark ? t('Светлая тема', 'Yorug‘ mavzu') : t('Тёмная тема', 'Tungi mavzu')"
            class="theme"
          >
            <svg viewBox="0 0 24 24">
              <path v-if="!dark" d="M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z" />
              <g v-else>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2" />
              </g>
            </svg>
          </button>
          <a
            :href="languageLink"
            class="lang"
            :aria-label="t('RU — переключить на узбекский', 'UZ — rus tiliga o‘tish')"
          >
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <ellipse cx="12" cy="12" rx="4.6" ry="10" />
              <path d="M2 12h20" /></svg
            >{{ locale.toUpperCase() }}
          </a>
          <SiteLink
            class="cab"
            external
            to="/optimanCabinet"
            @click.prevent="access(true)"
            :aria-label="t('Личный кабинет', 'Shaxsiy kabinet')"
            ><svg viewBox="0 0 24 24">
              <circle cx="12" cy="7" r="5" />
              <path d="M4 21a8 8 0 0 1 16 0" /></svg
            ><span>{{ t('Личный кабинет', 'Shaxsiy kabinet') }}</span></SiteLink
          >
          <button
            class="burger"
            ref="burger"
            @click.stop="menu = !menu"
            aria-controls="menu"
            :aria-expanded="String(menu)"
            :aria-label="menu ? t('Закрыть меню', 'Menyuni yopish') : t('Меню', 'Menyu')"
          >
            <svg viewBox="0 0 24 24">
              <path :d="menu ? 'M4 4l16 16M4 20L20 4' : 'M2 5h20M2 12h20M2 19h20'" />
            </svg>
          </button>
        </div>
      </div>
    </header>
    <main ref="content" id="content" tabindex="-1"><slot /></main>
    <footer>
      <div class="home-wrap">
        <div class="columns">
          <div>
            <SiteLink to="/" class="brand"
              ><img src="/media/optikom.svg" alt="Optikom" width="180" height="52"
            /></SiteLink>
            <SiteLink to="tel:+998787770001">+998 78 777 00 01</SiteLink
            ><SiteLink to="https://t.me/optikomuz">Telegram</SiteLink
            ><SiteLink to="https://www.instagram.com/optikom.uz/">Instagram</SiteLink
            ><SiteLink to="https://www.facebook.com/optikom.uz">Facebook</SiteLink>
          </div>
          <div v-for="col in cols" :key="col[0][0]">
            <b>{{ col[0][uz] }}</b><SiteLink v-for="item in col.slice(1)" :key="item[0]" :to="item[2]">{{
              item[uz]
            }}</SiteLink>
          </div>
          <div>
            <b>{{ t('Мы принимаем', 'To‘lov usullari') }}</b>
            <div class="payments">
              <img src="/media/click.png" alt="Click" /><img src="/media/payme.png" alt="Payme" /><img
                src="/media/paynet.png"
                alt="Paynet"
              /><img src="/media/kapitalbank.png" alt="Kapitalbank" />
            </div>
            <SiteLink to="https://gis.uz/">Узкомназорат</SiteLink
            ><SiteLink to="https://optikom.speedtestcustom.com/">Speedtest</SiteLink>
          </div>
        </div>
        <div class="copyright">
          © 2021 – 2026 Optikom <SiteLink to="#app">{{ t('Наверх', 'Yuqoriga') }} ↑</SiteLink>
        </div>
      </div>
    </footer>
  </div>
</template>
