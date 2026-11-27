import { computed, defineComponent, type CSSProperties, type PropType } from 'vue'
import styles from './index.module.css'

type Size = string | number

const toCssSize = (value: Size | undefined): string | undefined => {
  if (value === undefined) return undefined
  return typeof value === 'number' ? `${value}px` : value
}

export default defineComponent({
  name: 'Skeleton',
  inheritAttrs: false,
  props: {
    width: {
      type: [String, Number] as PropType<Size>,
      default: undefined,
    },
    height: {
      type: [String, Number] as PropType<Size>,
      default: undefined,
    },
    radius: {
      type: [String, Number] as PropType<Size>,
      default: undefined,
    },
    circle: {
      type: Boolean,
      default: false,
    },
    class: {
      type: String,
      default: '',
    },
  },
  setup(props, { attrs }) {
    const style = computed<CSSProperties>(() => ({
      width: toCssSize(props.width),
      height: toCssSize(props.height),
      borderRadius: props.circle ? '50%' : toCssSize(props.radius),
    }))

    return () => (
      <span
        {...attrs}
        class={[styles.skeleton, props.class]}
        style={style.value}
        aria-hidden="true"
      />
    )
  },
})
