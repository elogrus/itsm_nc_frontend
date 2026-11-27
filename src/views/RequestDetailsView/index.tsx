import { getMockComments, getMockRequest } from '@/api/mocks'
import Badge from '@/ui-kit/Badge'
import Button from '@/ui-kit/Button/Button'
import Input from '@/ui-kit/Input'
import Island from '@/ui-kit/Island'
import Priority from '@/ui-kit/Priority'
import Skeleton from '@/ui-kit/Skeleton'
import { formatDateTime } from '@/utils/format'
import { useQuery } from '@tanstack/vue-query'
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

const fieldText = (value: unknown): string => (typeof value === 'string' ? value : '')

const getInitials = (author: string): string => {
  const parts = author.trim().split(/\s+/)
  return `${parts[0]?.[0] ?? ''}${parts[1]?.[0] ?? ''}`.toLocaleUpperCase('ru-RU')
}

export default defineComponent({
  name: 'RequestDetailsView',
  setup() {
    const route = useRoute()

    // slug из маршрута /request/:id
    const requestId = computed(() => String(route.params.id ?? ''))
    const comment = ref('')

    const requestQuery = useQuery({
      queryKey: computed(() => ['request', requestId.value] as const),
      queryFn: () => getMockRequest(requestId.value),
      enabled: computed(() => Boolean(requestId.value)),
    })

    const commentsQuery = useQuery({
      queryKey: computed(() => ['comments', requestId.value] as const),
      queryFn: () => getMockComments(requestId.value),
      enabled: computed(() => Boolean(requestId.value)),
    })

    const request = computed(() => requestQuery.data.value)

    const subjectLine = computed(() => {
      const current = request.value
      return current ? `${current.title} (${current.type})` : ''
    })

    const priority = computed(() => fieldText(request.value?.fields.priority))
    const created = computed(() => formatDateTime(request.value?.createdAt))
    const description = computed(() => fieldText(request.value?.fields.description))
    const resolution = computed(() => fieldText(request.value?.fields.resolution))

    const infoRows = computed<InfoRow[]>(() => {
      const current = request.value
      if (!current) return []

      return [
        { label: 'Номер', value: current.id },
        { label: 'Тип', value: current.type },
        { label: 'Статус', value: current.status },
        { label: 'Критичность', value: priority.value },
        { label: 'Дата создания', value: created.value },
        { label: 'Срок SLA', value: fieldText(current.fields.sla) },
      ]
    })

    const comments = computed<Comment[]>(() =>
      (commentsQuery.data.value?.items ?? []).map((item) => {
        const author = item.author ?? 'Неизвестный'
        return {
          author,
          initials: getInitials(author),
          body: item.body,
          date: formatDateTime(item.createdAt),
        }
      }),
    )

    const renderSkeleton = () => (
      <section class={styles.page} aria-busy="true">
        <Island class={styles.left}>
          <Skeleton width={150} height={20} />

          <div class={styles.skeletonSubject}>
            <Skeleton width={110} height={30} />
            <Skeleton width={300} height={30} />
          </div>

          <div class={styles.meta}>
            <Skeleton width={110} height={38} radius={8} />
            <Skeleton width={78} height={20} />
            <Skeleton width={210} height={20} />
          </div>

          <div class={styles.framedBlock}>
            <div class={styles.section}>
              <Skeleton width={160} height={20} />
              <Skeleton class={styles.skeletonText} width="90%" height={20} />
              <Skeleton class={styles.skeletonText} width="65%" height={20} />
            </div>
            <div class={styles.sectionDivider} />
            <div class={styles.section}>
              <Skeleton width={100} height={20} />
              <Skeleton class={styles.skeletonText} width="80%" height={20} />
            </div>
          </div>

          <div class={styles.framedBlock}>
            <div class={styles.section}>
              <Skeleton width={140} height={24} />
              <div class={styles.comments}>
                {Array.from({ length: 2 }, (_, index) => (
                  <div class={styles.comment} key={`comment-${index}`}>
                    <Skeleton circle width={40} height={40} />
                    <div class={styles.commentContent}>
                      <Skeleton width={150} height={16} />
                      <div class={styles.commentMessage}>
                        <Skeleton height={48} radius={8} />
                      </div>
                      <Skeleton class={styles.skeletonDate} width={110} height={14} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div class={styles.commentField}>
            <Skeleton height={48} radius={9999} />
          </div>
        </Island>

        <Island class={styles.panel}>
          <Skeleton class={styles.skeletonPanelTitle} width={280} height={30} />

          <div class={styles.info}>
            {Array.from({ length: 6 }, (_, index) => (
              <div class={styles.row} key={`info-${index}`}>
                <Skeleton width={110} height={18} />
                <Skeleton width={150} height={18} />
              </div>
            ))}
          </div>

          <div class={styles.actions}>
            <Skeleton height={40} radius={6} />
            <Skeleton height={40} radius={6} />
          </div>
        </Island>
      </section>
    )

    return () => {
      if (requestQuery.isPending.value) {
        return renderSkeleton()
      }

      if (requestQuery.isError.value || !request.value) {
        return <section class={styles.page}>Не удалось загрузить заявку</section>
      }

      return (
        <section class={styles.page} aria-label={`Заявка ${requestId.value}`}>
          <Island class={styles.left}>
            <RouterLink to="/request" class={styles.backLink}>
              <span aria-hidden="true">🡰</span> Назад к списку
            </RouterLink>

            <h2 class={styles.subject}>
              <strong class={styles.subjectNumber}>{requestId.value}</strong> {subjectLine.value}
            </h2>

            <div class={styles.meta}>
              <Badge status={request.value.status} />
              <Priority value={priority.value} />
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
                <span>Создана: {created.value}</span>
              </span>
            </div>

            <div class={styles.framedBlock}>
              <div class={styles.section}>
                <h3 class={styles.sectionTitle}>Описание заявки</h3>
                <p class={styles.sectionText}>{description.value}</p>
              </div>

              <div class={styles.sectionDivider} />

              <div class={styles.section}>
                <h3 class={styles.sectionTitle}>Решение</h3>
                <p class={styles.sectionText}>{resolution.value}</p>
              </div>
            </div>

            <div class={styles.framedBlock}>
              <div class={styles.section}>
                <h3 class={styles.commentsTitle}>Комментарии</h3>

                <div class={styles.comments}>
                  {comments.value.map((item) => (
                    <div class={styles.comment} key={`${item.author}-${item.date}`}>
                      <div class={styles.avatar} aria-hidden="true">
                        {item.initials}
                      </div>
                      <div class={styles.commentContent}>
                        <div class={styles.commentAuthor}>{item.author}</div>
                        <div class={styles.commentMessage}>
                          <div class={styles.commentBody}>{item.body}</div>
                          <time class={styles.commentDate}>{item.date}</time>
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
              {infoRows.value.map((row) => (
                <div class={styles.row} key={row.label}>
                  <span class={styles.label}>{row.label}</span>
                  {row.label === 'Статус' ? (
                    <Badge status={row.value} />
                  ) : row.label === 'Критичность' ? (
                    <Priority value={row.value} />
                  ) : (
                    <span class={styles.value}>{row.value}</span>
                  )}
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
    }
  },
})
