import Vue from 'vue'
import App from './App.vue'
import router from './router'
import Meta from 'vue-meta'
import VueI18n from 'vue-i18n'
import {languages, defaultLocale} from "@/i18n";

// Vuesax, PrimeVue и vue-scroll-reveal удалены из зависимостей: после редизайна
// их компоненты и директивы нигде не используются (окна — ui/uiModal,
// выбор языка — две кнопки, анимации появления не нужны).
Vue.use(VueI18n);

const i18n = new VueI18n({
    locale: localStorage.getItem('lang') || defaultLocale,
    fallbackLocale: 'ru',
    messages: Object.assign(languages),
})

Vue.config.productionTip = false

Vue.use(Meta, {
    keyName: 'metaInfo',
    attribute: 'data-vue-meta',
    ssrAttribute: 'data-vue-meta-server-rendered',
    tagIDKeyName: 'vmid',
    refreshOnceOnNavigation: true
})

new Vue({
    i18n,
    router,
    render: h => h(App)
}).$mount('#app')
