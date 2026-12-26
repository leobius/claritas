import type { ReactionKind } from '../cloud/contract'
import { cloudErrorCode, type CloudErrorCode } from '../cloud/errors'

export type WallTask = ReactionKind | 'abrir' | 'atualizar' | 'buscar-mais' | 'publicar' | 'comentar' | 'denunciar' | 'bloquear' | 'desbloquear' | 'apagar' | 'moderar'

type Messages = Readonly<Partial<Record<CloudErrorCode, string>>>

const KEPT_TEXT = 'Sem internet agora. O seu texto continua aqui: tente de novo quando ela voltar.'
const REFUSED_TEXT = 'O mural não aceitou este texto. Tire telefone, e-mail ou link e tente de novo.'
const LEFT_THE_WALL = 'Este pedido já saiu do mural.'

const FOR_ALL: Messages = {
  'sem-rede': 'Sem internet agora. Tente de novo quando ela voltar.',
  'sem-conta': 'Entre de novo na sua conta para continuar.',
  'sem-perfil': 'Entre de novo na sua conta para continuar.',
  'nao-encontrado': 'Isto já não está no mural.',
  'sem-permissao': 'A sua conta não pode fazer isto.',
  'muitos-pedidos': 'Foram muitos toques em pouco tempo. Espere um pouco e tente de novo.',
  'email-nao-confirmado': 'Falta confirmar o seu e-mail. O seu texto continua aqui.',
  suspenso: 'A sua conta não pode escrever no mural por enquanto.',
}

const BY_TASK: Readonly<Record<WallTask, Messages & { readonly falha: string }>> = {
  abrir: { falha: 'Não abriu. Tente de novo daqui a pouco.' },
  atualizar: { 'sem-rede': 'Sem internet agora. Estes pedidos são de quando o mural abriu.', falha: 'Não deu para buscar os pedidos novos.' },
  'buscar-mais': { 'sem-rede': 'Sem internet agora. Os outros pedidos vêm quando ela voltar.', falha: 'Os outros pedidos não vieram. Tente de novo.' },
  publicar: {
    'sem-rede': KEPT_TEXT,
    'texto-invalido': REFUSED_TEXT,
    'muitos-pedidos': 'Hoje você já fez três pedidos, o limite do dia. O seu texto continua aqui.',
    falha: 'O pedido não foi publicado. O seu texto continua aqui: tente de novo.',
  },
  comentar: {
    'sem-rede': KEPT_TEXT,
    'texto-invalido': REFUSED_TEXT,
    'muitos-pedidos': 'Você já comentou bastante hoje. O seu texto continua aqui.',
    'nao-encontrado': LEFT_THE_WALL,
    falha: 'O comentário não foi enviado. O seu texto continua aqui: tente de novo.',
  },
  rezei: { 'sem-rede': 'Sem internet, quem pediu ainda não sabe. A oração vale do mesmo jeito.', 'nao-encontrado': LEFT_THE_WALL, falha: 'Não deu para avisar quem pediu. A oração vale do mesmo jeito.' },
  coracao: { 'sem-rede': 'Sem internet agora. O coração não chegou.', 'nao-encontrado': LEFT_THE_WALL, falha: 'O coração não chegou. Tente de novo.' },
  denunciar: { falha: 'A denúncia não foi enviada. Tente de novo.' },
  bloquear: { falha: 'Não deu para bloquear. Tente de novo.' },
  desbloquear: { falha: 'Não deu para desbloquear. Tente de novo.' },
  apagar: { falha: 'Não deu para apagar. Tente de novo.' },
  moderar: { falha: 'A decisão não foi salva. Tente de novo.' },
}

export function failureText(error: unknown, task: WallTask): string {
  const code = cloudErrorCode(error)
  return BY_TASK[task][code] ?? FOR_ALL[code] ?? BY_TASK[task].falha
}

export function isGone(error: unknown): boolean {
  return cloudErrorCode(error) === 'nao-encontrado'
}
