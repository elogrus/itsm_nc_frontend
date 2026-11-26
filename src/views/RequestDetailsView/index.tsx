import Button from '@/ui-kit/Button/Button'
import Input from '@/ui-kit/Input'
import Island from '@/ui-kit/Island'
import { computed, defineComponent, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import styles from './index.module.css'

interface InfoRow {
  label: string
  value: string
}

interface Comment {
  author: string
  initials: string
  body: string
  date: string
}

const infoRows: InfoRow[] = [
  { label: 'Номер', value: 'А-102' },
  { label: 'Тип', value: 'Доступ к ресурсам' },
  { label: 'Статус', value: 'В работе' },
  { label: 'Критичность', value: 'Высокая' },
  { label: 'Дата создания', value: '10.10.2026, 18:26' },
  { label: 'Срок SLA', value: '13.12.2026, 22:00' },
]

const comments: Comment[] = [
  {
    author: 'Иван Иванов',
    initials: 'ИИ',
    body: 'Спасибо работает',
    date: '13.09.2026 10:12',
  },
  {
    author: 'Петров А.А. (Исполнитель)',
    initials: 'ПА',
    body: 'VPN успешно установлен',
    date: '13.09.2026 08:46',
  },
]

export default defineComponent({
  name: 'RequestDetailsView',
  setup() {
    const route = useRoute()

    // slug из маршрута /request/:id
    const requestId = computed(() => String(route.params.id ?? ''))
    const comment = ref('')

    return () => (
      <section class={styles.page} aria-label={`Заявка ${requestId.value}`}>
        <Island class={styles.left}>
          <RouterLink to="/request" class={styles.backLink}>
            <span aria-hidden="true">🡰</span> Назад к списку
          </RouterLink>

          <h2 class={styles.subject}>
            <strong class={styles.subjectNumber}>А-102</strong> Не работает VPN (Доступ к ресурсам)
          </h2>

          <div class={styles.meta}>
            <span>В работе</span>
            <span>Высокая</span>
            <span class={styles.created}>
              <svg
                class={styles.calendarIcon}
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M8 3v4M16 3v4M3 10h18" />
              </svg>
              <span>Создана: 10.10.2026, 18:26</span>
            </span>
          </div>

          <div class={styles.framedBlock}>
            <div class={styles.section}>
              <h3 class={styles.sectionTitle}>Описание заявки</h3>
              <p class={styles.sectionText}>Прошу установить новый VPN на рабочий компьютер</p>
            </div>

            <div class={styles.sectionDivider} />

            <div class={styles.section}>
              <h3 class={styles.sectionTitle}>Решение</h3>
              <p class={styles.sectionText}>
                Установлен VPN. Проверьте, пожалуйста, корректность работы
              </p>
            </div>
          </div>

          <div class={styles.framedBlock}>
            <div class={styles.section}>
              <h3 class={styles.commentsTitle}>Комментарии</h3>

              <div class={styles.comments}>
                {comments.map((comment) => (
                  <div class={styles.comment} key={`${comment.author}-${comment.date}`}>
                    <div class={styles.avatar} aria-hidden="true">
                      {comment.initials}
                    </div>
                    <div class={styles.commentContent}>
                      <div class={styles.commentAuthor}>{comment.author}</div>
                      <div class={styles.commentMessage}>
                        <div class={styles.commentBody}>{comment.body}</div>
                        <time class={styles.commentDate}>{comment.date}</time>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div class={styles.commentField}>
            <Input
              class={styles.commentInput}
              placeholder="Написать комментарий"
              modelValue={comment.value}
              onUpdate:modelValue={(value: string) => {
                comment.value = value
              }}
            />
            <Button
              variant="primary"
              class={styles.sendComment}
              aria-label="Отправить комментарий"
            >
              <span aria-hidden="true">&gt;</span>
            </Button>
          </div>
        </Island>

        <Island class={styles.panel}>
          <h1 class={styles.title}>Информация о заявке</h1>

          <div class={styles.info}>
            {infoRows.map((row) => (
              <div class={styles.row} key={row.label}>
                <span class={styles.label}>{row.label}</span>
                <span class={styles.value}>{row.value}</span>
              </div>
            ))}
          </div>

          <div class={styles.actions}>
            <Button variant="primary" class={styles.actionButton}>
              Проверить
            </Button>
            <Button variant="secondary" class={styles.actionButton}>
              Вернуть на доработку
            </Button>
          </div>
        </Island>
      </section>
    )
  },
})
