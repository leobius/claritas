import { sectionsOf } from '../catechism/outline'
import { UNITS } from '../catechism/units'
import { CHANTS } from '../chants/catalog'
import { CUSTOMS } from '../customs'
import { WORDS } from '../glossary'
import { TOPICS } from '../learn/topics'
import type { Page } from '../navigation/routes'
import { PATHS } from '../paths'
import type { PathTarget } from '../paths/types'
import { PRAYERS } from '../prayers'
import { QUESTIONS } from '../questions'
import { SAINTS } from '../saints'
import { coverOf } from '../saints/encontros'
import type { Saint } from '../saints/types'
import { foldSpelling } from '../text/oldSpelling'
import { STATIONS } from '../viaSacra/stations'
import { BIBLE_ITEMS } from './bibleItems'
import type { Searchable } from './match'

export type SearchGroupId = 'ajuda' | 'oracoes' | 'aprender' | 'costumes' | 'santos' | 'biblia' | 'palavras' | 'catecismo' | 'perguntas' | 'cantos'

export interface SearchItem extends Searchable {
  readonly id: string
  readonly leva: PathTarget
  readonly pedeNuvem?: true
}

export interface SearchGroup {
  readonly id: SearchGroupId
  readonly titulo: string
  readonly itens: readonly SearchItem[]
}

const page = (target: Page): PathTarget => ({ tipo: 'pagina', page: target })

const DEVOTIONS: readonly SearchItem[] = [
  { id: 'terco', titulo: 'Rezar o terço', detalhe: 'Cinco mistérios, ou o Rosário inteiro', corpo: ['como rezar o terço', 'como rezar o rosário', 'rosário completo', 'mistérios gozosos, luminosos, dolorosos e gloriosos', 'dezena'], leva: page({ kind: 'terco' }) },
  { id: 'via-sacra', titulo: 'Via-Sacra', detalhe: 'As catorze estações do caminho da cruz', corpo: ['Quaresma', 'Paixão', ...STATIONS.map(({ titulo }) => titulo)], leva: page({ kind: 'via-sacra' }) },
]

const PLACES: readonly SearchItem[] = [
  { id: 'biblia', titulo: 'Bíblia', detalhe: 'Antigo e Novo Testamento, capítulo a capítulo', corpo: ['Sagrada Escritura', 'Palavra de Deus', 'Ave-Maria', 'os 73 livros'], leva: page({ kind: 'biblia' }) },
  { id: 'catecismo', titulo: 'Catecismo da Igreja Católica', detalhe: 'O que a Igreja crê e ensina, por tema', corpo: ['doutrina', 'CIC', 'dogmas'], leva: page({ kind: 'catecismo' }) },
  { id: 'glossario', titulo: 'Glossário', detalhe: 'O que é cada palavra da Igreja', corpo: ['dicionário', 'significado'], leva: page({ kind: 'glossario' }) },
  { id: 'calendario', titulo: 'Calendário', detalhe: 'O ano litúrgico, dia a dia', corpo: ['festas', 'solenidades', 'cores'], leva: page({ kind: 'calendario' }) },
  { id: 'tridentina', titulo: 'Missa tridentina', detalhe: 'O rito antigo, em latim', corpo: ['forma extraordinária', 'Missa em latim'], leva: { tipo: 'aba', tab: 'missario', parte: 'tridentina' } },
  { id: 'paroquia', titulo: 'Minha paróquia', detalhe: 'Horários da Santa Missa, fotos e anotações', corpo: ['Igreja perto de mim'], leva: page({ kind: 'paroquia' }) },
  { id: 'rotina', titulo: 'Meu dia com Deus', detalhe: 'Lembretes para rezar na hora que você escolher', corpo: ['hábito', 'notificação', 'aviso', 'despertador', 'manhã e noite'], leva: page({ kind: 'rotina' }) },
  { id: 'junto', titulo: 'Rezar junto', detalhe: 'O terço, uma novena ou um pedido, com os amigos', corpo: ['grupo', 'convite', 'família', 'pedir oração'], leva: page({ kind: 'junto' }) },
  { id: 'mural', titulo: 'Mural de orações', detalhe: 'Peça oração e reze por quem pediu', outrosNomes: ['pedido de oração', 'intenções'], corpo: ['comunidade', 'pedir oração', 'intercessão'], leva: page({ kind: 'mural' }), pedeNuvem: true },
  { id: 'conta', titulo: 'Sua conta', detalhe: 'Entrar, sair e levar o que é seu para outro celular', outrosNomes: ['login', 'criar conta', 'senha'], corpo: ['Google', 'e-mail', 'cópia', 'apagar a conta', 'trocar de celular'], leva: page({ kind: 'conta' }), pedeNuvem: true },
  { id: 'rosario-vivo', titulo: 'Rosário Vivo', detalhe: 'Um grupo reza o Rosário inteiro, uma dezena cada um', corpo: ['Paulina Jaricot', 'grupo de oração'], leva: page({ kind: 'rosario-vivo' }) },
  { id: 'pessoas', titulo: 'Rezar por alguém', detalhe: 'Os nomes que você quer lembrar diante de Deus', corpo: ['intenção', 'doente', 'falecido', 'quem morreu', 'amigo'], leva: page({ kind: 'pessoas' }) },
  { id: 'convites', titulo: 'Chamar para a Santa Missa', detalhe: 'O convite pronto para mandar', corpo: ['convidar', 'chamar alguém', 'companhia'], leva: page({ kind: 'convites' }) },
  { id: 'novenas', titulo: 'Novenas', detalhe: 'Nove dias de oração', corpo: ['nove dias'], leva: { tipo: 'aba', tab: 'oracoes', parte: 'novenas' } },
  { id: 'evangelho', titulo: 'Liturgia do dia', detalhe: 'As leituras, o salmo, o Evangelho e uma reflexão', outrosNomes: ['Evangelho do dia', 'liturgia diária', 'leituras da Missa', 'homilia'], corpo: ['leituras', 'salmo do dia', 'reflexão do dia', 'Bíblia'], leva: { tipo: 'aba', tab: 'missario', parte: 'dia' } },
  { id: 'caderno', titulo: 'Caderno da Santa Missa', detalhe: 'O que tocou você em cada celebração', corpo: ['anotações', 'diário', 'homilia', 'escrever'], leva: { tipo: 'aba', tab: 'missario', parte: 'caderno' } },
  { id: 'salvos', titulo: 'Salvos', detalhe: 'As orações, os santos e as passagens que você guardou', corpo: ['favoritos'], leva: page({ kind: 'salvos' }) },
  { id: 'imagens', titulo: 'Que imagem é esta?', detalhe: 'Descubra quem está no altar', corpo: ['estátua', 'altar', 'reconhecer o santo'], leva: page({ kind: 'imagens' }) },
  { id: 'devocao', titulo: 'Santo de devoção', detalhe: 'Escolher um intercessor', corpo: ['padroeiro'], leva: page({ kind: 'devocao' }) },
  { id: 'ajustes', titulo: 'Ajustes', detalhe: 'Letra, nome, cópia das anotações', corpo: ['configurações', 'tamanho da letra', 'widget', 'tela inicial do celular', 'cópia de segurança', 'apagar dados', 'privacidade', 'versão do aplicativo'], leva: page({ kind: 'ajustes' }) },
  { id: 'ajuda', titulo: 'Preciso de ajuda', detalhe: 'Telefones para falar com alguém agora', corpo: ['CVV', 'socorro', 'telefone'], leva: page({ kind: 'ajuda' }) },
]

export const HELP_GROUP: SearchGroup = { id: 'ajuda', titulo: 'Fale com alguém agora', itens: PLACES.filter(({ id }) => id === 'ajuda') }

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
    { id: 'biblia', titulo: 'Bíblia', itens: BIBLE_ITEMS },
    {
      id: 'palavras',
      titulo: 'Glossário',
      itens: WORDS.map(({ id, termo, curta, outrosNomes, oQueE, uso }) => ({ id: `palavra-${id}`, titulo: termo, detalhe: curta, outrosNomes, corpo: [oQueE, uso], leva: page({ kind: 'palavra', id }) })),
    },
    {
      id: 'catecismo',
      titulo: 'Catecismo',
      itens: UNITS.map((unit) => ({ id: `catecismo-${unit.from}`, titulo: unit.title, detalhe: unit.line, corpo: sectionsOf(unit).flatMap(({ title }) => [title, foldSpelling(title)]), leva: page({ kind: 'catecismo-tema', id: String(unit.from) }) })),
    },
    {
      id: 'perguntas',
      titulo: 'Perguntas',
      itens: QUESTIONS.map(({ id, pergunta, curta, resposta }) => ({ id, titulo: pergunta, detalhe: curta, corpo: resposta, leva: page({ kind: 'pergunta', id }) })),
    },
    {
      id: 'cantos',
      titulo: 'Cantos litúrgicos',
      itens: CHANTS.map(({ slug, titulo, tema, sobre }) => ({ id: slug, titulo, detalhe: tema, corpo: [sobre], leva: page({ kind: 'canto', id: slug }) })),
    },
  ]
}
