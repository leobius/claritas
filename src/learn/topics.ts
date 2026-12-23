import type { IconName } from '../components/ui/Icon'

export type TopicId = 'missa' | 'gestos' | 'ano' | 'terco' | 'confissao' | 'sacramentos' | 'novena' | 'canto'

export interface Topic {
  readonly id: TopicId
  readonly label: string
  readonly titulo: string
  readonly icon: IconName
}

export const TOPICS: readonly Topic[] = [
  { id: 'missa', label: 'A Missa', titulo: 'A Missa, parte por parte', icon: 'missario' },
  { id: 'gestos', label: 'Gestos', titulo: 'Gestos e posturas', icon: 'santos' },
  { id: 'terco', label: 'Terço', titulo: 'Como rezar o terço', icon: 'terco' },
  { id: 'confissao', label: 'Confissão', titulo: 'A confissão, passo a passo', icon: 'chave' },
  { id: 'sacramentos', label: 'Sacramentos', titulo: 'Os sete sacramentos', icon: 'gota' },
  { id: 'novena', label: 'Novena', titulo: 'O que é uma novena', icon: 'oracoes' },
  { id: 'canto', label: 'Canto', titulo: 'O canto gregoriano', icon: 'nota' },
  { id: 'ano', label: 'Ano e cores', titulo: 'O ano da Igreja e as cores', icon: 'calendario' },
]

export function topicById(id: string | undefined): Topic | undefined {
  return TOPICS.find((topic) => topic.id === id)
}
