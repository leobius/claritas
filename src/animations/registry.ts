import { lazy } from 'react'
import type { Choreography } from './choreography'

export interface AnimationEntry {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly label: string
  readonly notes: readonly string[]
  readonly load: () => Promise<Choreography>
}

export const ANIMATIONS: readonly AnimationEntry[] = [
  {
    id: 'genuflexao',
    title: 'A genuflexão',
    description: 'Dobrar o joelho direito até o chão diante de Jesus presente no sacrário.',
    label: 'Animação de uma pessoa que caminha pela nave da Igreja e faz a genuflexão diante do sacrário',
    notes: [],
    load: () => import('./genuflectionPose').then((m) => m.genuflection),
  },
  {
    id: 'sinal-da-cruz',
    title: 'O sinal da cruz',
    description: 'Com a mão direita: testa, ventre, ombro esquerdo e ombro direito, dizendo as palavras.',
    label: 'Animação de uma pessoa fazendo o sinal da cruz, com as palavras em legenda',
    notes: ['No rito latino, a mão vai do ombro esquerdo para o direito.'],
    load: () => import('./signOfCrossPose').then((m) => m.signOfCross),
  },
  {
    id: 'posturas',
    title: 'Posturas na Santa Missa',
    description: 'De pé, sentado e de joelhos: cada postura acompanha um momento da celebração.',
    label: 'Animação de uma pessoa no banco da Igreja ficando de pé, sentando e ajoelhando',
    notes: ['Os costumes podem variar um pouco de uma paróquia para outra: acompanhe a assembleia.'],
    load: () => import('./massPosturesPose').then((m) => m.massPostures),
  },
  {
    id: 'inclinacao',
    title: 'Inclinações',
    description: 'A inclinação profunda, para quem não pode genuflectir, e a inclinação de cabeça ao nome de Jesus.',
    label: 'Animação de uma pessoa fazendo uma inclinação profunda e depois inclinando a cabeça',
    notes: ['A inclinação profunda é feita com o corpo, a partir da cintura.'],
    load: () => import('./bowPose').then((m) => m.bows),
  },
  {
    id: 'comunhao',
    title: 'Comunhão com reverência',
    description: 'Na fila, uma breve inclinação; de joelhos, recebe-se na língua; depois, de volta ao banco, a ação de graças.',
    label: 'Animação de uma pessoa que recebe a comunhão de joelhos e na língua e volta ao banco para rezar de joelhos',
    notes: [
      'O ideal é comungar de joelhos e na língua, a forma tradicional. Receber de pé também é permitido: nesse caso, faça uma inclinação antes.',
      'Também se pode receber na mão: a mão esquerda sobre a direita, formando um trono; comungue ali mesmo, diante do ministro, antes de voltar.',
      'Quem não pode comungar pode se aproximar com os braços cruzados sobre o peito para receber uma bênção, onde for costume.',
    ],
    load: () => import('./communionPose').then((m) => m.communion),
  },
]

export const LazyAnimationPlayer = lazy(() =>
  import('../components/AnimationPlayer').then((module) => ({ default: module.AnimationPlayer })),
)
