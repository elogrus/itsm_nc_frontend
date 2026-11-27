import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

interface InfiniteScrollOptions {
  /** Уникальный ключ текущей порции, чтобы не догружать один и тот же запрос дважды. */
  key: () => string | number
  canLoadMore: () => boolean
  loadMore: () => void
  loading?: () => boolean
  rootMargin?: string
}

/** Автоматически вызывает loadMore, когда sentinel появляется в зоне видимости. */
export const useInfiniteScroll = ({
  key,
  canLoadMore,
  loadMore,
  loading,
  rootMargin = '200px',
}: InfiniteScrollOptions) => {
  const sentinel = ref<HTMLElement | null>(null)
  let observer: IntersectionObserver | undefined
  let isIntersecting = false
  const requestedKeys = new Set<string | number>()
  let selfTriggered = false

  const disconnect = (): void => {
    observer?.disconnect()
    observer = undefined
    isIntersecting = false
  }

  const tryLoad = (): void => {
    if (!isIntersecting || !canLoadMore() || loading?.()) return

    const currentKey = key()
    if (requestedKeys.has(currentKey)) return

    requestedKeys.add(currentKey)
    selfTriggered = true
    loadMore()

    void nextTick(() => {
      selfTriggered = false
    })
  }

  const connect = (element: HTMLElement | null): void => {
    disconnect()
    if (!element || typeof IntersectionObserver === 'undefined') return

    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return

        isIntersecting = entry.isIntersecting
        if (isIntersecting) tryLoad()
      },
      { rootMargin },
    )
    observer.observe(element)
  }

  watch(sentinel, connect)

  // Смена фильтра или поиска меняет ключ, даже если sentinel остался видимым.
  watch(key, () => {
    if (selfTriggered) {
      selfTriggered = false
      return
    }

    requestedKeys.clear()
    tryLoad()
  })

  // Если догрузка закончилась, а sentinel всё ещё виден — проверяем её снова.
  watch(
    () => loading?.() ?? false,
    (isLoading, wasLoading) => {
      if (!isLoading && wasLoading) tryLoad()
    },
  )

  onBeforeUnmount(disconnect)

  return { sentinel }
}
