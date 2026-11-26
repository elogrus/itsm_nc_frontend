import Text from '@/ui-kit/Text'
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'AdminView',
  setup() {
    return () => (
      <section style="padding: 32px;">
        <Text variant="heading1">Администрирование</Text>
        <Text variant="body1">Заготовка страницы администрирования.</Text>
      </section>
    )
  },
})
