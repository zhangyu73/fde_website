import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('../layouts/PublicLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('../views/Home.vue'), meta: { title: '首页' } },
      { path: 'services', name: 'Services', component: () => import('../views/Services.vue'), meta: { title: '服务能力' } },
      { path: 'cases', name: 'Cases', component: () => import('../views/Cases.vue'), meta: { title: '案例场景墙' } },
      { path: 'about', name: 'About', component: () => import('../views/About.vue'), meta: { title: '关于我' } }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (to.meta && to.meta.title) {
    document.title = to.meta.title + ' · FDE 交付服务'
  }
})

export default router
