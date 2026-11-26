import { defineComponent, type PropType } from 'vue'
import styles from './index.module.css'

export type NavIconName =
  | 'home'
  | 'requests'
  | 'notifications'
  | 'queue'
  | 'assets'
  | 'admin'
  | 'components'

export default defineComponent({
  name: 'NavIcon',
  props: {
    name: {
      type: String as PropType<NavIconName>,
      required: true,
    },
  },
  setup(props) {
    return () => {
      const content = (() => {
        switch (props.name) {
          case 'home':
            return (
              <>
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5 9.5V21h14V9.5" />
                <path d="M9 21v-6h6v6" />
              </>
            )
          case 'requests':
            return (
              <>
                <rect x="5" y="4" width="14" height="17" rx="2" />
                <path d="M9 4V3h6v1" />
                <path d="M9 10h6M9 14h6M9 18h4" />
              </>
            )
          case 'notifications':
            return (
              <>
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                <path d="M10 21h4" />
              </>
            )
          case 'queue':
            return (
              <>
                <path d="M4 6h16M4 12h16M4 18h10" />
                <circle cx="19" cy="18" r="2" />
              </>
            )
          case 'assets':
            return (
              <>
                <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                <path d="M3 8v8l9 5 9-5V8" />
                <path d="M12 13v8" />
              </>
            )
          case 'admin':
            return (
              <>
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1-2.7 2.7-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21h-4v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1L4.6 17l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3v-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8L4.6 7 7.3 4.3l.1.1a1.6 1.6 0 0 0 1.8.3A1.6 1.6 0 0 0 10.2 3V3h4v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1L19.8 7l-.1.1a1.6 1.6 0 0 0-.3 1.8 1.6 1.6 0 0 0 1.5 1h.2v4h-.2a1.6 1.6 0 0 0-1.5 1Z" />
              </>
            )
          case 'components':
            return (
              <>
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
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
