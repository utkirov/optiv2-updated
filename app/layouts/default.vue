<script setup>
const { locale, uz, t, setLocale } = useSite()
const { access } = useAccess()
const menu = ref(false)
const color = useColorMode()
const dark = computed(() => color.preference === 'dark')
function changeTheme() {
  color.preference = dark.value ? 'light' : 'dark'
}
function changeLang() {
  setLocale(uz.value ? 'ru' : 'uz')
}
function dismiss() {
  menu.value = false
}
const O = '/',
  B = '/corporate'
const top = [
  ['Для дома', 'Uy uchun', '/home'],
  ['Для офиса', 'Ofis uchun', 'https://business.optikom.uz/'],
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
    ['Интернет', 'Internet', B],
    ['Телефония', 'Telefoniya', B],
    ['Видеонаблюдение', 'Videokuzatuv', B],
  ],
]
</script>
<template>
  <div id="app" @click="dismiss" @keydown.esc="dismiss">
    <div class="strip">
      <div class="home-wrap line">
        <NuxtLink v-for="item in top" :key="item[0]" :to="item[2]">{{ item[uz] }}</NuxtLink>
        <NuxtLink class="hot" to="tel:+998787770001">+998 78 777 00 01</NuxtLink
        ><span>{{ t('Поддержка', 'Yordam') }} 24/7</span>
      </div>
    </div>
    <header>
      <div class="home-wrap line">
        <NuxtLink class="brand" to="/"><img src="/media/optikom.svg" alt="Optikom" /></NuxtLink>
        <nav :class="{ shown: menu }" id="menu">
          <NuxtLink to="/internet">{{ t('Интернет', 'Internet') }}</NuxtLink>
          <NuxtLink to="/tv">{{ t('Телевидение', 'Televideniye') }}</NuxtLink>
          <div class="resources">
            <button @click="access(false)">{{ t('Ресурсы', 'Ichki resurslar') }}</button>
          </div>
          <NuxtLink to="/article">{{ t('Акции и новости', 'Aksiyalar va yangiliklar') }}</NuxtLink>
          <NuxtLink to="/services">{{ t('Услуги', 'Xizmatlar') }}</NuxtLink>
          <NuxtLink class="smallNav" v-for="item in top" :key="item[0]" :to="item[2]">{{
            item[uz]
          }}</NuxtLink>
          <NuxtLink class="smallNav" to="tel:+998787770001">+998 78 777 00 01</NuxtLink>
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
          <button @click="changeLang" class="lang" :aria-label="t('O‘zbekcha', 'Русский')">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <ellipse cx="12" cy="12" rx="4.6" ry="10" />
              <path d="M2 12h20" /></svg
            >{{ locale.toUpperCase() }}
          </button>
          <NuxtLink
            class="cab"
            external
            to="/optimanCabinet"
            @click.prevent="access(true)"
            :aria-label="t('Личный кабинет', 'Shaxsiy kabinet')"
            ><svg viewBox="0 0 24 24">
              <circle cx="12" cy="7" r="5" />
              <path d="M4 21a8 8 0 0 1 16 0" /></svg
            ><span>{{ t('Личный кабинет', 'Shaxsiy kabinet') }}</span></NuxtLink
          >
          <button
            class="burger"
            @click.stop="menu = !menu"
            aria-controls="menu"
            :aria-expanded="String(menu)"
            :aria-label="t('Меню', 'Menyu')"
          >
            <svg viewBox="0 0 24 24">
              <path :d="menu ? 'M4 4l16 16M4 20L20 4' : 'M2 5h20M2 12h20M2 19h20'" />
            </svg>
          </button>
        </div>
      </div>
    </header>
    <main><slot /></main>
    <footer>
      <div class="home-wrap">
        <div class="columns">
          <div>
            <NuxtLink to="/" class="brand"><img src="/media/optikom.svg" alt="Optikom" /></NuxtLink>
            <NuxtLink to="tel:+998787770001">+998 78 777 00 01</NuxtLink
            ><NuxtLink to="https://t.me/optikomuz">Telegram</NuxtLink
            ><NuxtLink to="https://www.instagram.com/optikom.uz/">Instagram</NuxtLink
            ><NuxtLink to="https://www.facebook.com/optikom.uz">Facebook</NuxtLink>
          </div>
          <div v-for="col in cols">
            <b>{{ col[0][uz] }}</b
            ><NuxtLink v-for="item in col.slice(1)" :to="item[2]">{{ item[uz] }}</NuxtLink>
          </div>
          <div>
            <b>{{ t('Мы принимаем', 'To‘lov usullari') }}</b>
            <div class="payments">
              <img src="/media/click.png" alt="Click" /><img src="/media/payme.png" alt="Payme" /><img
                src="/media/paynet.png"
                alt="Paynet"
              /><img src="/media/kapitalbank.png" alt="Kapitalbank" />
            </div>
            <NuxtLink to="https://gis.uz/">Узкомназорат</NuxtLink
            ><NuxtLink to="https://optikom.speedtestcustom.com/">Speedtest</NuxtLink>
          </div>
        </div>
        <div class="copyright">
          © 2021 – 2026 Optikom <NuxtLink to="#app">{{ t('Наверх', 'Yuqoriga') }} ↑</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
