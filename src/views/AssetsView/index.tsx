import { getMockAssets } from '@/api/mocks'
import type { AssetCategory } from '@/api/types'
import { useInfiniteScroll } from '@/composables/useInfiniteScroll'
import Badge from '@/ui-kit/Badge'
import Skeleton from '@/ui-kit/Skeleton'
import { formatDate } from '@/utils/format'
import { keepPreviousData, useQuery } from '@tanstack/vue-query'
import { computed, defineComponent, ref } from 'vue'
import styles from './index.module.css'

type Filter = 'all' | AssetCategory

const PAGE_SIZE = 10

const filters: Array<{ value: Filter; label: string }> = [
  { value: 'all', label: 'Все активы' },
  { value: 'equipment', label: 'Оборудование' },
  { value: 'software', label: 'ПО' },
  { value: 'other', label: 'Другое' },
]

const renderIcon = (category: AssetCategory) => {
  if (category === 'equipment') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M9 21h6M12 17v4" stroke-linecap="round" />
      </svg>
    )
  }

  if (category === 'software') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 9v11" stroke-linecap="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" stroke-linejoin="round" />
      <path d="M3 8v8l9 5 9-5V8M12 13v8" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  )
}

export default defineComponent({
  name: 'AssetsView',
  setup() {
    const filter = ref<Filter>('all')
    const limits = ref<Record<Filter, number>>({
      all: PAGE_SIZE,
      equipment: PAGE_SIZE,
      software: PAGE_SIZE,
      other: PAGE_SIZE,
    })
    const limit = computed(() => limits.value[filter.value])

    const assetsQuery = useQuery({
      queryKey: computed(() => ['assets', filter.value, limit.value] as const),
      queryFn: () => getMockAssets({ category: filter.value, start: 0, limit: limit.value }),
      placeholderData: keepPreviousData,
    })

    const counts = computed<Record<Filter, number>>(() => {
      const data = assetsQuery.data.value
      return {
        all: data?.total ?? 0,
        equipment: data?.counts.equipment ?? 0,
        software: data?.counts.software ?? 0,
        other: data?.counts.other ?? 0,
      }
    })

    const visibleAssets = computed(() => assetsQuery.data.value?.items ?? [])
    const hasMore = computed(() => limit.value < (assetsQuery.data.value?.filteredTotal ?? 0))

    const setFilter = (value: Filter): void => {
      filter.value = value
    }

    const loadMore = (): void => {
      limits.value = { ...limits.value, [filter.value]: limit.value + PAGE_SIZE }
    }

    const { sentinel } = useInfiniteScroll({
      key: () => `${filter.value}-${limit.value}`,
      canLoadMore: () => hasMore.value,
      loading: () => assetsQuery.isFetching.value,
      loadMore,
    })

    const renderSkeleton = () => (
      <>
        <div class={styles.filters}>
          {[150, 150, 105, 100].map((width, index) => (
            <Skeleton key={`filter-${index}`} width={width} height={46} radius={16} />
          ))}
        </div>

        <div class={styles.list}>
          {Array.from({ length: 10 }, (_, index) => (
            <article class={styles.item} key={`skeleton-${index}`}>
              <Skeleton width={80} height={80} radius={16} />
              <div class={styles.info}>
                <Skeleton width={220} height={18} />
                <Skeleton width={80} height={14} />
              </div>
              <div class={styles.divider} />
              <div class={styles.column}>
                <Skeleton width={70} height={14} />
                <Skeleton width={110} height={38} radius={8} />
              </div>
              <div class={styles.divider} />
              <div class={styles.column}>
                <Skeleton width={70} height={14} />
                <Skeleton width={100} height={16} />
              </div>
            </article>
          ))}
        </div>
      </>
    )

    return () => (
      <section aria-busy={assetsQuery.isPending.value}>
        {assetsQuery.isPending.value ? (
          renderSkeleton()
        ) : (
          <>
            <div class={styles.filters}>
              {filters.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  class={`${styles.filterButton}${filter.value === item.value ? ` ${styles.active}` : ''}`}
                  aria-pressed={filter.value === item.value}
                  onClick={() => {
                    setFilter(item.value)
                  }}
                >
                  {item.label} ({counts.value[item.value]})
                </button>
              ))}
            </div>

            <div class={styles.list}>
              {visibleAssets.value.map((asset) => (
                <article class={styles.item} key={asset.id}>
                  <div class={styles.icon}>{renderIcon(asset.category)}</div>

                  <div class={styles.info}>
                    <span class={styles.name}>{asset.name}</span>
                    <span class={styles.id}>{asset.id}</span>
                  </div>

                  <div class={styles.divider} />

                  <div class={styles.column}>
                    <span class={styles.caption}>Статус:</span>
                    <Badge status={asset.status} />
                  </div>

                  <div class={styles.divider} />

                  <div class={styles.column}>
                    <span class={styles.caption}>Выдан:</span>
                    <span class={styles.date}>{formatDate(asset.issuedAt)}</span>
                  </div>
                </article>
              ))}
            </div>

            {assetsQuery.isFetching.value && !assetsQuery.isPending.value && (
              <div class={styles.loadingMore}>Загружаем…</div>
            )}
            <div ref={sentinel} class={styles.infiniteSentinel} aria-hidden="true" />
          </>
        )}
      </section>
    )
  },
})
