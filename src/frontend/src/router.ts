import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    { path: '/', name: 'Home', component: HomeView },
    { path: '/work', name: 'Selected Work', component: () => import('@/views/ProjectsView.vue') },
    { path: '/projects', redirect: '/work' },
    { path: '/case-study/workato-sdk', name: 'Workato SDK Case Study', component: () => import('@/views/CaseStudyView.vue') },
    { path: '/experience', name: 'Experience', component: () => import('@/views/ExperienceView.vue') },
    { path: '/contact', name: 'Contact', component: () => import('@/views/ContactView.vue') },
    { path: '/:pathMatch(.*)*', name: 'Not Found', component: () => import('@/views/NotFoundView.vue') },
  ],
})

router.afterEach((to) => {
  const routeName = typeof to.name === 'string' ? to.name : 'Portfolio'
  document.title = routeName === 'Home' ? 'Lauren Eggers · Software Engineer' : `${routeName} · Lauren Eggers`
})

export default router
