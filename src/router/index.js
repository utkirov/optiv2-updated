import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
    {
        path: '/',
        name: 'home',
        component: () => import('../views/mainPage.vue')
    },
    {
        path: '/internet',
        name: 'internet',
        component: () => import('@/views/internet.vue')
    },
    {
        path: '/tv',
        name: 'tv',
        component: () => import('@/views/tv.vue')
    },
    {
        path: '/article',
        name: 'news',
        component: () => import('@/views/news.vue')
    },
    {
        path: '/about',
        name: 'about',
        component: () => import('@/views/about.vue')
    },
    {
        path: '/contact',
        name: 'contact',
        component: () => import('@/views/contacts.vue')
    },
    {
        path: '/vacancy',
        name: 'vacancy',
        component: () => import('@/views/vacancy.vue')
    },
    {
        path: '/corporate',
        name: 'corporates',
        component: () => import('@/views/corporate.vue')
    },
    {
        path: '/coverage',
        name: 'coverages',
        component: () => import('@/views/coverage.vue')
    },
    {
        path: '/services',
        name: 'service',
        component: () => import('@/views/services.vue')
    },
    {
        // «Для дома» — это и есть главная. Раньше здесь была отдельная
        // страница со старым баннером; адрес оставляем ради старых ссылок.
        path: '/home',
        name: 'homePage',
        redirect: {name: 'home'}
    },
    {
        path: '/documents',
        name: 'documents',
        component: () => import('@/components/documents.vue')
    },
    {path: '/article/show/:id-:slug', component: () => import('@/views/newsDetail.vue'), name: 'newsDetail'},
    {path: '/vacancyDetail/:id', component: () => import('@/views/vacancyDetail.vue'), name: 'vacancyDetail', props: true},
    {path: '/optiman', component: () => import('@/views/optiMan.vue'), name: 'checkPage'},
    {path: '/optimanCabinet', component: () => import('@/views/cabinetOptiman.vue'), name: 'checkCabinet'},
    { path: "/:pathMatch(.*)*", name: "NotFound", component: () => import('@/views/page404.vue') },
]

const router = new VueRouter({
    mode: 'history',
    base: process.env.BASE_URL,
    // Мгновенно, без плавной прокрутки: высота документа при смене маршрута
    // меняется на тысячи пикселей, и smooth-анимация мотала страницу вверх-вниз.
    scrollBehavior() {
        return { x: 0, y: 0, behavior: 'instant' }
    },
    routes,
})

export default router
