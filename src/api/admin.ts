import { http } from './client'
import { mapAdminSummary, mapAdminUser } from './mappers'
import { asArray } from './mappers/utils'
import type { AdminSummaryDto, AdminSummaryModel, AdminUserDto, AdminUserModel } from './types'

export const getAdminSummary = async (): Promise<AdminSummaryModel> => {
  const dto = await http.get<AdminSummaryDto>('/admin/summary')
  return mapAdminSummary(dto)
}

export const getAdminUsers = async (): Promise<AdminUserModel[]> => {
  const dto = await http.get<AdminUserDto[]>('/admin/users')
  return asArray<AdminUserDto>(dto).map(mapAdminUser)
}
