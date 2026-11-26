import Text from '@/ui-kit/Text'
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'RequestQueueView',
  setup() {
    return () => (
      <section style="padding: 32px;">
        <Text variant="heading1">Очередь заявок</Text>
        <Text variant="body1">Заготовка страницы очереди заявок.</Text>
      </section>
    )
  },
})
