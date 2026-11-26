import Button from '@/ui-kit/Button/Button'
import Island from '@/ui-kit/Island'
import { defineComponent } from 'vue'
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

interface Row {
  number: string
  subject: string
  type: string
  status: string
  priority: string
  created: string
  sla: string
}

const rows: Row[] = [
  {
    number: 'А-123',
    subject: 'Не работает принтер',
    type: 'Инцидент',
    status: 'В работе',
    priority: 'Высокая',
    created: '01.01.2026',
    sla: '02:15:40',
  },
  {
    number: 'А-124',
    subject: 'Доступ к VPN',
    type: 'Запрос',
    status: 'На проверке',
    priority: 'Средняя',
    created: '02.01.2026',
    sla: '05:40:12',
  },
  {
    number: 'А-125',
    subject: 'Не открывается почта',
    type: 'Инцидент',
    status: 'Новая',
    priority: 'Высокая',
    created: '03.01.2026',
    sla: '01:12:05',
  },
  {
    number: 'А-126',
    subject: 'Замена монитора',
    type: 'Запрос',
    status: 'В работе',
    priority: 'Низкая',
    created: '05.01.2026',
    sla: '12:30:00',
  },
  {
    number: 'А-127',
    subject: 'Сбой подключения к 1С',
    type: 'Инцидент',
    status: 'Решена',
    priority: 'Критическая',
    created: '06.01.2026',
    sla: '00:45:18',
  },
  {
    number: 'А-128',
    subject: 'Установка ПО для отдела',
    type: 'Запрос',
    status: 'На проверке',
    priority: 'Средняя',
    created: '08.01.2026',
    sla: '08:20:44',
  },
  {
    number: 'А-129',
    subject: 'Потеря доступа к SharePoint',
    type: 'Инцидент',
    status: 'Закрыта',
    priority: 'Высокая',
    created: '10.01.2026',
    sla: '03:05:30',
  },
  {
    number: 'А-130',
    subject: 'Перенастройка телефона',
    type: 'Запрос',
    status: 'В работе',
    priority: 'Низкая',
    created: '12.01.2026',
    sla: '18:10:00',
  },
  {
    number: 'А-131',
    subject: 'Медленная работа сети',
    type: 'Инцидент',
    status: 'Новая',
    priority: 'Критическая',
    created: '15.01.2026',
    sla: '00:30:00',
  },
]

export default defineComponent({
  name: 'RequestTable',
  setup() {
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

          {rows.map((row) => (
            <div key={row.number} class={styles.tableRow} role="row">
              <div class={styles.cell} role="cell">
                {row.number}
              </div>
              <div class={styles.cell} role="cell">
                <span class={styles.subject}>{row.subject}</span>
                <span class={styles.rowType}>{row.type}</span>
              </div>
              <div class={styles.cell} role="cell">
                {row.status}
              </div>
              <div class={styles.cell} role="cell">
                {row.priority}
              </div>
              <div class={styles.cell} role="cell">
                {row.created}
              </div>
              <div class={styles.cell} role="cell">
                {row.sla}
              </div>
              <div class={`${styles.cell} ${styles.actionCell}`} role="cell">
                <Button variant="secondary" class={styles.openButton}>
                  Открыть
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Island>
    )
  },
})
