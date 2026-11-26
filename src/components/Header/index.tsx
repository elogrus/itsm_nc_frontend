import { computed, defineComponent } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import MiniProfile from '@/components/MiniProfile'
import Text from '@/ui-kit/Text'
import styles from './index.module.css'

interface Crumb {
  label: string
  to?: string
}

const SEGMENT_LABELS: Record<string, string> = {
  request: 'Мои заявки',
  'request-queue': 'Очередь заявок',
  notifications: 'Уведомления',
  assets: 'Активы',
  admin: 'Администрирование',
  cmp: 'Компоненты',
}

export default defineComponent({
  name: 'Header',
  setup() {
    const route = useRoute()

    const crumbs = computed<Crumb[]>(() => {
      if (route.path === '/') return [{ label: 'Главная' }]

      const segments = route.path.split('/').filter(Boolean)
      const result: Crumb[] = []
      let currentPath = ''
      const isRequestDetail = segments[0] === 'request' && segments.length > 1

      segments.forEach((segment, index) => {
        currentPath += `/${segment}`
        const isLast = index === segments.length - 1

        let label = isLast
          ? String(route.meta.title ?? SEGMENT_LABELS[segment] ?? segment)
          : (SEGMENT_LABELS[segment] ?? segment)

        if (isRequestDetail && isLast) {
          label = `Заявка ${String(route.params.id ?? '').toUpperCase()}`
        }

        result.push({ label, to: isLast ? undefined : currentPath })
      })

      return result
    })

    return () => (
      <header class={styles.header}>
        <nav class={styles.breadcrumbs} aria-label="Хлебные крошки">
          {crumbs.value.map((crumb, index) => (
            <span class={styles.item} key={`${crumb.label}-${index}`}>
              {index > 0 && (
                <svg
                  class={styles.separator}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              )}

              {crumb.to ? (
                <RouterLink class={styles.crumb} to={crumb.to}>
                  <Text variant="heading1" as="span" class={styles.crumbText}>
                    {crumb.label}
                  </Text>
                </RouterLink>
              ) : (
                <span class={styles.current} aria-current="page">
                  <Text variant="heading1" as="span" class={styles.crumbText}>
                    {crumb.label}
                  </Text>
                </span>
              )}
            </span>
          ))}
        </nav>

        <MiniProfile />
      </header>
    )
  },
})
