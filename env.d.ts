/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Базовый URL API. По умолчанию используется `/api`. */
  readonly VITE_API_BASE_URL?: string
}

interface ImportMeta extends ImportMetaEnv {}
