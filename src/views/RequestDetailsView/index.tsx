import Text from '@/ui-kit/Text'
import { computed, defineComponent } from 'vue'
import { useRoute } from 'vue-router'

export default defineComponent({
  name: 'RequestDetailsView',
  setup() {
    const route = useRoute()

    // slug из маршрута /request/:id
    const requestId = computed(() => String(route.params.id ?? ''))

    return () => (
      <section style="padding: 32px;">
        <Text variant="heading1">Заявка</Text>
        <Text variant="body1">ID заявки из URL: {requestId.value}</Text>
        <Text variant="body2">Заготовка страницы конкретной заявки.</Text>
      </section>
    )
  },
})
