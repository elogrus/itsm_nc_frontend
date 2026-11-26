import { http } from './client'
import { mapPaginated, mapRequest, toRequestPriorityDto, toRequestStatusDto } from './mappers'
import type {
  CreateRequestPayload,
  GetRequestsParams,
  Paginated,
  PaginationDto,
  RequestDto,
  RequestModel,
} from './types'

export const getRequests = async (
  params: GetRequestsParams = {},
): Promise<Paginated<RequestModel>> => {
  const dto = await http.get<PaginationDto<RequestDto>>('/requests', {
    query: {
      page: params.page,
      per_page: params.perPage,
      status: params.status ? toRequestStatusDto(params.status) : undefined,
      search: params.search?.trim() || undefined,
    },
  })

  return mapPaginated(dto, mapRequest)
}

export const getRequestById = async (id: string): Promise<RequestModel> => {
  const dto = await http.get<RequestDto>(`/requests/${encodeURIComponent(id)}`)
  return mapRequest(dto)
}

export const createRequest = async (payload: CreateRequestPayload): Promise<RequestModel> => {
  const dto = await http.post<RequestDto>('/requests', {
    title: payload.title,
    description: payload.description ?? null,
    priority: toRequestPriorityDto(payload.priority),
  })

  return mapRequest(dto)
}

export const updateRequestStatus = async (
  id: string,
  status: RequestModel['status'],
): Promise<RequestModel> => {
  const dto = await http.patch<RequestDto>(`/requests/${encodeURIComponent(id)}/status`, {
    status: toRequestStatusDto(status),
  })

  return mapRequest(dto)
}
