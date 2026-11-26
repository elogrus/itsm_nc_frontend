import Text from '@/ui-kit/Text'
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'NotificationsView',
  setup() {
    return () => (
      <section>
        <Text variant="heading1">Уведомления</Text>
        <Text variant="body1">Заготовка страницы с уведомлениями.</Text>
      </section>
    )
  },
})
