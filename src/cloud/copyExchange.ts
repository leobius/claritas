import { createCloudCopy, damageStamp, restoreBackup, type RestoreResult } from '../storage/backup'
import { hasUnsaved, storedReplacements } from '../storage/changes'
import type { KeyValueStore } from '../storage/store'
import type { CopyApi } from './client'
import { LIMITS, type CloudCopy } from './contract'
import { saysTheSame, stampOf } from './copyContent'
import { keepCopyMark, loadCopyMark, type CopyMark } from './copyMark'
import { CloudError, cloudErrorCode } from './errors'

const MAX_ROUNDS = 4

export type HaltReason = 'grande-demais' | 'sem-espaco' | 'versao-nova' | 'ilegivel'

export class Halted extends Error {
  readonly reason: HaltReason

  constructor(reason: HaltReason) {
    super(reason)
    this.name = 'Halted'
    this.reason = reason
  }
}

const RESTORE_FAILURES: Readonly<Record<Extract<RestoreResult, { ok: false }>['reason'], HaltReason>> = {
  'sem-espaco': 'sem-espaco',
  'versao-nova': 'versao-nova',
  invalido: 'ilegivel',
}

export interface CopyExchange {
  readonly mark: () => CopyMark
  readonly keep: (mark: CopyMark) => void
  readonly reload: () => void
  readonly lookAgain: () => void
  readonly exchange: (isHere: () => boolean) => Promise<void>
}

export function createCopyExchange(api: CopyApi, store: KeyValueStore | undefined): CopyExchange {
  let mark = loadCopyMark(store)
  let remote: { readonly dados: string } | null = null

  const keep = (next: CopyMark) => {
    mark = next
    keepCopyMark(next, store)
  }

  const restore = (dados: string) => {
    if (hasUnsaved()) throw new Halted('sem-espaco')
    const result = restoreBackup(dados, store)
    if (!result.ok) throw new Halted(RESTORE_FAILURES[result.reason])
    storedReplacements.send()
  }

  const mend = (): boolean => {
    const danos = damageStamp(store)
    if (danos === mark.danos) return false
    if (remote?.dados) restore(remote.dados)
    keep({ ...mark, danos })
    return true
  }

  const accept = ({ versao, salvaEm, dados }: CloudCopy) => {
    const isOurs = mark.enviadas.includes(stampOf(dados))
    if (versao !== mark.versao && !isOurs) restore(dados)
    keep({ ...mark, versao, salvaEm, enviadas: [] })
  }

  const look = async (isHere: () => boolean) => {
    const copy = await api.readCopy()
    if (!isHere()) return
    if (copy) accept(copy)
    else keep({ ...mark, versao: 0 })
    remote = { dados: copy?.dados ?? '' }
  }

  const send = async (dados: string, isHere: () => boolean): Promise<boolean> => {
    if (new TextEncoder().encode(dados).length > LIMITS.copiaBytes) throw new Halted('grande-demais')
    const base = mark.versao
    const before = mark.enviadas
    keep({ ...mark, enviadas: [...before, stampOf(dados)] })
    try {
      const { versao, salvaEm } = await api.saveCopy({ base, dados })
      if (isHere()) keep({ ...mark, versao, salvaEm, enviadas: [] })
      return true
    } catch (error) {
      if (cloudErrorCode(error) !== 'conflito') throw error
      if (isHere()) keep({ ...mark, enviadas: before })
      return false
    }
  }

  return {
    mark: () => mark,
    keep,
    reload: () => {
      mark = loadCopyMark(store)
      remote = null
    },
    lookAgain: () => {
      remote = null
    },
    exchange: async (isHere) => {
      if (!remote) await look(isHere)
      for (let round = 0; round < MAX_ROUNDS && isHere() && remote; round += 1) {
        const current = createCloudCopy(store)
        const dados = mend() ? createCloudCopy(store) : current
        if (saysTheSame(remote.dados, dados)) return
        if (await send(dados, isHere)) {
          if (isHere()) remote = { dados }
          return
        }
        await look(isHere)
      }
      if (isHere()) throw new CloudError('conflito')
    },
  }
}
