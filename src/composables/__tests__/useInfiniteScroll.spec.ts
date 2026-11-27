import { useInfiniteScroll } from '@/composables/useInfiniteScroll'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = []

  constructor(private readonly callback: IntersectionObserverCallback) {
    FakeIntersectionObserver.instances.push(this)
  }

  observe(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }

  static setIntersecting(isIntersecting: boolean): void {
    for (const instance of FakeIntersectionObserver.instances) {
      instance.callback(
        [{ isIntersecting } as IntersectionObserverEntry],
        instance as unknown as IntersectionObserver,
      )
    }
  }
}

describe('useInfiniteScroll', () => {
  beforeEach(() => {
    FakeIntersectionObserver.instances = []
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('догружает при смене ключа, даже если sentinel остался видимым', async () => {
    const filter = ref('all')
    const limit = ref(5)
    const loadedKeys: string[] = []

    mount(
      defineComponent({
        setup() {
          const { sentinel } = useInfiniteScroll({
            key: () => `${filter.value}-${limit.value}`,
            canLoadMore: () => true,
            loadMore: () => {
              loadedKeys.push(`${filter.value}-${limit.value}`)
              limit.value += 1
            },
          })
          return () => h('div', { ref: sentinel })
        },
      }),
    )
    await nextTick()

    FakeIntersectionObserver.setIntersecting(true)
    await nextTick()

    expect(loadedKeys).toEqual(['all-5'])

    filter.value = 'unread'
    await nextTick()

    expect(loadedKeys).toEqual(['all-5', 'unread-6'])
  })

  it('не догружает повторно, когда sentinel скрыт', async () => {
    const filter = ref('all')
    const limit = ref(5)
    let loads = 0

    mount(
      defineComponent({
        setup() {
          const { sentinel } = useInfiniteScroll({
            key: () => `${filter.value}-${limit.value}`,
            canLoadMore: () => true,
            loadMore: () => {
              loads += 1
              limit.value += 1
            },
          })
          return () => h('div', { ref: sentinel })
        },
      }),
    )
    await nextTick()

    filter.value = 'unread'
    await nextTick()

    expect(loads).toBe(0)
  })
})
