import { getMockRequestStats, getMockRequests } from '@/api/mocks'
import type { RequestModel } from '@/api/types'
import { useDebounce } from '@/composables/useDebounce'
import { useInfiniteScroll } from '@/composables/useInfiniteScroll'
import Input from '@/ui-kit/Input'
import Island from '@/ui-kit/Island'
import Skeleton from '@/ui-kit/Skeleton'
import { formatDate } from '@/utils/format'
import { keepPreviousData, useQuery } from '@tanstack/vue-query'
import { computed, defineComponent, ref } from 'vue'
import RequestTable, { type RequestRow } from './RequestTable'
import StatIcon, { type StatIconName } from './StatIcon'
import styles from './index.module.css'

type StatTone = 'blue' | 'amber' | 'violet' | 'green'

interface Stat {
  label: string
  value: number
  icon: StatIconName
  tone: StatTone
}

const PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 350
const statTones: StatTone[] = ['blue', 'amber', 'violet', 'green']

const fieldText = (value: unknown): string => (typeof value === 'string' ? value : '')

const toRow = (request: RequestModel): RequestRow => ({
  id: request.id,
  subject: request.title,
  type: request.type,
  status: request.status,
  priority: fieldText(request.fields.priority),
  created: formatDate(request.createdAt),
  sla: fieldText(request.fields.sla),
})

export default defineComponent({
  name: 'RequestView',
  setup() {
    // Поле ввода реагирует сразу, а запрос уходит только после паузы в наборе.
    const searchInput = ref('')
    const search = useDebounce(searchInput, SEARCH_DEBOUNCE_MS)
    const limit = ref(PAGE_SIZE)

    const requestsQuery = useQuery({
      queryKey: computed(() => ['requests', search.value.trim(), limit.value] as const),
      queryFn: () =>
        getMockRequests({
          start: 0,
          limit: limit.value,
          search: search.value.trim() || undefined,
        }),
      placeholderData: keepPreviousData,
    })

    const statsQuery = useQuery({ queryKey: ['request-stats'], queryFn: getMockRequestStats })

    const requests = computed(() => requestsQuery.data.value?.items ?? [])
    const hasMore = computed(() => limit.value < (requestsQuery.data.value?.size ?? 0))

    const stats = computed<Stat[]>(() => {
      const data = statsQuery.data.value
      return [
        { label: 'Всего заявок', value: data?.total ?? 0, icon: 'all', tone: 'blue' },
        {
          label: 'В работе',
          value: data?.inProgress ?? 0,
          icon: 'inProgress',
          tone: 'amber',
        },
        {
          label: 'На проверке',
          value: data?.review ?? 0,
          icon: 'review',
          tone: 'violet',
        },
        {
          label: 'Закрыты',
          value: data?.closed ?? 0,
          icon: 'closed',
          tone: 'green',
        },
      ]
    })

    const rows = computed<RequestRow[]>(() => requests.value.map(toRow))

    const loadMore = (): void => {
      limit.value += PAGE_SIZE
    }

    // Лимит не сбрасываем при поиске: возврат к пустому запросу сразу покажет
    // уже загруженные заявки, как и при переключении фильтров на других страницах.
    const { sentinel } = useInfiniteScroll({
      key: () => `${search.value.trim()}-${limit.value}`,
      canLoadMore: () => hasMore.value,
      loading: () => requestsQuery.isFetching.value,
      loadMore,
    })

    const isInitialLoading = computed(
      () => requestsQuery.isPending.value || statsQuery.isPending.value,
    )

    return () => (
      <section>
        <div class={styles.stats} aria-busy={isInitialLoading.value}>
          {isInitialLoading.value
            ? statTones.map((tone) => (
                <Island key={tone} class={`${styles.card} ${styles[tone]}`}>
                  <Skeleton circle width={72} height={72} />
                  <div class={styles.text}>
                    <Skeleton width={110} height={16} />
                    <Skeleton width={52} height={24} />
                  </div>
                </Island>
              ))
            : stats.value.map((stat) => (
                <Island key={stat.label} class={`${styles.card} ${styles[stat.tone] ?? ''}`}>
                  <span class={styles.iconCircle}>
                    <StatIcon name={stat.icon} />
                  </span>
                  <div class={styles.text}>
                    <span class={styles.label}>{stat.label}</span>
                    <span class={styles.value}>{stat.value}</span>
                  </div>
                </Island>
              ))}
        </div>

        <div class={styles.tableHeader}>
          <h2 class={styles.tableTitle}>Мои заявки</h2>

          <div class={styles.search}>
            <svg
              class={styles.searchIcon}
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="2" />
              <path
                d="m13.5 13.5 4 4"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            <Input
              class={styles.searchField}
              placeholder="Поиск"
              modelValue={searchInput.value}
              onUpdate:modelValue={(value: string) => {
                searchInput.value = value
              }}
            />
          </div>
        </div>

        <RequestTable rows={rows.value} loading={requestsQuery.isPending.value} />

        {requestsQuery.isFetching.value && !requestsQuery.isPending.value && (
          <div class={styles.loadingMore}>Загружаем…</div>
        )}
        <div ref={sentinel} class={styles.infiniteSentinel} aria-hidden="true" />
      </section>
    )
  },
})
