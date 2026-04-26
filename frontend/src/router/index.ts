import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/dashboard' },
  {
    path: '/login',
    name: 'login',
    component: () => import('../pages/Login.vue'),
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('../pages/Dashboard.vue'),
  },
  {
    path: '/documents',
    name: 'documents',
    component: () => import('../pages/Documents.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
