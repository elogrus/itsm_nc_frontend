import type {
  BackendUserDto,
  BackendUserModel,
  DeskRoleDto,
  DeskUserDto,
  DeskUserModel,
} from '@/api/types'
import { asArray, asNullableString, asString, mapEnum } from './utils'

const DESK_ROLE_MAP: Record<string, DeskRoleDto> = {
  customer: 'customer',
  support: 'support',
  'support-lead': 'support-lead',
  admin: 'admin',
}

export const mapBackendUser = (dto: BackendUserDto): BackendUserModel => ({
  subject: asString(dto.subject),
  userName: asNullableString(dto.userName),
  roles: asArray<string>(dto.roles),
  teamSlug: asNullableString(dto.teamSlug),
})

export const mapDeskUser = (dto: DeskUserDto): DeskUserModel => ({
  username: asString(dto.username),
  role: mapEnum(DESK_ROLE_MAP, dto.role, 'customer'),
  roleName: asString(dto.roleName),
  teamId: asString(dto.teamId),
})
