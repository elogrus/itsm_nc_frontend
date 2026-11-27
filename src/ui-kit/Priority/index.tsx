import { defineComponent } from 'vue'
import styles from './index.module.css'

export const PRIORITY = {
  CRITICAL: 'Критическая',
  HIGH: 'Высокая',
  MEDIUM: 'Средняя',
  LOW: 'Низкая',
} as const

const PRIORITY_CLASS: Record<string, string | undefined> = {
  [PRIORITY.CRITICAL]: styles.high,
  [PRIORITY.HIGH]: styles.high,
  [PRIORITY.MEDIUM]: styles.medium,
  [PRIORITY.LOW]: styles.low,
}

export default defineComponent({
  name: 'Priority',
  inheritAttrs: false,
  props: {
    value: {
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
        class={[styles.priority, PRIORITY_CLASS[props.value] ?? styles.default, props.class]}
      >
        {props.value}
      </span>
    )
  },
})
