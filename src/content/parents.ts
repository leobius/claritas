import { INTENTION_LIFE_DAYS, MIN_AGE } from '../cloud/contract'

export interface ParentSection {
  readonly titulo: string
  readonly paragrafos: readonly string[]
}

export const PARENTS_INTRO = 'Se você cuida de um adolescente que usa a Claritas, esta página é para você.'

const SECTIONS: readonly ParentSection[] = [
  {
    titulo: 'O que é a Claritas',
    paragrafos: [
      'Um aplicativo que apresenta Jesus e a fé católica a quem está chegando: a Missa, as orações, os santos. É gratuito, funciona sem internet e foi pensado para quem tem 13 anos ou mais.',
    ],
  },
  {
    titulo: 'O que ele guarda',
    paragrafos: [
      'Tudo o que ele guarda fica só no aparelho: o nome, as anotações, as orações, os santos lidos, as pessoas por quem se reza, a paróquia com as fotos e anotações, as preferências. Nada chega até nós. Não há conta, anúncio, compra, rastreio nem conversa com outras pessoas dentro dele.',
      'No Android, a Claritas fica fora da cópia automática do celular. Nos Ajustes, dá para guardar uma cópia num arquivo, útil na troca de aparelho, ou apagar tudo. Os nomes das pessoas por quem se reza e as fotos da paróquia não entram nesse arquivo. A localização só é usada se alguém tocar em "Igrejas perto de mim", dentro do aparelho, e não é guardada.',
      'O arquivo não tem senha: quem o abre consegue ler as anotações. Se elas são de um adolescente, converse antes de ler.',
    ],
  },
  {
    titulo: 'Assuntos difíceis',
    paragrafos: [
      'A vida dos santos passa por doença, luto, vício, violência e martírio, que é ser morto por causa da fé. Tudo é contado com sobriedade, e algumas pinturas antigas mostram essas cenas. Há também respostas sobre namoro e sobre os abusos cometidos por padres.',
      'Nas páginas sobre perda, solidão e violência há telefones de ajuda. E o conselho se repete: conte a um adulto em quem você confia. Se esse adulto for você, escute primeiro, com calma.',
    ],
  },
  {
    titulo: 'O que ele não faz',
    paragrafos: [
      'Não ouve confissão, não faz o trabalho de um padre ou de um psicólogo e não substitui a Missa nem a paróquia. Ninguém responde do outro lado, nem pessoa nem robô.',
      'Às vezes ele convida a entrar numa Igreja, a visitar alguém ou a falar com um padre. Com menores de idade, combinem antes e vá junto.',
    ],
  },
  {
    titulo: 'Sem truque para prender',
    paragrafos: [
      'Não há ranking, prêmio nem sequência de dias a manter, e nenhuma notificação chama de volta. Quando um canto toca, o celular pode pedir permissão para notificações: ela só serve para mostrar os botões do som. Para limitar o tempo de tela, use os controles parentais do celular.',
    ],
  },
  {
    titulo: 'Para viver em família',
    paragrafos: [
      'Leiam a história de um santo à mesa. No carro, rezem uma dezena do terço: um Pai-Nosso, dez Ave-Marias e um Glória. Se houve Batismo, conte como foi o dia. E, se o convite para a Missa vier do adolescente, aceite.',
      'Quem não é católico também pode participar: pergunte o que chamou a atenção na leitura.',
    ],
  },
  {
    titulo: 'Quem faz e com quem falar',
    paragrafos: [
      'A Claritas é mantida pela Leobius e não tem fins lucrativos. Não é um canal oficial da Igreja. As fontes estão nas páginas, para conferir.',
      'Achou um erro, ou algo que não serve para um adolescente? Escreva para contato@leobius.com.br.',
    ],
  },
]

const NO_ACCOUNT = ' Não há conta, anúncio, compra, rastreio nem conversa com outras pessoas dentro dele.'
const NOBODY_ANSWERS = ' Ninguém responde do outro lado, nem pessoa nem robô.'

const ACCOUNT_SECTION: ParentSection = {
  titulo: 'A conta e o mural de orações',
  paragrafos: [
    `A conta é opcional e só para quem tem ${MIN_AGE} anos ou mais. Com ela, uma cópia do que a pessoa guardou fica nos nossos servidores, para passar a outro celular. Sem ela, tudo continua só no aparelho. Não há anúncio, compra nem rastreio.`,
    'No mural, quem tem conta pede oração e os outros respondem que rezaram ou deixam um comentário, à vista de todos. Não há conversa particular entre pessoas. Links, telefones e e-mails são recusados.',
    `Qualquer pessoa pode denunciar ou bloquear, e nós tiramos o que ofende ou põe alguém em risco. Cada pedido some em ${INTENTION_LIFE_DAYS} dias. A conta pode ser apagada no app, com tudo o que foi escrito.`,
  ],
}

const without = (text: string) => (section: ParentSection): ParentSection => ({ ...section, paragrafos: section.paragrafos.map((paragraph) => paragraph.replace(text, '')) })

export function parentsSections(hasCloud: boolean): readonly ParentSection[] {
  if (!hasCloud) return SECTIONS
  const [about, keeps, ...others] = SECTIONS
  const device = without(NO_ACCOUNT)({ ...keeps, paragrafos: keeps.paragrafos.map((paragraph) => paragraph.replace('Tudo o que ele guarda fica só no aparelho:', 'Sem conta, tudo o que ele guarda fica só no aparelho:')) })
  return [about, device, ACCOUNT_SECTION, ...others.map(without(NOBODY_ANSWERS))]
}
