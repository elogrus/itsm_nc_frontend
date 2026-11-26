import Header from '@/components/Header'
import SidebarNav from '@/components/SidebarNav'
import { computed, defineComponent } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import styles from './App.module.css'

export default defineComponent({
  name: 'App',
  setup() {
    const route = useRoute()
    const showShell = computed(() => !route.meta.hideShell)

    return () => (
      <>
        {showShell.value && <SidebarNav />}
        <main class={showShell.value ? styles.withNavbar : undefined}>
          {showShell.value && <Header />}
          <div class={showShell.value ? styles.content : undefined}>
            <RouterView />
          </div>
        </main>
      </>
    )
  },
})
