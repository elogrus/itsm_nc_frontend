import { useDebounce } from '@/composables/useDebounce'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick, ref, type Ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('ждёт паузу и берёт только последнее значение', async () => {
    const source = ref('')
    let debounced!: Ref<string>

    mount(
      defineComponent({
        setup() {
          debounced = useDebounce(source, 300)
          return () => h('div')
        },
      }),
    )

    source.value = 'V'
    source.value = 'VPN'
    await nextTick()

    expect(debounced.value).toBe('')

    await vi.advanceTimersByTimeAsync(300)

    expect(debounced.value).toBe('VPN')
  })
})
