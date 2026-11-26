import { http } from './client'
import { mapBackendUser } from './mappers'
import type { BackendUserDto, BackendUserModel } from './types'

/** GET /api/auth/me собственного backend команды. */
export const getCurrentUser = async (): Promise<BackendUserModel> => {
  const dto = await http.get<BackendUserDto>('/auth/me')
  return mapBackendUser(dto)
}
