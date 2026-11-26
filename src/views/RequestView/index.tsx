import Text from '@/ui-kit/Text'
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'RequestView',
  setup() {
    return () => (
      <section style="padding: 32px;">
        <Text variant="heading1">Заявки</Text>
        <Text variant="body1">Заготовка страницы со списком заявок.</Text>
      </section>
    )
  },
})
