import { createContext, use } from 'react'
import type { CopyState } from './copySync'

export interface CloudCopyApi extends CopyState {
  readonly join: () => Promise<void>
  readonly keepApart: () => void
}

export const COPY_OFF: CloudCopyApi = { status: 'parada', savedAt: null, join: async () => undefined, keepApart: () => undefined }

export const CopyContext = createContext<CloudCopyApi>(COPY_OFF)

export function useCopy(): CloudCopyApi {
  return use(CopyContext)
}
