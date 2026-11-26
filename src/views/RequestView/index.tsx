import Input from '@/ui-kit/Input'
import Island from '@/ui-kit/Island'
import { defineComponent, ref } from 'vue'
import RequestTable from './RequestTable'
import StatIcon, { type StatIconName } from './StatIcon'
import styles from './index.module.css'

type StatTone = 'blue' | 'amber' | 'violet' | 'green'

interface Stat {
  label: string
  value: number
  icon: StatIconName
  tone: StatTone
}

const stats: Stat[] = [
  { label: 'Всего заявок', value: 128, icon: 'all', tone: 'blue' },
  { label: 'В работе', value: 24, icon: 'inProgress', tone: 'amber' },
  { label: 'На проверке', value: 7, icon: 'review', tone: 'violet' },
  { label: 'Закрыты', value: 96, icon: 'closed', tone: 'green' },
]

export default defineComponent({
  name: 'RequestView',
  setup() {
    const search = ref('')

    return () => (
      <section>
        <div class={styles.stats}>
          {stats.map((stat) => (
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

        <RequestTable />
      </section>
    )
  },
})
