import { http } from './client'
import { mapSession } from './mappers'
import type { ConfirmLoginPayload, LoginDto, LoginPayload, SessionModel } from './types'

export const login = async (payload: LoginPayload): Promise<SessionModel> => {
  const dto = await http.post<LoginDto>('/auth/login', {
    login: payload.login,
    password: payload.password,
  })

  return mapSession(dto)
}

export const confirmLogin = async (payload: ConfirmLoginPayload): Promise<SessionModel> => {
  const dto = await http.post<LoginDto>('/auth/confirm', { code: payload.code })
  return mapSession(dto)
}
