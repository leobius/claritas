import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from '../storage/store'

const KEY = 'copia-nuvem'

export interface CopyMark {
  readonly dono: string | null
  readonly versao: number
  readonly salvaEm: string | null
  readonly enviadas: readonly string[]
  readonly separada: string | null
  readonly danos: string
}

const BLANK: CopyMark = { dono: null, versao: 0, salvaEm: null, enviadas: [], separada: null, danos: '' }

const DELETED_OWNER = 'conta-apagada'

export function joinOwner(dono: string): CopyMark {
  return { ...BLANK, dono }
}

export function forgetOwner(): CopyMark {
  return { ...BLANK, dono: DELETED_OWNER }
}

const textOrNull = (raw: unknown) => (typeof raw === 'string' ? raw : null)

export function loadCopyMark(store: KeyValueStore | undefined = browserStore()): CopyMark {
  const raw = readJson(store, KEY)
  if (!isRecord(raw)) return BLANK
  return {
    dono: textOrNull(raw.dono),
    versao: typeof raw.versao === 'number' && Number.isInteger(raw.versao) && raw.versao > 0 ? raw.versao : 0,
    salvaEm: textOrNull(raw.salvaEm),
    enviadas: Array.isArray(raw.enviadas) ? raw.enviadas.filter((item) => typeof item === 'string') : [],
    separada: textOrNull(raw.separada),
    danos: textOrNull(raw.danos) ?? '',
  }
}

export function keepCopyMark(mark: CopyMark, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, mark)
}
