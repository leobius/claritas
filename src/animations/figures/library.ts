import { decodeFigures, type FigureSet } from './figureFile'
import figuresUrl from './corpos.bin?url'

let pending: Promise<FigureSet> | null = null

async function download(): Promise<FigureSet> {
  const response = await fetch(figuresUrl)
  if (!response.ok) throw new Error(`Corpos das animações não carregaram: ${response.status}`)
  return decodeFigures(await response.arrayBuffer())
}

export function loadFigures(): Promise<FigureSet> {
  pending ??= download().catch((error: unknown) => {
    pending = null
    throw error
  })
  return pending
}
