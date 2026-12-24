import type { RosaryMysterySet } from '../../prayers/types'

export type BeadKind = 'cruz' | 'grande' | 'pequena' | 'corrente' | 'medalha'

export interface Bead {
  readonly id: number
  readonly kind: BeadKind
  readonly x: number
  readonly y: number
}

export interface RosaryStep {
  readonly bead: number
  readonly prayerId: string
  readonly titulo: string
  readonly detalhe: string
  readonly misterio?: number
}

const CENTER_X = 150
const LOOP_Y = 150
const RX = 112
const RY = 118
const GAP = 0.26
const LOOP_BEADS = 55

function pendant(): Bead[] {
  return [
    { id: 0, kind: 'cruz', x: CENTER_X, y: 398 },
    { id: 1, kind: 'grande', x: CENTER_X, y: 360 },
    { id: 2, kind: 'pequena', x: CENTER_X, y: 338 },
    { id: 3, kind: 'pequena', x: CENTER_X, y: 321 },
    { id: 4, kind: 'pequena', x: CENTER_X, y: 304 },
    { id: 5, kind: 'corrente', x: CENTER_X, y: 287 },
    { id: 6, kind: 'medalha', x: CENTER_X, y: LOOP_Y + RY },
  ]
}

function loop(): Bead[] {
  const beads: Bead[] = []
  const span = 2 * Math.PI - 2 * GAP
  const slots = LOOP_BEADS + 4
  for (let i = 0; i < LOOP_BEADS; i++) {
    const slot = i + Math.floor(i / 11)
    const angle = GAP + (span * (slot + 0.5)) / slots
    beads.push({
      id: 7 + i,
      kind: i % 11 === 0 ? 'grande' : 'pequena',
      x: CENTER_X - RX * Math.sin(angle),
      y: LOOP_Y + RY * Math.cos(angle),
    })
  }
  return beads
}

export const BEADS: readonly Bead[] = [...pendant(), ...loop()]

const VIRTUES = ['pelo aumento da fé', 'pelo aumento da esperança', 'pelo aumento da caridade']
const ORDINALS = ['Primeiro', 'Segundo', 'Terceiro', 'Quarto', 'Quinto']

export function decade(set: RosaryMysterySet, d: number): RosaryStep[] {
  const big = 7 + d * 11
  const mystery = set.misterios[d]
  const name = set.nome.replace('Mistérios ', '').replace(/s$/, '')
  const steps: RosaryStep[] = [
    { bead: big, prayerId: '', titulo: `${ORDINALS[d]} mistério ${name}`, detalhe: mystery.titulo, misterio: d },
    { bead: big, prayerId: 'pai-nosso', titulo: 'Pai-Nosso', detalhe: `${ORDINALS[d]} mistério: ${mystery.titulo}`, misterio: d },
  ]
  for (let i = 1; i <= 10; i++) {
    steps.push({ bead: big + i, prayerId: 'ave-maria', titulo: `Ave-Maria ${i} de 10`, detalhe: mystery.titulo, misterio: d })
  }
  const after = big + 10
  steps.push({ bead: after, prayerId: 'gloria-ao-pai', titulo: 'Glória ao Pai', detalhe: 'No fim da dezena', misterio: d })
  steps.push({ bead: after, prayerId: 'oracao-de-fatima', titulo: 'Ó meu Jesus', detalhe: 'A Oração de Fátima, por costume', misterio: d })
  return steps
}

export function rosaryWalk(set: RosaryMysterySet): readonly RosaryStep[] {
  return [
    { bead: 0, prayerId: 'sinal-da-cruz', titulo: 'Sinal da cruz', detalhe: 'Segure o crucifixo' },
    { bead: 0, prayerId: 'credo-apostolos', titulo: 'Creio', detalhe: 'Ainda no crucifixo' },
    { bead: 1, prayerId: 'pai-nosso', titulo: 'Pai-Nosso', detalhe: 'Na primeira conta grande' },
    ...VIRTUES.map((virtue, i) => ({ bead: 2 + i, prayerId: 'ave-maria', titulo: `Ave-Maria ${i + 1} de 3`, detalhe: `Costuma-se pedir ${virtue}` })),
    { bead: 5, prayerId: 'gloria-ao-pai', titulo: 'Glória ao Pai', detalhe: 'Antes da medalha' },
    ...[0, 1, 2, 3, 4].flatMap((d) => decade(set, d)),
    { bead: 6, prayerId: 'agradecimento-do-terco', titulo: 'Agradecimento', detalhe: 'Terminadas as cinco dezenas, na medalha, por costume' },
    { bead: 6, prayerId: 'salve-rainha', titulo: 'Salve-Rainha', detalhe: 'Ainda na medalha' },
    { bead: 0, prayerId: 'sinal-da-cruz', titulo: 'Sinal da cruz', detalhe: 'Para terminar; se quiser, beije o crucifixo' },
  ]
}
