import { computed, defineComponent, ref } from 'vue'
import styles from './index.module.css'

type Filter = 'all' | 'unread'

interface Notification {
  id: number
  title: string
  description: string
  date: string
  read: boolean
}

const notifications: Notification[] = [
  {
    id: 1,
    title: 'Новая заявка А-132',
    description: 'Создана заявка на доступ к ресурсам',
    date: '27.11.2026, 09:15',
    read: false,
  },
  {
    id: 2,
    title: 'Заявка А-131 взята в работу',
    description: 'Исполнитель Петров А.А. начал работу',
    date: '27.11.2026, 08:42',
    read: false,
  },
  {
    id: 3,
    title: 'Истекает срок SLA',
    description: 'По заявке А-128 срок SLA истекает через час',
    date: '26.11.2026, 17:30',
    read: false,
  },
  {
    id: 4,
    title: 'Добавлен комментарий',
    description: 'Иван Иванов оставил комментарий к заявке А-102',
    date: '26.11.2026, 15:12',
    read: false,
  },
  {
    id: 5,
    title: 'Заявка А-127 закрыта',
    description: 'Сбой подключения к 1С устранён',
    date: '25.11.2026, 14:05',
    read: true,
  },
  {
    id: 6,
    title: 'Заявка А-126 на проверке',
    description: 'Замена монитора ожидает подтверждения',
    date: '25.11.2026, 11:20',
    read: true,
  },
  {
    id: 7,
    title: 'Новое уведомление',
    description: 'Обновлены настройки Service Desk',
    date: '24.11.2026, 18:00',
    read: true,
  },
  {
    id: 8,
    title: 'Заявка А-124 решена',
    description: 'Доступ к VPN предоставлен',
    date: '24.11.2026, 12:35',
    read: true,
  },
  {
    id: 9,
    title: 'Заявка А-123 в работе',
    description: 'Проблема с принтером передана исполнителю',
    date: '23.11.2026, 16:48',
    read: true,
  },
  {
    id: 10,
    title: 'Профиль обновлён',
    description: 'Изменены данные отдела',
    date: '22.11.2026, 10:10',
    read: true,
  },
  {
    id: 11,
    title: 'Системное сообщение',
    description: 'Плановые работы завершены',
    date: '21.11.2026, 09:00',
    read: true,
  },
]

export default defineComponent({
  name: 'NotificationsView',
  setup() {
    const filter = ref<Filter>('all')
    const unreadCount = computed(() => notifications.filter((item) => !item.read).length)
    const visibleNotifications = computed(() =>
      filter.value === 'unread' ? notifications.filter((item) => !item.read) : notifications,
    )

    return () => (
      <section class={styles.page}>
        <div class={styles.filters}>
          <button
            type="button"
            class={styles.filterButton}
            onClick={() => {
              filter.value = 'all'
            }}
          >
            Все ({notifications.length})
          </button>
          <button
            type="button"
            class={styles.filterButton}
            onClick={() => {
              filter.value = 'unread'
            }}
          >
            Непрочитанные ({unreadCount.value})
          </button>
        </div>

        <div class={styles.list}>
          {visibleNotifications.value.map((item) => (
            <article class={styles.item} key={item.id}>
              <div class={styles.iconCircle}>
                <svg
                  class={styles.icon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                  <path d="M10 21h4" />
                </svg>
              </div>

              <div class={styles.content}>
                <div class={styles.titleRow}>
                  <div class={styles.title}>{item.title}</div>
                  {!item.read && <span class={styles.unreadDot} aria-label="Непрочитано" />}
                </div>
                <div class={styles.description}>{item.description}</div>
                <div class={styles.date}>{item.date}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    )
  },
})
