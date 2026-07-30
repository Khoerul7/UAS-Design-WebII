import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/post/:id',
      name: 'post-detail',
      component: () => import('@/views/PostDetailView.vue'),
      props: true,
    },
    {
      path: '/create',
      name: 'post-create',
      component: () => import('@/views/PostFormView.vue'),
    },
    {
      path: '/edit/:id',
      name: 'post-edit',
      component: () => import('@/views/PostFormView.vue'),
      props: true,
    },
    {
      path: '/author/:userId',
      name: 'author-posts',
      component: () => import('@/views/AuthorView.vue'),
      props: true,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
