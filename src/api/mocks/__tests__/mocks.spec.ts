import { getMockAssets, getMockNotifications, getMockRequests } from '@/api/mocks'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('моковые страницы', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  const load = async <T>(factory: () => Promise<T>): Promise<T> => {
    const promise = factory()
    await vi.runAllTimersAsync()
    return promise
  }

  it('дефолтная порция на всех страницах — 10 записей', async () => {
    expect((await load(() => getMockRequests())).items).toHaveLength(10)
    expect((await load(() => getMockNotifications())).items).toHaveLength(10)
    expect((await load(() => getMockAssets())).items).toHaveLength(10)
  })

  it('заявки: поиск учитывается в size, сохранённый лимит возвращает все записи', async () => {
    const filtered = await load(() => getMockRequests({ search: 'VPN', limit: 6 }))
    expect(filtered.size).toBe(2)
    expect(filtered.items).toHaveLength(2)
    expect(filtered.isLastPage).toBe(true)

    const all = await load(() => getMockRequests({ limit: 15 }))
    expect(all.size).toBe(10)
    expect(all.items).toHaveLength(10)
  })

  it('уведомления: filteredTotal зависит от фильтра, total остаётся общим', async () => {
    const all = await load(() => getMockNotifications({ limit: 5 }))
    expect(all.total).toBe(11)
    expect(all.filteredTotal).toBe(11)
    expect(all.items).toHaveLength(5)

    const unread = await load(() => getMockNotifications({ filter: 'unread', limit: 5 }))
    expect(unread.total).toBe(11)
    expect(unread.filteredTotal).toBe(4)
    expect(unread.items).toHaveLength(4)
  })

  it('уведомления: сохранённый лимит «Все» возвращает все записи', async () => {
    const page = await load(() => getMockNotifications({ filter: 'all', limit: 15 }))
    expect(page.items).toHaveLength(11)
  })

  it('активы: filteredTotal зависит от категории, total остаётся общим', async () => {
    const all = await load(() => getMockAssets({ limit: 6 }))
    expect(all.total).toBe(12)
    expect(all.filteredTotal).toBe(12)
    expect(all.items).toHaveLength(6)

    const equipment = await load(() => getMockAssets({ category: 'equipment', limit: 6 }))
    expect(equipment.total).toBe(12)
    expect(equipment.filteredTotal).toBe(4)
    expect(equipment.items).toHaveLength(4)
  })
})
