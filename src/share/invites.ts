export type InviteId = 'ir-comigo' | 'pedir-companhia' | 'familia' | 'rezei-por-voce'

export interface Invite {
  readonly id: InviteId
  readonly rotulo: string
  readonly texto: string
}

export const INVITES: readonly Invite[] = [
  {
    id: 'ir-comigo',
    rotulo: 'Chamar para ir comigo',
    texto: 'Oi! Vou à Missa no Domingo. Quer ir comigo? Eu te espero na porta e depois a gente come alguma coisa. Se não der, sem problema.',
  },
  {
    id: 'pedir-companhia',
    rotulo: 'Pedir companhia',
    texto: 'Você costuma ir à Missa? Queria ir um dia desses, mas não sei direito como é. Posso ir com você?',
  },
  {
    id: 'familia',
    rotulo: 'Convidar alguém de casa',
    texto: 'Queria ir à Missa no Domingo com alguém de casa. Vem comigo?',
  },
  {
    id: 'rezei-por-voce',
    rotulo: 'Dizer que rezei por alguém',
    texto: 'Lembrei de você hoje e rezei por você. Tudo bem por aí?',
  },
]
