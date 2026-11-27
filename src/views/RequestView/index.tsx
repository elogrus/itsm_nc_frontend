import { getMockRequests } from '@/api/mocks'
import type { RequestModel } from '@/api/types'
import { REQUEST_STATUS } from '@/ui-kit/Badge'
import Input from '@/ui-kit/Input'
import Island from '@/ui-kit/Island'
import Skeleton from '@/ui-kit/Skeleton'
import { formatDate } from '@/utils/format'
import { useQuery } from '@tanstack/vue-query'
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
    const search = ref('')
    const requestsQuery = useQuery({ queryKey: ['requests'], queryFn: getMockRequests })

    const requests = computed(() => requestsQuery.data.value?.items ?? [])

    const stats = computed<Stat[]>(() => {
      const items = requests.value
      return [
        { label: 'Всего заявок', value: items.length, icon: 'all', tone: 'blue' },
        {
          label: 'В работе',
          value: items.filter((item) => item.status === REQUEST_STATUS.IN_PROGRESS).length,
          icon: 'inProgress',
          tone: 'amber',
        },
        {
          label: 'На проверке',
          value: items.filter((item) => item.status === REQUEST_STATUS.REVIEW).length,
          icon: 'review',
          tone: 'violet',
        },
        {
          label: 'Закрыты',
          value: items.filter((item) => item.status === REQUEST_STATUS.CLOSED).length,
          icon: 'closed',
          tone: 'green',
        },
      ]
    })

    const rows = computed<RequestRow[]>(() => {
      const query = search.value.trim().toLocaleLowerCase('ru-RU')
      return requests.value
        .filter(
          (request) =>
            !query ||
            request.id.toLocaleLowerCase('ru-RU').includes(query) ||
            request.title.toLocaleLowerCase('ru-RU').includes(query),
        )
        .map(toRow)
    })

    return () => (
      <section>
        <div class={styles.stats} aria-busy={requestsQuery.isPending.value}>
          {requestsQuery.isPending.value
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
              modelValue={search.value}
              onUpdate:modelValue={(value: string) => {
                search.value = value
              }}
            />
          </div>
        </div>

        <RequestTable rows={rows.value} loading={requestsQuery.isPending.value} />
      </section>
    )
  },
})
