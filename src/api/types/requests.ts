import type { JsonObject, PageDto } from './common'

export type RequestStatusFilterDto = 'ALL_REQUESTS' | 'OPEN_REQUESTS' | 'CLOSED_REQUESTS'
export type TransitionsExpand = 'transitions.fields'

export interface GetRequestsParams {
  start?: number
  limit?: number
  requestStatus?: RequestStatusFilterDto
  /** Только для мокового запроса: фильтр по номеру или теме. */
  search?: string
}

export interface RequestStats {
  total: number
  inProgress: number
  review: number
  closed: number
}

export interface RequestUserDto {
  name: string
  displayName?: string
}

/** Карточка обращения. Схема ответа в Swagger не задана — состав полей из документации стенда. */
export interface RequestDto {
  issueId?: string
  issueKey: string
  summary: string
  requestType?: { id: string; name: string } | null
  status?: string
  assignee?: RequestUserDto | null
  createdDate?: string
  updatedDate?: string
  requestFieldValues?: JsonObject
}

export interface RequestModel {
  id: string
  issueId: string
  title: string
  type: string
  status: string
  assignee: string | null
  createdAt: Date | null
  updatedAt: Date | null
  fields: JsonObject
}

export interface CreateRequestPayload {
  serviceDeskId: string
  requestTypeId: string
  requestFieldValues: JsonObject
  requestParticipants?: string[]
  raiseOnBehalfOf?: string
}

export interface CreateRequestResponseDto {
  issueKey: string
}

export interface CreateRequestResult {
  issueKey: string
}

export interface RequestFormFieldValueDto {
  id: string
  value: string
}

export interface RequestFormFieldDto {
  fieldId: string
  name: string
  required: boolean
  type?: string
  availableValues?: RequestFormFieldValueDto[]
}

export interface RequestFormDto {
  values: RequestFormFieldDto[]
}

export interface RequestFormModel {
  fields: Array<{
    id: string
    name: string
    required: boolean
    type: string
    options: Array<{ id: string; value: string }>
  }>
}

export interface GetAssignableUsersParams {
  username?: string
  issueKey?: string
  project?: string
  maxResults?: number
}

export interface AssignableUserDto {
  name: string
  displayName?: string
  active?: boolean
}

export interface AssignableUserModel {
  name: string
  displayName: string
  active: boolean
}

export interface AssigneePayload {
  name: string | null
}

export interface TransitionDto {
  id: string
  name: string
  to?: { id: string; name: string }
  fields?: JsonObject
}

export interface TransitionsDto {
  transitions: TransitionDto[]
}

export interface TransitionModel {
  id: string
  name: string
  toId: string | null
  toName: string | null
  fields: JsonObject
}

export interface ChangeStatusPayload {
  transition: { id: string }
  fields?: { resolution?: { id: string } }
}

export interface GetCommentsParams {
  start?: number
  limit?: number
}

export interface CommentDto {
  id: string
  body: string
  public: boolean
  created?: string
  author?: RequestUserDto
}

/** В ответе может быть как values (пагинация), так и comments — поддерживаем оба варианта. */
export interface CommentsDto extends PageDto<CommentDto> {
  comments?: CommentDto[]
}

export interface CommentModel {
  id: string
  body: string
  isPublic: boolean
  createdAt: Date | null
  author: string | null
}

export interface AddCommentPayload {
  body: string
  public: boolean
}
