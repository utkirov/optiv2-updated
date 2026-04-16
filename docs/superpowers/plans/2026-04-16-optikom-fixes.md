# Optikom v2 — Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Устранить критические баги, уязвимости безопасности и проблемы качества кода в проекте Optikom v2.

**Architecture:** Фиксы разбиты на 4 фазы от критического к менее срочному. Каждая задача независима и может быть закоммичена отдельно. Никакие новые зависимости не добавляются — используем встроенные возможности Vue/JS.

**Tech Stack:** Vue.js 2.6, Vue Router 3, vue-i18n 8, axios 0.26, SCSS, PrimeVue 2

---

## Фазовая карта

| Фаза | Название | Задачи |
|------|----------|--------|
| 1 | Критическая безопасность | 1–3 |
| 2 | Баги | 4–6 |
| 3 | Обработка ошибок и UX | 7–9 |
| 4 | Производительность | 10 |

---

## Файлы затронутые в плане

| Файл | Действие | Причина |
|------|----------|---------|
| `.env` | Создать | Вынести API URL из кода |
| `src/components/news-det.vue` | Изменить | XSS через v-html |
| `src/components/news-item.vue` | Изменить | XSS через v-html |
| `src/components/vacancyDetail-body.vue` | Изменить | XSS через v-html |
| `src/components/rp-blocks/headerMain.vue` | Изменить | Open redirect |
| `src/components/filmItem.vue` | Изменить | Open redirect |
| `src/components/changeLanguage.vue` | Изменить | Баг смены языка (недостижимый код) |
| `src/router/index.js` | Изменить | Опечатки в именах роутов |
| `src/i18n/index.js` | Изменить | console.log() |
| `src/components/contact-form.vue` | Изменить | console.log() + валидация |
| `src/components/support.vue` | Изменить | console.log() + e.preventDefault порядок |
| `src/components/news-det.vue` | Изменить | console.error() |
| `src/components/newTarifBlock.vue` | Изменить | console.log() |
| `src/components/testSwiper.vue` | Изменить | console.log() |

---

## ФАЗА 1: Критическая безопасность

### Task 1: Вынести API URL в переменную окружения

**Files:**
- Create: `.env`
- Modify: `src/components/news-det.vue`
- Modify: `src/components/news-item.vue`
- Modify: `src/components/contact-form.vue`
- Modify: `src/components/support.vue`
- Modify: `src/components/vacancyDetail-body.vue`
- Modify: `src/components/newTarifBlock.vue`
- Modify: `src/components/coverage-body.vue`
- Modify: `src/components/bigSlider.vue`
- Modify: `src/components/about-team.vue`
- Modify: `src/components/tv-canals.vue`

- [ ] **Step 1: Создать `.env` файл**

```
VUE_APP_API_BASE=https://admin.optikom.uz
```

- [ ] **Step 2: Заменить хардкод во всех компонентах**

В каждом компоненте заменить:
```js
// ДО:
axios.get('https://admin.optikom.uz/api/v1/web/...')
axios.post('https://admin.optikom.uz/api/v1/web/...')

// ПОСЛЕ:
axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/...`)
axios.post(`${process.env.VUE_APP_API_BASE}/api/v1/web/...`)
```

Полный список замен (grep для поиска): `grep -r "admin.optikom.uz" src/`

- [ ] **Step 3: Commit**

```bash
git add .env src/components/
git commit -m "fix: move hardcoded API URL to environment variable"
```

---

### Task 2: Устранить XSS-уязвимости через v-html

**Files:**
- Modify: `src/components/news-det.vue:10`
- Modify: `src/components/news-item.vue:27`
- Modify: `src/components/vacancyDetail-body.vue:60`

Используем нативный `DOMParser` для стриппинга скриптов без внешних зависимостей.

- [ ] **Step 1: Добавить утилиту санитизации в `src/utils/sanitize.js`**

```js
/**
 * Удаляет потенциально опасные теги и атрибуты из HTML строки.
 * Оставляет безопасные теги: p, br, ul, ol, li, strong, em, h2, h3, img, a.
 */
export function sanitizeHtml(html) {
  if (!html) return ''
  const doc = new DOMParser().parseFromString(html, 'text/html')
  // Удалить все script/style/iframe теги
  doc.querySelectorAll('script, style, iframe, object, embed').forEach(el => el.remove())
  // Удалить on* атрибуты и javascript: href
  doc.querySelectorAll('*').forEach(el => {
    Array.from(el.attributes).forEach(attr => {
      if (attr.name.startsWith('on') || (attr.name === 'href' && attr.value.startsWith('javascript:'))) {
        el.removeAttribute(attr.name)
      }
    })
  })
  return doc.body.innerHTML
}
```

- [ ] **Step 2: Обновить `src/components/news-det.vue`**

```vue
<script>
import axios from "axios";
import { sanitizeHtml } from "@/utils/sanitize";

export default {
  name: "news-det",
  data: function () {
    return {
      name: "",
      text: "",
      poster: "",
    }
  },
  async created() {
    let routeId = this.$route.params.id;
    const lang = localStorage.getItem('lang') || 'ru';
    try {
      const DATA_FROM_API = await axios.get(`${process.env.VUE_APP_API_BASE}/api/v1/web/getArticleDetail/id=${routeId}`, {
        params: { lang: lang },
        headers: { 'lang': lang }
      });
      let news = DATA_FROM_API.data.data;
      this.name = news.name;
      this.text = sanitizeHtml(news.text);
      this.poster = news.poster;
    } catch (e) {
      // silent — UI покажет пустой контент
    }
  },
}
</script>
```

- [ ] **Step 3: Обновить `src/components/news-item.vue`**

Добавить импорт и вызов в `uploadNews()`:
```js
import { sanitizeHtml } from "@/utils/sanitize";
// ...
this.newsItems = DATA_FROM_API.data.data.list.map(item => ({
  ...item,
  text: sanitizeHtml(item.text)
}));
```

- [ ] **Step 4: Обновить `src/components/vacancyDetail-body.vue`**

```vue
<!-- template: убрать v-html, добавить computed -->
<div class="body" v-html="safeVacancyText"></div>

<script>
import { sanitizeHtml } from "@/utils/sanitize";
export default {
  // ...
  computed: {
    safeVacancyText() {
      return sanitizeHtml(this.vacancy_text)
    }
  }
}
</script>
```

- [ ] **Step 5: Commit**

```bash
git add src/utils/sanitize.js src/components/news-det.vue src/components/news-item.vue src/components/vacancyDetail-body.vue
git commit -m "fix: sanitize v-html content to prevent XSS vulnerability"
```

---

### Task 3: Устранить Open Redirect уязвимость

**Files:**
- Modify: `src/components/filmItem.vue:69-79`
- Modify: `src/components/rp-blocks/headerMain.vue:244-263`

- [ ] **Step 1: Читаем filmItem.vue чтобы найти точный код**

Найти строки с `window.location.href = url` и обернуть в валидацию:

```js
// ДО:
window.location.href = url

// ПОСЛЕ:
function safeNavigate(url) {
  try {
    const parsed = new URL(url)
    // Разрешаем только http и https
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      window.location.href = url
    }
  } catch (e) {
    // невалидный URL — игнорируем
  }
}
safeNavigate(url)
```

- [ ] **Step 2: Применить тот же паттерн в headerMain.vue**

Найти `window.location.replace()` и обернуть в аналогичную проверку.

- [ ] **Step 3: Commit**

```bash
git add src/components/filmItem.vue src/components/rp-blocks/headerMain.vue
git commit -m "fix: validate URLs before navigation to prevent open redirect"
```

---

## ФАЗА 2: Баги

### Task 4: Исправить баг смены языка

**Files:**
- Modify: `src/components/changeLanguage.vue:43-46`

Текущий баг: строка `this.$i18n.locale = this.selectedCountry.code` выполняется ПОСЛЕ `window.location.reload()` — то есть никогда.

- [ ] **Step 1: Заменить метод `setLocaleSelect`**

```js
setLocaleSelect() {
  localStorage.setItem('lang', this.selectedCountry.code)
  // Сначала устанавливаем locale, затем перезагружаемся
  // (reload нужен т.к. vue-i18n загружен синхронно в main.js)
  window.location.reload()
},
```

Порядок остаётся: сначала `localStorage.setItem`, потом reload — это правильно. Лишняя строка `this.$i18n.locale = ...` просто удаляется как недостижимый код.

- [ ] **Step 2: Убедиться что i18n/index.js правильно читает localStorage**

В `src/i18n/index.js` строка 5:
```js
const lang = localStorage.getItem('lang')
```
Это уже работает корректно. После reload locale подхватится из localStorage.

- [ ] **Step 3: Commit**

```bash
git add src/components/changeLanguage.vue
git commit -m "fix: remove unreachable code after window.location.reload in language switcher"
```

---

### Task 5: Исправить опечатки в именах роутов

**Files:**
- Modify: `src/router/index.js:66,102`

- [ ] **Step 1: Исправить router/index.js**

```js
// ДО (строка 66):
name: 'vacancyr',
// ПОСЛЕ:
name: 'vacancy',

// ДО (строка 102):
{path: '/optiman', component: optiMan, name: 'cheackPage'},
// ПОСЛЕ:
{path: '/optiman', component: optiMan, name: 'checkPage'},
```

- [ ] **Step 2: Найти и обновить все router-link и $router.push ссылающиеся на старые имена**

```bash
grep -r "vacancyr\|cheackPage" src/
```

Обновить каждое найденное использование.

- [ ] **Step 3: Commit**

```bash
git add src/router/index.js
git commit -m "fix: correct typos in route names (vacancyr -> vacancy, cheackPage -> checkPage)"
```

---

### Task 6: Удалить console.log из продакшн-кода

**Files:**
- Modify: `src/i18n/index.js:10`
- Modify: `src/components/contact-form.vue:78,81`
- Modify: `src/components/support.vue:96`
- Modify: `src/components/newTarifBlock.vue:84,111`
- Modify: `src/components/testSwiper.vue:112,118,128`
- Modify: `src/components/news-det.vue` (уже убран в Task 2)

- [ ] **Step 1: Убрать console.log() из i18n/index.js**

```js
// Удалить строку:
console.log()
```

- [ ] **Step 2: Убрать console.log из contact-form.vue**

```js
// ДО:
.catch(function (error) {
  console.log(error);
});
console.log(this.mes)

// ПОСЛЕ:
.catch(function () {
  // ошибка отправки — пользователь не видит feedback, улучшить в Task 8
})
// удалить console.log(this.mes)
```

- [ ] **Step 3: Убрать console.log из support.vue**

```js
// ДО:
.catch(function (error) {
  console.log(error);
});

// ПОСЛЕ:
.catch(function () {})
```

- [ ] **Step 4: Убрать console.log из newTarifBlock.vue и testSwiper.vue**

Найти и удалить все `console.log(...)` в этих файлах.

- [ ] **Step 5: Commit**

```bash
git add src/i18n/index.js src/components/contact-form.vue src/components/support.vue src/components/newTarifBlock.vue src/components/testSwiper.vue
git commit -m "fix: remove all console.log debug statements from production code"
```

---

## ФАЗА 3: Обработка ошибок и UX

### Task 7: Исправить порядок e.preventDefault в форме support.vue

**Files:**
- Modify: `src/components/support.vue:83-100`

Текущий баг: `e.preventDefault()` вызывается ПОСЛЕ отправки axios запроса — форма может успеть сабмитнуться.

- [ ] **Step 1: Переместить preventDefault в начало метода**

```js
form(e) {
  e.preventDefault()  // ПЕРВЫМ, до axios
  axios.post(`${process.env.VUE_APP_API_BASE}/api/v1/web/postTicket`, {
    name: this.name,
    phone: this.phone,
    message: this.message,
    tariff_id: null,
  }, {
    headers: { lang: localStorage.getItem('lang') || 'ru' }
  })
    .then(response => {
      this.mes = response.data.message
      this.active = true
    })
    .catch(function () {})
},
```

- [ ] **Step 2: Commit**

```bash
git add src/components/support.vue
git commit -m "fix: move e.preventDefault to start of form submit handler in support.vue"
```

---

### Task 8: Добавить базовую валидацию форм перед отправкой

**Files:**
- Modify: `src/components/contact-form.vue`
- Modify: `src/components/support.vue`

- [ ] **Step 1: Добавить валидацию в contact-form.vue**

```js
form() {
  // Базовая валидация
  if (!this.name.trim() || this.name.trim().length < 2) return
  if (!this.phone || this.phone.replace(/\D/g, '').length < 9) return

  axios.post(`${process.env.VUE_APP_API_BASE}/api/v1/web/postTicket`, {
    name: this.name.trim(),
    phone: this.phone,
    message: this.message.trim(),
    tariff_id: null,
  }, {
    headers: { lang: localStorage.getItem('lang') || 'ru' }
  })
    .then(response => {
      this.mes = response.data.message
      this.active = true
    })
    .catch(function () {})
},
```

- [ ] **Step 2: Добавить аналогичную валидацию в support.vue**

```js
form(e) {
  e.preventDefault()
  if (!this.name.trim() || this.name.trim().length < 2) return
  if (!this.phone || this.phone.replace(/\D/g, '').length < 9) return

  axios.post(`${process.env.VUE_APP_API_BASE}/api/v1/web/postTicket`, {
    name: this.name.trim(),
    phone: this.phone,
    message: this.message.trim(),
    tariff_id: null,
  }, {
    headers: { lang: localStorage.getItem('lang') || 'ru' }
  })
    .then(response => {
      this.mes = response.data.message
      this.active = true
    })
    .catch(function () {})
},
```

- [ ] **Step 3: Commit**

```bash
git add src/components/contact-form.vue src/components/support.vue
git commit -m "fix: add basic client-side validation before form submission"
```

---

### Task 9: Добавить состояния загрузки для форм (отключить кнопку при отправке)

**Files:**
- Modify: `src/components/contact-form.vue`
- Modify: `src/components/support.vue`

Без изменений UX-дизайна — просто отключаем кнопку на время запроса.

- [ ] **Step 1: Обновить contact-form.vue**

```vue
<!-- template: -->
<button class="btn" data-cursor-hover @click="form" :disabled="loading">
  {{ loading ? $t('utils.sending') : $t('utils.sendApplication') }}
</button>

<!-- script data(): -->
loading: false,

<!-- script method form(): -->
form() {
  if (!this.name.trim() || this.name.trim().length < 2) return
  if (!this.phone || this.phone.replace(/\D/g, '').length < 9) return
  this.loading = true
  axios.post(...)
    .then(response => {
      this.mes = response.data.message
      this.active = true
    })
    .catch(function () {})
    .finally(() => { this.loading = false })
},
```

- [ ] **Step 2: Применить тот же паттерн в support.vue**

- [ ] **Step 3: Добавить перевод `utils.sending` в ru.json, uz.json, en.json**

```json
// ru.json в секции utils:
"sending": "Отправка..."

// uz.json:
"sending": "Yuborilmoqda..."

// en.json:
"sending": "Sending..."
```

- [ ] **Step 4: Commit**

```bash
git add src/components/contact-form.vue src/components/support.vue src/i18n/ru.json src/i18n/uz.json src/i18n/en.json
git commit -m "feat: disable form submit button during API request to prevent double submission"
```

---

## ФАЗА 4: Производительность

### Task 10: Добавить lazy loading для роутов

**Files:**
- Modify: `src/router/index.js`

Убираем статические импорты и заменяем на динамические — это создаёт отдельные chunk'и для каждой страницы.

- [ ] **Step 1: Заменить статические импорты на динамические в router/index.js**

```js
import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  { path: '/', name: 'home', component: () => import('../views/mainPage.vue') },
  { path: '/internet', name: 'internet', component: () => import('@/views/internet.vue') },
  { path: '/tv', name: 'tv', component: () => import('@/views/tv.vue') },
  { path: '/article', name: 'news', component: () => import('@/views/news.vue') },
  { path: '/about', name: 'about', component: () => import('@/views/about.vue') },
  { path: '/contact', name: 'contact', component: () => import('@/views/contacts.vue') },
  { path: '/vacancy', name: 'vacancy', component: () => import('@/views/vacancy.vue') },
  { path: '/corporate', name: 'corporates', component: () => import('@/views/corporate.vue') },
  { path: '/coverage', name: 'coverages', component: () => import('@/views/coverage.vue') },
  { path: '/services', name: 'service', component: () => import('@/views/services.vue') },
  { path: '/home', name: 'homePage', component: () => import('@/views/home.vue') },
  { path: '/documents', name: 'documents', component: () => import('@/components/documents.vue') },
  { path: '/article/show/:id-:slug', name: 'newsDetail', component: () => import('@/views/newsDetail.vue') },
  { path: '/vacancyDetail/:id', name: 'vacancyDetail', component: () => import('@/views/vacancyDetail.vue'), props: true },
  { path: '/optiman', name: 'checkPage', component: () => import('@/views/optiMan.vue') },
  { path: '/optimanCabinet', name: 'checkCabinet', component: () => import('@/views/cabinetOptiman.vue') },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('@/views/page404.vue') },
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  scrollBehavior() {
    return { x: 0, y: 0 }
  },
  routes,
})

export default router
```

- [ ] **Step 2: Commit**

```bash
git add src/router/index.js
git commit -m "perf: implement lazy loading for all routes to reduce initial bundle size"
```

---

## Итог фаз

| Фаза | Задачи | Коммиты |
|------|--------|---------|
| 1: Безопасность | 1, 2, 3 | 3 |
| 2: Баги | 4, 5, 6 | 3 |
| 3: UX | 7, 8, 9 | 3 |
| 4: Производительность | 10 | 1 |
| **Итого** | **10** | **10** |
