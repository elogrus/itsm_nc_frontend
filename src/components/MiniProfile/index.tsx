import { defineComponent } from 'vue'
import styles from './index.module.css'

export default defineComponent({
  name: 'MiniProfile',
  setup() {
    return () => (
      <div class={styles.profile}>
        <span class={styles.avatar} aria-hidden="true">
          П
        </span>
        <span class={styles.name}>Пользователь</span>
      </div>
    )
  },
})
