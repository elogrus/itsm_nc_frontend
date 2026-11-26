/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Базовый URL собственного backend. По умолчанию `/api`. */
  readonly VITE_API_BASE_URL?: string
  /** Базовый URL Service Desk. По умолчанию `/desk-api` (dev-proxy). */
  readonly VITE_DESK_API_BASE_URL?: string
}

interface ImportMeta extends ImportMetaEnv {}
