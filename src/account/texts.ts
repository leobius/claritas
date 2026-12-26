import { INTENTION_LIFE_DAYS, MIN_AGE } from '../cloud/contract'
import type { CopyStatus } from '../cloud/copySync'
import { cloudErrorCode, type CloudErrorCode } from '../cloud/errors'

export const PASSWORD_MIN = 8

export const ACCOUNT_REASON = {
  titulo: 'Leve suas anotações para qualquer celular',
  texto: 'Com uma conta, o caderno e o que você salvou voltam quando você trocar de aparelho.',
} as const

export const FIELD_ERRORS = {
  email: 'Confira o e-mail. Ele precisa ter @, como em nome@exemplo.com.',
  senhaVazia: 'Escreva a sua senha.',
  senhaCurta: `Use pelo menos ${PASSWORD_MIN} letras ou números.`,
  nome: 'Escreva um nome com 2 letras ou mais.',
  nascimento: 'Confira a data. Ela precisa ter dia, mês e ano.',
  termos: 'Para ter conta, é preciso aceitar as regras.',
  consentimento: 'Sem esta autorização, não podemos guardar nada na sua conta.',
} as const

const FAILURES: Readonly<Partial<Record<CloudErrorCode, string>>> = {
  'sem-rede': 'Sem internet agora. Tente de novo quando ela voltar.',
  'email-invalido': FIELD_ERRORS.email,
  'senha-errada': 'O e-mail ou a senha não conferem.',
  'email-em-uso': 'Já existe uma conta com este e-mail. Entre com ela.',
  'senha-fraca': 'Esta senha é fácil de adivinhar. Escolha outra, mais longa.',
  'muitos-pedidos': 'Foram muitas tentativas. Espere alguns minutos e tente de novo.',
  'sem-google': 'Não achamos uma conta do Google neste celular. Use e-mail e senha.',
  'outra-pessoa': 'Essa é outra conta, e nada foi apagado. Para apagar a sua, entre com ela.',
  'sem-conta': 'Entre de novo na sua conta para continuar.',
  'recem-apagada': 'Esta conta acabou de ser apagada. Espere uma hora para criar outra.',
  'texto-invalido': 'Este nome não pode ser usado. Escolha outro, sem telefone nem link.',
  termos: 'As regras mudaram. Atualize o app para continuar.',
  suspenso: 'Esta conta está suspensa.',
  lotado: 'Muita gente criou conta hoje. Tente de novo amanhã. O app funciona sem conta.',
  'email-nao-confirmado': 'Ainda não vimos a confirmação. Abra o link do e-mail e toque de novo.',
}

const UNKNOWN_FAILURE = 'Não deu certo. Tente de novo daqui a pouco.'

export function accountFailure(error: unknown): string {
  const code = cloudErrorCode(error)
  return code === 'cancelado' ? '' : (FAILURES[code] ?? UNKNOWN_FAILURE)
}

export const TOO_YOUNG = {
  titulo: 'A conta fica para depois',
  falta: 'Falta apagar o login que você criou',
  paragrafos: [
    `Por enquanto, a conta é para quem já fez ${MIN_AGE} anos.`,
    'O resto do app é todo seu, do mesmo jeito: a Bíblia, as orações, os santos e o caderno, guardado neste celular.',
    'Se trocar de aparelho, leve tudo com a cópia que fica em Ajustes.',
  ],
} as const

export const CONSENT = {
  regras: 'Aceito as regras de uso e a política de privacidade.',
  sensivel: 'Autorizo a Claritas a guardar na internet as minhas anotações, as memórias da família, os nomes do Rosário Vivo, os combinados e o que eu escrever no mural.',
  porque: 'Isso pode falar da sua fé e da sua saúde. A lei chama isso de dado sensível e pede a sua autorização. Você pode voltar atrás quando quiser, apagando a conta.',
} as const

export const COPY_STATUS: Readonly<Record<CopyStatus, string>> = {
  parada: 'Ainda não foram para a conta.',
  salvando: 'Guardando na conta.',
  'em-dia': 'Estão guardadas na conta.',
  esperando: 'Sem conexão com a conta agora. Assim que der, o app guarda sozinho.',
  'outra-pessoa': 'Falta escolher o que fazer com as anotações deste celular.',
  separada: 'As deste celular são de outra pessoa e não vão para a sua conta.',
  'grande-demais': 'As novas não couberam na conta e estão só neste celular.',
  'sem-espaco': 'O celular está sem espaço para trazer as anotações da conta. Libere espaço e abra o app de novo.',
  'versao-nova': 'As anotações da conta vieram de uma versão mais nova. Atualize o app para trazer tudo.',
  ilegivel: 'Não foi possível ler as anotações da conta. As deste celular estão a salvo.',
}

export const COPY_CONTENT = 'Vão para a conta: caderno, memórias da família, salvos, novenas, Rosário Vivo com os nomes do grupo, combinados, paróquia, horários de oração e preferências. As fotos e os nomes das pessoas por quem você reza ficam só no celular.'

export const OTHER_PERSON = {
  titulo: 'Este celular já tem anotações',
  texto: 'Elas são de outra conta que entrou aqui antes. Quer juntar com as suas?',
} as const

export const SUSPENDED_TEXT = 'Por enquanto, esta conta não pode escrever no mural. Você ainda pode ler, guardar suas anotações e apagar a conta.'

export const CONFIRM_EMAIL = {
  titulo: 'Confirme o seu e-mail',
  texto: 'Abra o link que mandamos para você. Ele libera a escrita no mural. O resto da conta já funciona.',
  enviado: 'Mandamos outro link. Olhe também na caixa de spam.',
  pronto: 'E-mail confirmado. Você já pode escrever no mural.',
} as const

export const DELETION_PENDING = {
  titulo: 'Falta apagar o login',
  texto: 'A cópia e o que você escreveu no mural já saíram do servidor. Falta só o login.',
} as const

export const DELETE_TEXT = 'Apaga da internet a cópia das anotações, o que você escreveu no mural e o seu login. O que está neste celular continua aqui.'

export interface TermsSection {
  readonly titulo: string
  readonly paragrafos: readonly string[]
}

export const TERMS_INTRO = 'Valem para quem tem conta. Sem conta, nada sai do seu celular.'

export const TERMS_SECTIONS: readonly TermsSection[] = [
  {
    titulo: 'Quem pode ter conta',
    paragrafos: [`Quem já fez ${MIN_AGE} anos. Pedimos a data de nascimento só para conferir a idade, e ela não fica guardada.`],
  },
  {
    titulo: 'O que guardamos',
    paragrafos: [
      'O seu e-mail, o nome que você escolheu e a cópia do que está no app. No mural, também os pedidos, comentários, reações, denúncias e bloqueios.',
      'Na cópia vão o caderno, as memórias da família, os salvos, os santos que você conheceu, as novenas, o Rosário Vivo com os nomes do grupo, os combinados, a paróquia, os horários de oração, onde a leitura parou e as preferências.',
      'As fotos e os nomes das pessoas por quem você reza não vão. Ficam só no celular.',
      'A cópia e os pedidos podem falar de fé e de saúde. Por isso pedimos uma autorização separada, e só guardamos com ela.',
      'Usamos tudo isso só para a conta e o mural funcionarem. Não vendemos dados e não há anúncios.',
    ],
  },
  {
    titulo: 'Quem vê',
    paragrafos: [
      'A cópia das anotações não aparece para nenhuma outra pessoa do app.',
      'O mural é visto por quem tem conta. No pedido sem nome, os outros não sabem quem escreveu, mas quem modera vê o autor.',
    ],
  },
  {
    titulo: 'Onde fica',
    paragrafos: [
      'Em servidores fora do Brasil, de duas empresas dos Estados Unidos: o Google, que cuida do login, e a Cloudflare, que guarda o resto.',
      'O envio é protegido, mas quem cuida do servidor da Claritas tem acesso técnico ao que está nele.',
    ],
  },
  {
    titulo: 'Fora do mural',
    paragrafos: [
      `Quem desrespeita as regras pode ter o texto apagado e deixar de escrever no mural. Todo pedido sai sozinho depois de ${INTENTION_LIFE_DAYS} dias.`,
      'O mural não é um serviço de socorro. Em perigo, ligue 190. Para conversar com alguém, a qualquer hora, ligue 188.',
    ],
  },
  {
    titulo: 'Como apagar',
    paragrafos: [
      'Em Ajustes, abra Sua conta e toque em Apagar a conta. Saem do servidor a cópia, o login e, na mesma hora, tudo o que você escreveu no mural, com ou sem o seu nome. As anotações do celular continuam nele.',
      'De uma conta suspensa ficam só códigos feitos a partir da conta e do e-mail, que não mostram quem é a pessoa. Eles servem para ela não voltar com o mesmo e-mail.',
      'Cópias de segurança dessas empresas ainda podem guardar o que foi apagado: até 7 dias na Cloudflare e até 180 dias no Google.',
      'Sem o app, ou para ver e corrigir os seus dados, escreva para contato@leobius.com.br e peça.',
    ],
  },
]
