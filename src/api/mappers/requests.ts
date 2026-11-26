import type {
  AssignableUserDto,
  AssignableUserModel,
  CommentDto,
  CommentModel,
  CommentsDto,
  CreateRequestResponseDto,
  CreateRequestResult,
  RequestDto,
  RequestFormDto,
  RequestFormFieldDto,
  RequestFormModel,
  RequestModel,
  TransitionDto,
  TransitionModel,
  TransitionsDto,
} from '@/api/types'
import { mapPage } from './common'
import {
  asArray,
  asBoolean,
  asJsonObject,
  asNullableDate,
  asNullableString,
  asString,
} from './utils'

export const mapRequest = (dto: RequestDto): RequestModel => ({
  id: asString(dto.issueKey),
  issueId: asString(dto.issueId ?? dto.issueKey),
  title: asString(dto.summary),
  type: asString(dto.requestType?.name),
  status: asString(dto.status),
  assignee: asNullableString(dto.assignee?.name),
  createdAt: asNullableDate(dto.createdDate),
  updatedAt: asNullableDate(dto.updatedDate),
  fields: asJsonObject(dto.requestFieldValues),
})

export const mapCreateRequestResult = (dto: CreateRequestResponseDto): CreateRequestResult => ({
  issueKey: asString(dto.issueKey),
})

export const mapRequestForm = (dto: RequestFormDto): RequestFormModel => ({
  fields: asArray<RequestFormFieldDto>(dto.values).map((field) => ({
    id: asString(field.fieldId),
    name: asString(field.name),
    required: asBoolean(field.required),
    type: asString(field.type),
    options: asArray<{ id: string; value: string }>(field.availableValues).map((option) => ({
      id: asString(option.id),
      value: asString(option.value),
    })),
  })),
})

export const mapAssignableUser = (dto: AssignableUserDto): AssignableUserModel => ({
  name: asString(dto.name),
  displayName: asString(dto.displayName ?? dto.name),
  active: asBoolean(dto.active, true),
})

export const mapTransition = (dto: TransitionDto): TransitionModel => ({
  id: asString(dto.id),
  name: asString(dto.name),
  toId: asNullableString(dto.to?.id),
  toName: asNullableString(dto.to?.name),
  fields: asJsonObject(dto.fields),
})

export const mapTransitions = (dto: TransitionsDto): TransitionModel[] =>
  asArray<TransitionDto>(dto.transitions).map(mapTransition)

export const mapComment = (dto: CommentDto): CommentModel => ({
  id: asString(dto.id),
  body: asString(dto.body),
  isPublic: asBoolean(dto.public),
  createdAt: asNullableDate(dto.created),
  author: asNullableString(dto.author?.name),
})

export const mapComments = (dto: CommentsDto) => {
  const values = asArray<CommentDto>(dto.values)
  const source = values.length ? values : asArray<CommentDto>(dto.comments)
  return mapPage({ ...dto, values: source }, mapComment)
}
