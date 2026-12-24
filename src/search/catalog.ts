import { CHANTS } from '../chants/catalog'
import { CUSTOMS } from '../customs'
import { TOPICS } from '../learn/topics'
import type { Page } from '../navigation/routes'
import { PATHS } from '../paths'
import type { PathTarget } from '../paths/types'
import { PRAYERS } from '../prayers'
import { QUESTIONS } from '../questions'
import { SAINTS } from '../saints'
import { coverOf } from '../saints/encontros'
import type { Saint } from '../saints/types'
import { STATIONS } from '../viaSacra/stations'
import type { Searchable } from './match'

export type SearchGroupId = 'oracoes' | 'aprender' | 'costumes' | 'santos' | 'perguntas' | 'cantos'

export interface SearchItem extends Searchable {
  readonly id: string
  readonly leva: PathTarget
  readonly urgente?: boolean
}

export interface SearchGroup {
  readonly id: SearchGroupId
  readonly titulo: string
  readonly itens: readonly SearchItem[]
}

const page = (target: Page): PathTarget => ({ tipo: 'pagina', page: target })

const DEVOTIONS: readonly SearchItem[] = [
  { id: 'terco', titulo: 'Rezar o terço', detalhe: 'Cinco mistérios com Nossa Senhora', corpo: ['rosário', 'mistérios gozosos, luminosos, dolorosos e gloriosos', 'dezena'], leva: page({ kind: 'terco' }) },
  { id: 'via-sacra', titulo: 'Via-Sacra', detalhe: 'As catorze estações do caminho da cruz', corpo: ['Quaresma', 'Paixão', ...STATIONS.map(({ titulo }) => titulo)], leva: page({ kind: 'via-sacra' }) },
]

const PLACES: readonly SearchItem[] = [
  { id: 'calendario', titulo: 'Calendário', detalhe: 'O ano litúrgico, dia a dia', corpo: ['festas', 'solenidades', 'cores'], leva: page({ kind: 'calendario' }) },
  { id: 'tridentina', titulo: 'Missa Tridentina', detalhe: 'O rito antigo, em latim', corpo: ['forma extraordinária', 'Missa em latim'], leva: { tipo: 'aba', tab: 'missario', parte: 'tridentina' } },
  { id: 'paroquia', titulo: 'Minha paróquia', detalhe: 'Horários da Missa, fotos e anotações', corpo: ['Igreja perto de mim'], leva: page({ kind: 'paroquia' }) },
  { id: 'ajuda', titulo: 'Preciso de ajuda', detalhe: 'Telefones para falar com alguém agora', corpo: ['CVV', 'violência', 'abuso', 'assédio', 'suicídio', 'quero morrer', 'me matar', 'me cortar', 'depressão', 'socorro'], leva: page({ kind: 'ajuda' }), urgente: true },
]

function saintWords({ id, padroeiro, resumo }: Saint): readonly string[] {
  const cover = coverOf(id)
  const facts = cover ? [cover.gancho, cover.virada, cover.onde, ...cover.marcas, ...[...cover.situacoes, ...cover.jeitos].map(({ fato }) => fato)] : []
  return [padroeiro ?? '', resumo, ...facts]
}

export function searchGroups(): readonly SearchGroup[] {
  return [
    {
      id: 'oracoes',
      titulo: 'Orações',
      itens: [
        ...DEVOTIONS,
        ...PRAYERS.map(({ id, titulo, resumo, quando, texto, latim }) => ({ id, titulo, detalhe: resumo, corpo: [quando, ...texto, ...(latim ?? [])], leva: page({ kind: 'oracao', id }) })),
      ],
    },
    {
      id: 'aprender',
      titulo: 'Aprender e viver',
      itens: [
        ...PLACES,
        ...TOPICS.map(({ id, titulo, label }) => ({ id: `tema-${id}`, titulo, detalhe: 'Aprender', corpo: [label], leva: page({ kind: 'tema', id }) })),
        ...PATHS.map(({ id, titulo, chamada, passos }) => ({ id: `caminho-${id}`, titulo, detalhe: chamada, corpo: passos.map((step) => step.titulo), leva: { tipo: 'caminho' as const, id } })),
      ],
    },
    {
      id: 'costumes',
      titulo: 'Costumes e tradições',
      itens: CUSTOMS.map(({ id, nome, chamada, quando, oQueE, comoFazer }) => ({ id, titulo: nome, detalhe: chamada, corpo: [quando, oQueE, ...comoFazer], leva: page({ kind: 'costume', id }) })),
    },
    {
      id: 'santos',
      titulo: 'Santos',
      itens: SAINTS.map((saint) => ({ id: saint.id, titulo: saint.nome, detalhe: `${saint.subtitulo} · ${saint.dataFesta}`, corpo: saintWords(saint), leva: page({ kind: 'santo', id: saint.id }) })),
    },
    {
      id: 'perguntas',
      titulo: 'Perguntas',
      itens: QUESTIONS.map(({ id, pergunta, curta, resposta }) => ({ id, titulo: pergunta, detalhe: curta, corpo: resposta, leva: page({ kind: 'pergunta', id }) })),
    },
    {
      id: 'cantos',
      titulo: 'Canto gregoriano',
      itens: CHANTS.map(({ slug, titulo, tema, sobre }) => ({ id: slug, titulo, detalhe: tema, corpo: [sobre], leva: page({ kind: 'canto', id: slug }) })),
    },
  ]
}
