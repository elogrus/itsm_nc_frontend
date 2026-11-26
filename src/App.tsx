import { defineComponent } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

export default defineComponent({
  name: 'App',
  setup() {
    return () => (
      <>
        <header style="position: fixed; opacity: 0.5; width: 100%;">
          <nav style="padding: 10px 20px; background-color: #696969; color: #FFFFFF; display: flex; gap: 20px;">
            <RouterLink style="color: #FFFFFF" to="/">
              Главная
            </RouterLink>
            <RouterLink style="color: #FFFFFF" to="/cmp">
              Компоненты
            </RouterLink>
            <RouterLink style="color: #FFFFFF" to="/request">
              Заявки
            </RouterLink>
            <RouterLink style="color: #FFFFFF" to="/request/1">
              Заявка №1
            </RouterLink>
            <RouterLink style="color: #FFFFFF" to="/notifications">
              Уведомления
            </RouterLink>
            <RouterLink style="color: #FFFFFF" to="/request-queue">
              Очередь заявок
            </RouterLink>
            <RouterLink style="color: #FFFFFF" to="/assets">
              Активы
            </RouterLink>
            <RouterLink style="color: #FFFFFF" to="/admin">
              Администрирование
            </RouterLink>
          </nav>
        </header>

        <main>
          <RouterView />
        </main>
      </>
    )
  },
})
