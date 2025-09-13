import {createRouter, createWebHistory} from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Services from '../pages/Services.vue'
import Reviews from '../pages/Reviews.vue'

const routes = [
    {path: '/', name: 'home', component: Home},
    {path: '/o-doktore', name: 'about', component: About},
    {path: '/uslugi', name: 'services', component: Services},
    {path: '/otzyvy', name: 'reviews', component: Reviews},
]

const router = createRouter({
    history: createWebHistory(), routes, scrollBehavior() {
        return {top: 0}
    }
})
export default router