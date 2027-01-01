const csp = [
  "default-src 'self'",
  // Nuxt и переключатель темы передают данные встроенными скриптами.
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "connect-src 'self' https:",
  "frame-src 'self' https://yandex.com https://yandex.ru https://yandex.uz https://www.googletagmanager.com",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'self'",
].join('; ')

export default defineNuxtConfig({
  // В разработке CSP мешает горячей перезагрузке.
  $production: { routeRules: { '/**': { headers: { 'content-security-policy': csp } } } },
  compatibilityDate: '2025-09-01',
  devtools: { enabled: false },
  ssr: true,
  image: { domains: ['admin.optikom.uz'] },
  modules: ['@nuxtjs/i18n', '@nuxt/image', '@nuxtjs/color-mode'],
  // Порядок важен: общие стили, главная с калькулятором, внутренние страницы.
  css: ['~/assets/base.css', '~/assets/home.css', '~/assets/pages.css'],
  runtimeConfig: {
    apiBase: 'https://admin.optikom.uz/api/v1',
    liveCatalog: true,
    public: {
      siteUrl: 'https://optikom.uz',
      submitForms: true,
      checkUrl: 'https://admin.optikom.uz/api/v1/check',
      privacyUrl: '',
      gtmId: 'GTM-KZJS684M',
      gaId: 'G-ZPDZYR80EH',
    },
  },
  colorMode: {
    preference: 'light',
    fallback: 'light',
    storage: 'cookie',
    storageKey: 'optikom-mode',
    classSuffix: '',
    dataValue: 'theme',
  },
  i18n: {
    locales: [
      { code: 'ru', language: 'ru-UZ', file: 'ru.json' },
      { code: 'uz', language: 'uz-UZ', file: 'uz.json' },
    ],
    defaultLocale: 'ru',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    compilation: { strictMessage: false },
  },
  app: { head: { title: 'Optikom', link: [{ rel: 'icon', href: '/favicon.ico' }] } },

  nitro: {
    preset: process.env.VERCEL === '1' ? 'vercel' : 'node-server',
    externals: {
      inline: [
        'sanitize-html',
        'htmlparser2',
        'launder',
        'domhandler',
        'domutils',
        'dom-serializer',
        'domelementtype',
        'entities',
      ],
    },
    compressPublicAssets: { gzip: true, brotli: true },
  },
  routeRules: {
    '/**': {
      headers: {
        'strict-transport-security': 'max-age=31536000',
        'x-content-type-options': 'nosniff',
        'x-frame-options': 'SAMEORIGIN',
        'referrer-policy': 'strict-origin-when-cross-origin',
        'permissions-policy': 'camera=(), microphone=(), geolocation=()',
      },
    },
    '/_ipx/**': { headers: { 'cache-control': 'public,max-age=86400,stale-while-revalidate=604800' } },
    '/media/**': { headers: { 'cache-control': 'public,max-age=86400' } },
    '/atlas/**': { headers: { 'cache-control': 'public,max-age=86400' } },
    '/ref=mf': { redirect: { to: 'https://admin.optikom.uz/api/v1/redirect', statusCode: 302 } },
  },
})
