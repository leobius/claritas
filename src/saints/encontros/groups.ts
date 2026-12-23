import type { SaintGroupId } from './types'

export const GROUP_LABELS: readonly { readonly id: SaintGroupId; readonly label: string }[] = [
  { id: 'jovens', label: 'Jovens' },
  { id: 'brasil', label: 'Do Brasil' },
  { id: 'maria', label: 'Nossa Senhora' },
  { id: 'evangelho', label: 'Do Evangelho' },
  { id: 'casados', label: 'Casados' },
  { id: 'convertidos', label: 'Mudaram de vida' },
  { id: 'recentes', label: 'Do nosso tempo' },
  { id: 'martires', label: 'Mártires' },
  { id: 'criancas', label: 'Crianças' },
]
