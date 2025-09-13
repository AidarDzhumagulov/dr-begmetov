import {createRouter, createWebHistory} from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Services from '../pages/Services.vue'
import Reviews from '../pages/Reviews.vue'

const Blog = {template: '<section class="section"><div class="container"><h1 class="h2">Блог</h1><p class="lead">Скоро здесь появятся статьи.</p></div></section>'}
const Knowledge = {template: '<section class="section"><div class="container"><h1 class="h2">База знаний</h1><p class="lead">Раздел в разработке.</p></div></section>'}
const VideoGuide = {template: '<section class="section"><div class="container"><h1 class="h2">Видео‑пособие</h1><p class="lead">Скоро видео‑материалы.</p></div></section>'}

const routes = [
    {
        path: '/',
        name: 'home',
        component: Home,
        meta: {
            title: 'Пластический хирург — Бегметов Б.А.',
            desc: 'Приём в Москве. Консультация, услуги, мои работы, ответы на вопросы.'
        }
    },
    {
        path: '/o-doktore',
        name: 'about',
        component: About,
        meta: {title: 'О докторе — Бегметов Б.А.', desc: 'Опыт, подход и образование пластического хирурга.'}
    },
    {
        path: '/uslugi',
        name: 'services',
        component: Services,
        meta: {
            title: 'Услуги и цены — Бегметов Б.А.',
            desc: 'Описание операций, подготовка и ориентиры по стоимости.'
        }
    },
    {
        path: '/otzyvy',
        name: 'reviews',
        component: Reviews,
        meta: {title: 'Отзывы пациентов — Бегметов Б.А.', desc: 'Реальные истории и впечатления пациентов.'}
    },
    {path: '/blog', name: 'blog', component: Blog, meta: {title: 'Блог — Бегметов Б.А.'}},
    {path: '/baza-znanii', name: 'knowledge', component: Knowledge, meta: {title: 'База знаний — Бегметов Б.А.'}},
    {path: '/video', name: 'video', component: VideoGuide, meta: {title: 'Видео‑пособие — Бегметов Б.А.'}},
]

const router = createRouter({
    history: createWebHistory(), routes, scrollBehavior() {
        return {top: 0}
    }
})

router.afterEach((to) => {
    if (to.meta?.title) document.title = to.meta.title
    if (to.meta?.desc) {
        let tag = document.querySelector('meta[name="description"]')
        if (!tag) {
            tag = document.createElement('meta');
            tag.setAttribute('name', 'description');
            document.head.appendChild(tag)
        }
        tag.setAttribute('content', to.meta.desc)
    }
})

export default router