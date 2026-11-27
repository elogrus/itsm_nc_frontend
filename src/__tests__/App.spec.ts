import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'

import App from '../App'
import RequestView from '@/views/RequestView'

describe('App', () => {
  it('редиректит / на Мои заявки и не показывает страницу Главная', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', redirect: '/request' },
        { path: '/request', component: RequestView, meta: { title: 'Мои заявки' } },
      ],
    })

    await router.push('/')
    await router.isReady()

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    })

    const wrapper = mount(App, {
      global: { plugins: [router, [VueQueryPlugin, { queryClient }]] },
    })

    expect(router.currentRoute.value.path).toBe('/request')
    expect(wrapper.text()).toContain('Мои заявки')
    expect(wrapper.text()).not.toContain('Главная')
  })
})
