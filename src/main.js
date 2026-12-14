import Vue from 'vue'
import App from './App.vue'
import router from './router'
import VueScrollReveal from 'vue-scroll-reveal';

import Meta from 'vue-meta'
import VueI18n from 'vue-i18n'
import {languages} from "@/i18n";
import {defaultLocale} from "@/i18n";

import Vuesax from 'vuesax'

import 'vuesax/dist/vuesax.css' //Vuesax styles
Vue.use(Vuesax, {
    // options here
})
Vue.use(VueI18n,);
const messages = Object.assign(languages)
// VueI18n instance
const i18n = new VueI18n({
    locale: defaultLocale, messages
})

Vue.config.productionTip = false

// ScrollReveal прячет элемент (opacity: 0) и показывает его при прокрутке.
// Если анимация по какой-то причине не отработает, контент останется невидимым,
// поэтому при системной настройке «уменьшить движение» эффект отключаем целиком.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

Vue.use(VueScrollReveal, {
    class: 'v-scroll-reveal', // A CSS class applied to elements with the v-scroll-reveal directive; useful for animation overrides.
    duration: 800,
    // Было scale: 0.5 — блок «влетал» с половинного размера. 0.9 читается как мягкое проявление.
    scale: 0.9,
    distance: '50px',
    // Без viewFactor анимация запускалась, пока блок был ещё на экран ниже кадра,
    // и пользователь доезжал до уже готового блока. 0.15 = ждём, пока в кадр
    // войдёт 15% высоты элемента.
    viewFactor: 0.15,
    // У ScrollReveal нет опции disable — отключение делается снятием обоих
    // флагов устройств: тогда reveal() не прячет элемент и контент виден сразу.
    mobile: !reducedMotion,
    desktop: !reducedMotion,
    reset: false,
    // После показа снимаем инлайновые transform/transition: единичная matrix3d
    // держит лишний композитный слой, ломает position: fixed у потомков и
    // оставляет transition без указания свойства (= all) на всю жизнь страницы.
    afterReveal(el) {
        el.style.transform = ''
        el.style.transition = ''
        el.style.visibility = ''
    }
});
Vue.use(Meta, {
    keyName: 'metaInfo',
    attribute: 'data-vue-meta',
    ssrAttribute: 'data-vue-meta-server-rendered',
    tagIDKeyName: 'vmid',
    refreshOnceOnNavigation: true
})


import PrimeVue from 'primevue/config';
import Dropdown from 'primevue/dropdown';
Vue.use(PrimeVue);

Vue.component('Dropdown', Dropdown);

new Vue({
    i18n,
    router,
    render: h => h(App)
}).$mount('#app')

