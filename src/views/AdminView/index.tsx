import Text from '@/ui-kit/Text'
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'AdminView',
  setup() {
    return () => (
      <section>
        <Text variant="heading1">Администрирование</Text>
        <Text variant="body1">Заготовка страницы администрирования.</Text>
      </section>
    )
  },
})
