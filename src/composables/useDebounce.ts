import { onBeforeUnmount, ref, watch, type Ref } from 'vue'

/** Возвращает значение source, обновляющееся не чаще чем через delayMs после последнего изменения. */
export const useDebounce = <T>(source: Ref<T>, delayMs: number): Ref<T> => {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    if (timer !== undefined) clearTimeout(timer)

    timer = setTimeout(() => {
      debounced.value = value
    }, delayMs)
  })

  onBeforeUnmount(() => {
    if (timer !== undefined) clearTimeout(timer)
  })

  return debounced
}
