import Text from '@/ui-kit/Text'
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'RequestView',
  setup() {
    return () => (
      <section>
        <Text variant="heading1">Мои заявки</Text>
        <Text variant="body1">Заготовка страницы со списком заявок.</Text>
      </section>
    )
  },
})
