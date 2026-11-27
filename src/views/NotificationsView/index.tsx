import { getMockNotifications } from '@/api/mocks'
import Skeleton from '@/ui-kit/Skeleton'
import { formatDateTime } from '@/utils/format'
import { useQuery } from '@tanstack/vue-query'
import { computed, defineComponent, ref } from 'vue'
import styles from './index.module.css'

type Filter = 'all' | 'unread'

export default defineComponent({
  name: 'NotificationsView',
  setup() {
    const filter = ref<Filter>('all')
    const notificationsQuery = useQuery({
      queryKey: ['notifications'],
      queryFn: getMockNotifications,
    })

    const notifications = computed(() => notificationsQuery.data.value ?? [])
    const unreadCount = computed(() => notifications.value.filter((item) => !item.read).length)
    const visibleNotifications = computed(() =>
      filter.value === 'unread'
        ? notifications.value.filter((item) => !item.read)
        : notifications.value,
    )

    const renderSkeleton = () => (
      <>
        <div class={styles.filters}>
          <Skeleton width={128} height={46} radius={16} />
          <Skeleton width={210} height={46} radius={16} />
        </div>

        <div class={styles.list}>
          {Array.from({ length: 5 }, (_, index) => (
            <article class={styles.item} key={`skeleton-${index}`}>
              <Skeleton class={styles.skeletonIconCircle} circle width={60} height={60} />
              <div class={styles.content}>
                <Skeleton width={220} height={18} />
                <Skeleton width="75%" height={16} />
                <Skeleton width={120} height={16} />
              </div>
            </article>
          ))}
        </div>
      </>
    )

    return () => (
      <section class={styles.page} aria-busy={notificationsQuery.isPending.value}>
        {notificationsQuery.isPending.value ? (
          renderSkeleton()
        ) : (
          <>
            <div class={styles.filters}>
              <button
                type="button"
                class={styles.filterButton}
                onClick={() => {
                  filter.value = 'all'
                }}
              >
                Все ({notifications.value.length})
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
                    <div class={styles.date}>{formatDateTime(item.createdAt)}</div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    )
  },
})
