import { defineComponent } from 'vue'
import styles from './index.module.css'

export const REQUEST_STATUS = {
  IN_PROGRESS: 'В работе',
  REVIEW: 'На проверке',
  CLOSED: 'Закрыта',
} as const

export type RequestStatus = (typeof REQUEST_STATUS)[keyof typeof REQUEST_STATUS]

const STATUS_CLASS: Record<string, string | undefined> = {
  [REQUEST_STATUS.IN_PROGRESS]: styles.inProgress,
  [REQUEST_STATUS.REVIEW]: styles.review,
  [REQUEST_STATUS.CLOSED]: styles.closed,
}

export default defineComponent({
  name: 'Badge',
  inheritAttrs: false,
  props: {
    status: {
      type: String,
      required: true,
    },
    class: {
      type: String,
      default: '',
    },
  },
  setup(props, { attrs }) {
    return () => (
      <span
        {...attrs}
        class={[styles.badge, STATUS_CLASS[props.status] ?? styles.neutral, props.class]}
      >
        <span class={styles.dot} aria-hidden="true" />
        {props.status}
      </span>
    )
  },
})
