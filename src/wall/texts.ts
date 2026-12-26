import type { ReportReason } from '../cloud/contract'

export const WALL_INTRO = '"Orai uns pelos outros" (Tg 5,16).'

export const WALL_RULES: readonly string[] = [
  'Peça por você ou por alguém que você conhece.',
  'De outra pessoa, escreva só o primeiro nome. Nada de sobrenome, endereço, escola ou telefone.',
  'Aqui não se pede dinheiro.',
  'O que ofende alguém sai do mural.',
  'Cada pedido fica 30 dias e depois some.',
]

export const READY_COMMENTS: readonly string[] = [
  'Estou rezando por você.',
  'Vou rezar uma Ave-Maria por você hoje.',
  'Vou lembrar de você na Missa.',
  'Força. Deus está com você.',
]

export const READY_ANSWERS: readonly string[] = ['Deus lhes pague pelas orações.', 'Continuem rezando, por favor.', 'Graça alcançada. Deus lhes pague.']

export const CONFIRM_EMAIL_FIRST = 'Para escrever no mural, falta confirmar o seu e-mail. Mandamos um link para você. Ler e rezar por quem pediu já dá.'

export const KEPT_DRAFT = 'O seu texto não se perdeu. Ele volta quando o mural abrir de novo.'

export const SUSPENDED = 'A sua conta não pode escrever no mural por enquanto. Você continua podendo ler e rezar por quem pediu.'

export interface ShortPrayer {
  readonly texto: string
  readonly origem: string
}

export const SHORT_PRAYERS: readonly ShortPrayer[] = [
  { texto: 'Senhor, escutai a nossa prece.', origem: 'Da oração dos fiéis, na Missa' },
  { texto: 'Jesus, eu confio em vós.', origem: 'Da devoção à Divina Misericórdia' },
  { texto: 'Consoladora dos aflitos, rogai por nós.', origem: 'Da ladainha de Nossa Senhora' },
  { texto: 'Ó Maria concebida sem pecado, rogai por nós que recorremos a vós.', origem: 'Da medalha de Nossa Senhora das Graças' },
]

export const REASONS: readonly { readonly id: ReportReason; readonly rotulo: string }[] = [
  { id: 'ofensa', rotulo: 'Ofende ou humilha alguém' },
  { id: 'golpe', rotulo: 'Pede dinheiro ou parece golpe' },
  { id: 'expoe-alguem', rotulo: 'Expõe a vida de alguém' },
  { id: 'perigo', rotulo: 'Alguém pode estar em perigo' },
  { id: 'outro', rotulo: 'Outro motivo' },
]

export function reasonLabel(reason: ReportReason): string {
  return REASONS.find(({ id }) => id === reason)?.rotulo ?? 'Outro motivo'
}

export function shortPrayerFor(id: string): ShortPrayer {
  const sum = [...id].reduce((total, letter) => total + (letter.codePointAt(0) ?? 0), 0)
  return SHORT_PRAYERS[sum % SHORT_PRAYERS.length]
}
