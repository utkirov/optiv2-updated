export default defineNuxtConfig({
  compatibilityDate: '2025-09-01',
  devtools: { enabled: false },
  ssr: true,
  image: { domains: ['admin.optikom.uz'] },
  modules: ['@nuxtjs/i18n', '@nuxt/image', '@nuxtjs/color-mode'],
  css: [
    '~/assets/system.css',
    '~/assets/home.css',
    '~/assets/polish.css',
    '~/assets/inside.css',
    '~/assets/refine.css',
    '~/assets/studio.css',
    '~/assets/edition.css',
    '~/assets/final.css',
    '~/assets/identity.css',
  ],
  runtimeConfig: {
    apiBase: 'https://admin.optikom.uz/api/v1',
    liveCatalog: true,
    public: {
      siteUrl: 'https://optikom.uz',
      submitForms: true,
      checkUrl: 'https://admin.optikom.uz/api/v1/check',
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
    // Vercel disables require(ESM). Bundle the CommonJS sanitizer and its ESM parser together.
    externals: {
      inline: ['sanitize-html', 'htmlparser2', 'launder', 'domhandler', 'domutils', 'dom-serializer', 'domelementtype', 'entities'],
    },
    compressPublicAssets: { gzip: true, brotli: true },
  },
  routeRules: {
    '/_ipx/**': { headers: { 'cache-control': 'public,max-age=600' } },
    '/media/**': { headers: { 'cache-control': 'public,max-age=86400' } },
    '/atlas/**': { headers: { 'cache-control': 'public,max-age=86400' } },
    '/ref=mf': { redirect: { to: 'https://admin.optikom.uz/api/v1/redirect', statusCode: 302 } },
  },
})
