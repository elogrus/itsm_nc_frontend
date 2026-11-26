import { defineComponent } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import NavIcon, { type NavIconName } from './NavIcon'
import styles from './index.module.css'

interface NavItem {
  path: string
  label: string
  icon: NavIconName
}

const items: NavItem[] = [
  { path: '/', label: 'Главная', icon: 'home' },
  { path: '/request', label: 'Мои заявки', icon: 'requests' },
  { path: '/request-queue', label: 'Очередь заявок', icon: 'queue' },
  { path: '/notifications', label: 'Уведомления', icon: 'notifications' },
  { path: '/assets', label: 'Активы', icon: 'assets' },
  { path: '/admin', label: 'Администрирование', icon: 'admin' },
  { path: '/cmp', label: 'Компоненты', icon: 'components' },
]

export default defineComponent({
  name: 'SidebarNav',
  setup() {
    const route = useRoute()

    const isActive = (path: string): boolean => {
      if (path === '/') return route.path === '/'
      return route.path === path || route.path.startsWith(`${path}/`)
    }

    return () => (
      <nav class={styles.nav} aria-label="Основная навигация">
        <img class={styles.logo} src="/assets/logo.png" alt="ITSM NC" />

        <div class={styles.tabs}>
          {items.map((item) => {
            const active = isActive(item.path)

            return (
              <RouterLink
                key={item.path}
                to={item.path}
                class={active ? `${styles.tab} ${styles.tabActive}` : styles.tab}
                aria-current={active ? 'page' : undefined}
              >
                <NavIcon name={item.icon} />
                <span>{item.label}</span>
              </RouterLink>
            )
          })}
        </div>
      </nav>
    )
  },
})
