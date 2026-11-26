import { deskHttp } from './client'
import {
  mapAssignableUser,
  mapComment,
  mapComments,
  mapCreateRequestResult,
  mapDeskUser,
  mapPage,
  mapRequest,
  mapRequestForm,
  mapTransitions,
} from './mappers'
import { asArray } from './mappers/utils'
import type {
  AddCommentPayload,
  AssigneePayload,
  AssignableUserDto,
  AssignableUserModel,
  ChangeStatusPayload,
  CommentDto,
  CommentModel,
  CommentsDto,
  CreateRequestPayload,
  CreateRequestResult,
  CreateRequestResponseDto,
  DeskUserDto,
  DeskUserModel,
  GetAssignableUsersParams,
  GetCommentsParams,
  GetRequestsParams,
  Page,
  PageDto,
  RequestDto,
  RequestFormDto,
  RequestFormModel,
  RequestModel,
  TransitionsDto,
  TransitionsExpand,
  TransitionModel,
} from './types'

export const getDeskMe = async (): Promise<DeskUserModel> => {
  const dto = await deskHttp.get<DeskUserDto>('/api/me')
  return mapDeskUser(dto)
}

export const getRequestFields = async (
  deskId: string,
  typeId: string,
): Promise<RequestFormModel> => {
  const dto = await deskHttp.get<RequestFormDto>(
    `/rest/servicedeskapi/servicedesk/${encodeURIComponent(deskId)}` +
      `/requesttype/${encodeURIComponent(typeId)}/field`,
  )

  return mapRequestForm(dto)
}

export const getRequests = async (
  params: GetRequestsParams = {},
): Promise<Page<RequestModel>> => {
  const dto = await deskHttp.get<PageDto<RequestDto>>('/rest/servicedeskapi/request', {
    query: {
      start: params.start,
      limit: params.limit,
      requestStatus: params.requestStatus,
    },
  })

  return mapPage(dto, mapRequest)
}

export const createRequest = async (payload: CreateRequestPayload): Promise<CreateRequestResult> => {
  const dto = await deskHttp.post<CreateRequestResponseDto>('/rest/servicedeskapi/request', payload)
  return mapCreateRequestResult(dto)
}

export const getRequest = async (key: string): Promise<RequestModel> => {
  const dto = await deskHttp.get<RequestDto>(
    `/rest/servicedeskapi/request/${encodeURIComponent(key)}`,
  )

  return mapRequest(dto)
}

export const getAssignableUsers = async (
  params: GetAssignableUsersParams = {},
): Promise<AssignableUserModel[]> => {
  const dto = await deskHttp.get<AssignableUserDto[]>('/rest/api/2/user/assignable/search', {
    query: {
      username: params.username,
      issueKey: params.issueKey,
      project: params.project,
      maxResults: params.maxResults,
    },
  })

  return asArray<AssignableUserDto>(dto).map(mapAssignableUser)
}

export const assignIssue = async (key: string, payload: AssigneePayload): Promise<void> => {
  await deskHttp.put<void>(
    `/rest/api/2/issue/${encodeURIComponent(key)}/assignee`,
    payload,
  )
}

export const getTransitions = async (
  key: string,
  expand?: TransitionsExpand,
): Promise<TransitionModel[]> => {
  const dto = await deskHttp.get<TransitionsDto>(
    `/rest/api/2/issue/${encodeURIComponent(key)}/transitions`,
    { query: { expand } },
  )

  return mapTransitions(dto)
}

export const changeStatus = async (key: string, payload: ChangeStatusPayload): Promise<void> => {
  await deskHttp.post<void>(
    `/rest/api/2/issue/${encodeURIComponent(key)}/transitions`,
    payload,
  )
}

export const getComments = async (
  key: string,
  params: GetCommentsParams = {},
): Promise<Page<CommentModel>> => {
  const dto = await deskHttp.get<CommentsDto>(
    `/rest/servicedeskapi/request/${encodeURIComponent(key)}/comment`,
    { query: { start: params.start, limit: params.limit } },
  )

  return mapComments(dto)
}

export const addComment = async (
  key: string,
  payload: AddCommentPayload,
): Promise<CommentModel> => {
  const dto = await deskHttp.post<CommentDto>(
    `/rest/servicedeskapi/request/${encodeURIComponent(key)}/comment`,
    payload,
  )

  return mapComment(dto)
}
