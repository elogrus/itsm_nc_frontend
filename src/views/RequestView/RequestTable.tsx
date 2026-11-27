import Badge from '@/ui-kit/Badge'
import Island from '@/ui-kit/Island'
import Priority from '@/ui-kit/Priority'
import Skeleton from '@/ui-kit/Skeleton'
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router'
import styles from './index.module.css'

const columns = [
  { key: 'number', label: 'Номер' },
  { key: 'subject', label: 'Тема и тип' },
  { key: 'status', label: 'Статус' },
  { key: 'priority', label: 'Критичность' },
  { key: 'created', label: 'Дата создания' },
  { key: 'sla', label: 'Срок SLA' },
  { key: 'empty', label: '' },
] as const

export interface RequestRow {
  id: string
  subject: string
  type: string
  status: string
  priority: string
  created: string
  sla: string
}

export default defineComponent({
  name: 'RequestTable',
  props: {
    rows: {
      type: Array as () => RequestRow[],
      required: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  setup(props) {
    const router = useRouter()

    const openRequest = (id: string): void => {
      void router.push(`/request/${encodeURIComponent(id)}`)
    }

    const renderSkeletonRows = () =>
      Array.from({ length: 10 }, (_, index) => (
        <div class={styles.tableRow} role="row" key={`skeleton-${index}`}>
          <div class={styles.cell} role="cell">
            <Skeleton width={44} height={20} />
          </div>
          <div class={styles.cell} role="cell">
            <Skeleton class={styles.subject} width={190} height={20} />
            <Skeleton class={styles.rowType} width={90} height={14} />
          </div>
          <div class={styles.cell} role="cell">
            <Skeleton width={104} height={38} radius={8} />
          </div>
          <div class={styles.cell} role="cell">
            <Skeleton width={78} height={20} />
          </div>
          <div class={styles.cell} role="cell">
            <Skeleton width={92} height={20} />
          </div>
          <div class={styles.cell} role="cell">
            <Skeleton width={70} height={20} />
          </div>
          <div class={`${styles.cell} ${styles.actionCell}`} role="cell">
            <Skeleton width="100%" height={36} radius={6} />
          </div>
        </div>
      ))

    return () => (
      <Island class={styles.tableIsland}>
        <div class={styles.table} role="table">
          <div class={styles.tableRow} role="row">
            {columns.map((column) => (
              <div key={column.key} class={styles.headerCell} role="columnheader">
                {column.label}
              </div>
            ))}
          </div>

          {props.loading ? (
            renderSkeletonRows()
          ) : (
            props.rows.map((row) => (
              <div key={row.id} class={styles.tableRow} role="row">
                <div class={styles.cell} role="cell">
                  {row.id}
                </div>
                <div class={styles.cell} role="cell">
                  <span class={styles.subject}>{row.subject}</span>
                  <span class={styles.rowType}>{row.type}</span>
                </div>
                <div class={styles.cell} role="cell">
                  <Badge status={row.status} />
                </div>
                <div class={styles.cell} role="cell">
                  <Priority value={row.priority} />
                </div>
                <div class={styles.cell} role="cell">
                  {row.created}
                </div>
                <div class={styles.cell} role="cell">
                  {row.sla}
                </div>
                <div class={`${styles.cell} ${styles.actionCell}`} role="cell">
                  <button
                    type="button"
                    class={styles.openButton}
                    onClick={() => openRequest(row.id)}
                  >
                    Открыть
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </Island>
    )
  },
})
