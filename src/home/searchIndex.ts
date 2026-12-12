import { MASS_PARTS } from '../missal'
import { PRAYERS } from '../prayers'
import { SAINTS } from '../saints'
import type { SearchEntry } from './search'

export function buildSearchIndex(): readonly SearchEntry[] {
  return [
    ...PRAYERS.map((p): SearchEntry => ({ kind: 'oracao', id: p.id, title: p.titulo, detail: p.resumo, text: `${p.quando} ${p.texto.join(' ')}` })),
    ...SAINTS.map((s): SearchEntry => ({ kind: 'santo', id: s.id, title: s.nome, detail: s.subtitulo, text: `${s.resumo} ${s.dataFesta}` })),
    ...MASS_PARTS.map((m): SearchEntry => ({ kind: 'missa', id: m.id, title: m.nome, detail: m.rito, text: `${m.oQueAcontece} ${m.resposta ?? ''}` })),
  ]
}
