import { defineComponent, type PropType } from 'vue'
import styles from './index.module.css'

export type StatIconName = 'all' | 'inProgress' | 'review' | 'closed'

export default defineComponent({
  name: 'StatIcon',
  props: {
    name: {
      type: String as PropType<StatIconName>,
      required: true,
    },
  },
  setup(props) {
    return () => {
      const content = (() => {
        switch (props.name) {
          case 'all':
            return (
              <>
                <rect x="5" y="4" width="14" height="17" rx="2" />
                <path d="M9 4V3h6v1" />
                <path d="M9 10h6M9 14h6M9 18h4" />
              </>
            )
          case 'inProgress':
            return (
              <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </>
            )
          case 'review':
            return (
              <>
                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
                <circle cx="12" cy="12" r="3" />
              </>
            )
          case 'closed':
            return (
              <>
                <circle cx="12" cy="12" r="9" />
                <path d="m8 12 3 3 5-6" />
              </>
            )
        }
      })()

      return (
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
          {content}
        </svg>
      )
    }
  },
})
