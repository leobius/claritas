import type { Prayer } from '../prayers/types'
import type { Novena, NovenaStep } from './types'

const KNOWN: Readonly<Record<string, string>> = {
  'sinal-da-cruz': 'o Sinal da Cruz',
  'pai-nosso': 'o Pai-Nosso',
  'ave-maria': 'a Ave-Maria',
  'gloria-ao-pai': 'o Glória ao Pai',
  'credo-apostolos': 'o Credo',
  'salve-rainha': 'a Salve-Rainha',
  'lembrai-vos': 'o Lembrai-vos',
  'ato-de-contricao': 'o Ato de Contrição',
  'vinde-espirito-santo': 'o Vinde, Espírito Santo',
  'veni-creator': 'o Veni Creator',
  'ladainha-de-nossa-senhora': 'a Ladainha de Nossa Senhora',
}

const DECADE = 10

const allTogether = (names: readonly string[]) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} e ${names.at(-1)}`)

const known = (step: Extract<NovenaStep, { tipo: 'conhecida' }>) => allTogether([step.oracao, ...(step.seguidas ?? [])].map((id) => KNOWN[id] ?? id))

export function afterEach({ oracao, seguidas = [], entre }: Extract<NovenaStep, { tipo: 'conhecida' }>): string {
  if (!entre) return ''
  const last = seguidas.at(-1) ?? oracao
  return `Depois de cada ${(KNOWN[last] ?? last).replace(/^[oa] /, '')}: "${entre}"`
}

export function stepName(step: NovenaStep): string {
  if (step.tipo === 'pedido') return 'o seu pedido, em silêncio'
  if (step.tipo === 'do-dia') return 'o texto do dia'
  if (step.tipo === 'oracao') return `"${step.titulo}"`
  if (step.tipo === 'terco') return `o ${step.titulo}, nas contas do terço comum`
  const name = known(step)
  return step.vezes && step.vezes > 1 ? `${name}, ${step.vezes} vezes` : name
}

function stepLine(step: NovenaStep): string {
  if (step.tipo === 'conhecida') {
    const often = step.vezes && step.vezes > 1 ? `, ${step.vezes} vezes` : ''
    return `Reze ${known(step)}${often}. ${afterEach(step)}`.trim()
  }
  if (step.tipo === 'pedido') return step.texto
  if (step.tipo === 'oracao') return `Reze: ${step.titulo}.`
  if (step.tipo === 'terco') return `Reze o ${step.titulo}: em cada uma das ${step.dezenas} dezenas, uma vez "${step.grande}" e ${DECADE} vezes "${step.pequena}"`
  return 'Leia o texto do dia.'
}

export function novenaAsPrayer(novena: Novena): Prayer {
  const { id, titulo, resumo, quando, historia, passos, porDia = [], fontes } = novena
  return {
    id,
    titulo,
    categoria: 'novenas',
    resumo,
    quando,
    porque: historia.map(({ quando: when, texto }) => `${when}: ${texto}`).join(' '),
    comoRezar: passos.map(stepLine),
    texto: [...passos.flatMap((step) => (step.tipo === 'oracao' ? step.texto : [])), ...porDia.flatMap(({ texto }) => texto)],
    fonte: fontes.join(' '),
  }
}
