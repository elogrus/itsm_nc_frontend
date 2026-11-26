import { mount } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { describe, expect, it } from 'vitest'
import Header from '../index'

const Blank = defineComponent({ setup: () => () => null })

describe('Header breadcrumbs', () => {
  it('показывает Мои заявки > Заявка A-123 для /request/a-123', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/request', component: Blank, meta: { title: 'Мои заявки' } },
        { path: '/request/:id', component: Blank, meta: { title: 'Заявка' } },
      ],
    })

    await router.push('/request/a-123')
    await router.isReady()

    const wrapper = mount(Header, { global: { plugins: [router] } })

    expect(wrapper.text()).toContain('Мои заявки')
    expect(wrapper.text()).toContain('Заявка A-123')
    expect(wrapper.text()).not.toContain('Главная')
  })
})
