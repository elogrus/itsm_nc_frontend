import AdminView from '@/views/AdminView'
import AssetsView from '@/views/AssetsView'
import AuthView from '@/views/AuthView'
import ComponentsView from '@/views/ComponentsView'
import ConfirmView from '@/views/ConfirmView'
import HomeView from '@/views/HomeView'
import NotificationsView from '@/views/NotificationsView'
import RequestDetailsView from '@/views/RequestDetailsView'
import RequestQueueView from '@/views/RequestQueueView'
import RequestView from '@/views/RequestView'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Главная' },
    },
    {
      path: '/cmp',
      name: 'cmp',
      component: ComponentsView,
      meta: { title: '[DEV] Компоненты' },
    },
    {
      path: '/auth',
      name: 'auth',
      component: AuthView,
      meta: { title: 'Авторизация', hideShell: true },
    },
    {
      path: '/confirm',
      name: 'confirm',
      component: ConfirmView,
      meta: { title: 'Подтверждение входа', hideShell: true },
    },
    {
      path: '/request',
      name: 'request',
      component: RequestView,
      meta: { title: 'Мои заявки' },
    },
    {
      path: '/request/:id',
      name: 'request-details',
      component: RequestDetailsView,
      meta: { title: 'Заявка' },
    },
    {
      path: '/notifications',
      name: 'notifications',
      component: NotificationsView,
      meta: { title: 'Уведомления' },
    },
    {
      path: '/request-queue',
      name: 'request-queue',
      component: RequestQueueView,
      meta: { title: 'Очередь заявок' },
    },
    {
      path: '/assets',
      name: 'assets',
      component: AssetsView,
      meta: { title: 'Активы' },
    },
    {
      path: '/admin',
      name: 'admin',
      component: AdminView,
      meta: { title: 'Администрирование' },
    },
  ],
})

export default router
