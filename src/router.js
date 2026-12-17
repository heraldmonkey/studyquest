import { createRouter, createWebHashHistory } from 'vue-router'
import { store } from './store'

const routes = [
  { path: '/', redirect: '/home' },
  { path: '/welcome', component: () => import('./views/Onboarding.vue'), meta: { public: true } },
  { path: '/home', component: () => import('./views/Home.vue'), meta: { nav: true } },
  { path: '/study/:subject', component: () => import('./views/SubjectStart.vue') },
  { path: '/timer', component: () => import('./views/Timer.vue') },
  { path: '/lesson', component: () => import('./views/Lesson.vue') },
  { path: '/review', component: () => import('./views/Review.vue') },
  { path: '/complete', component: () => import('./views/Complete.vue') },
  { path: '/play/:unlockId', component: () => import('./views/Play.vue') },
  { path: '/rewards', component: () => import('./views/Rewards.vue'), meta: { nav: true } },
  { path: '/profile', component: () => import('./views/Profile.vue'), meta: { nav: true } },
  { path: '/:pathMatch(.*)*', redirect: '/home' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach((to) => {
  if (!store.state.profile && !to.meta.public) return '/welcome'
  if (store.state.profile && to.path === '/welcome') return '/home'
})

export default router
