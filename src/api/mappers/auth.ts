import type { AuthUserModel, LoginDto, SessionModel, UserRole } from '@/api/types'
import { asId, asNumber, asString, mapEnum } from './utils'

const ROLE_MAP: Record<string, UserRole> = {
  ADMIN: 'admin',
  OPERATOR: 'operator',
  USER: 'user',
}

export const mapSession = (dto: LoginDto): SessionModel => ({
  accessToken: asString(dto.access_token),
  tokenType: asString(dto.token_type, 'Bearer'),
  expiresAt: new Date(Date.now() + asNumber(dto.expires_in) * 1000),
  user: {
    id: asId(dto.user?.id),
    login: asString(dto.user?.login),
    displayName: asString(dto.user?.display_name),
    role: mapEnum(ROLE_MAP, dto.user?.role, 'user'),
  } satisfies AuthUserModel,
})
