import Text from '@/ui-kit/Text'
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'AssetsView',
  setup() {
    return () => (
      <section style="padding: 32px;">
        <Text variant="heading1">Активы</Text>
        <Text variant="body1">Заготовка страницы с активами.</Text>
      </section>
    )
  },
})
