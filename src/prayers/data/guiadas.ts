import type { Speaker } from '../../voice/speaker'

export type GuidedPrayerId = 'manha' | 'noite'

export interface GuidedStep {
  readonly titulo: string
  readonly instrucao: string
  readonly leitura?: readonly string[]
  /** Texto para rezar neste passo, escrito para o app. */
  readonly oracao?: string
  readonly voz?: Speaker
  /** Oração do app rezada neste passo, mostrada com o latim quando houver. */
  readonly prayerId?: string
  /** Quem fala neste passo, quando a oração é em família. */
  readonly quem?: string
  readonly momento?: 'menino' | 'canto'
}

export interface GuidedPrayer<Id extends string = string> {
  readonly id: Id
  readonly titulo: string
  readonly resumo: string
  readonly passos: readonly GuidedStep[]
  readonly fonte: string
  /** Aberta em tela cheia, para deixar o celular na mesa. */
  readonly naMesa?: true
}

export const GUIDED_PRAYERS: readonly GuidedPrayer<GuidedPrayerId>[] = [
  {
    id: 'manha',
    titulo: 'Oração da manhã',
    resumo: 'Começar o dia agradecendo e entregando tudo a Deus, em poucos minutos.',
    passos: [
      {
        titulo: 'Ao abrir os olhos',
        instrucao:
          'Antes de pegar o celular ou pensar nos compromissos, dê o primeiro pensamento do dia a Deus. Ainda na cama ou já de pé, faça o sinal da cruz devagar.',
        prayerId: 'sinal-da-cruz',
      },
      {
        titulo: 'Na presença de Deus',
        instrucao:
          'Fique um instante em silêncio. Deus já estava aí enquanto você dormia; lembre-se disso antes de dizer qualquer coisa.',
        oracao: 'Meu Deus, eu creio que estais aqui presente, que me vedes e me ouvis. Eu vos adoro e vos amo de todo o coração.',
        voz: 'ela',
      },
      {
        titulo: 'Agradecer',
        instrucao:
          'Agradeça pela noite, pela vida e pelo dia que começa. Depois diga a Deus, com as suas palavras, três coisas concretas pelas quais você é grato hoje: uma pessoa, algo que recebeu, algo que vai viver.',
        oracao:
          'Eu vos agradeço, Senhor, por me terdes criado, feito vosso filho pelo batismo e guardado nesta noite. Obrigado pelo dia que me dais; quero vivê-lo convosco.',
        voz: 'ela',
      },
      {
        titulo: 'Oferecer o dia',
        instrucao:
          'Entregue a Deus tudo o que o dia vai trazer, o trabalho, o cansaço e as alegrias. Assim, mesmo nas horas em que você não puder pensar nele, tudo vira oração.',
        prayerId: 'oferecimento-do-dia',
      },
      {
        titulo: 'Olhar o dia que vem',
        instrucao:
          'Pense rapidamente no que vai acontecer: os encontros, o trabalho, alguma dificuldade que você já prevê. Escolha um propósito pequeno e concreto, como ter paciência com alguém ou fazer bem uma tarefa difícil, e peça ajuda para cumpri-lo.',
        oracao: 'Senhor, dai-me hoje a vossa graça para fazer a vossa vontade e não vos ofender. Ajudai-me no meu propósito.',
        voz: 'ela',
      },
      {
        titulo: 'Com Nossa Senhora',
        instrucao:
          'Coloque o dia nas mãos de Maria. Muitos santos recomendaram rezar três Ave-Marias ao acordar e ao deitar, pedindo a pureza do corpo e da alma.',
        prayerId: 'ave-maria',
      },
      {
        titulo: 'Com o anjo da guarda',
        instrucao: 'Peça ao seu anjo da guarda que o acompanhe durante o dia. Termine com o sinal da cruz.',
        prayerId: 'santo-anjo',
      },
    ],
    fonte:
      'Catecismo da Igreja Católica, n. 2698 (as orações da manhã e da noite na tradição da Igreja); a prática das três Ave-Marias é recomendada por Santo Afonso Maria de Ligório. As orações curtas deste guia foram escritas para o app a partir das fórmulas tradicionais dos manuais de piedade.',
  },
  {
    id: 'noite',
    titulo: 'Oração da noite',
    resumo: 'Rever o dia com Deus: agradecer o bem, pedir perdão e descansar em paz.',
    passos: [
      {
        titulo: 'Na presença de Deus',
        instrucao:
          'Desligue as telas, faça o sinal da cruz e fique um momento em silêncio. Lembre-se de que Deus esteve com você o dia inteiro.',
        prayerId: 'sinal-da-cruz',
      },
      {
        titulo: 'Dar graças',
        instrucao:
          'Percorra o dia do começo ao fim procurando o bem que Deus lhe deu: uma conversa, uma ajuda, um momento de paz, algo que deu certo. Agradeça por cada coisa, pelo nome. Santo Inácio põe o agradecimento antes de tudo, porque ele abre os olhos para ver o resto.',
        oracao: 'Obrigado, Senhor, por tudo o que me destes hoje, pelo que percebi e pelo que nem cheguei a perceber.',
        voz: 'ele',
      },
      {
        titulo: 'Pedir luz',
        instrucao: 'Peça ao Espírito Santo que mostre o dia como Deus o vê, sem desculpas e sem desânimo.',
        oracao: 'Espírito Santo, iluminai-me para que eu veja com verdade o que fiz de bem e de mal neste dia.',
        voz: 'ele',
      },
      {
        titulo: 'Examinar o dia',
        instrucao:
          'Olhe com calma os pensamentos, as palavras, as ações e também o bem que deixou de fazer. Onde amei a Deus e aos outros? Onde fui egoísta, impaciente, desonesto ou preguiçoso? Não é um tribunal: é olhar a própria vida junto com um Pai que ama.',
      },
      {
        titulo: 'Pedir perdão',
        instrucao:
          'Arrependa-se do que não foi bom, mais por amor a Deus do que por medo. Se houver pecado grave, faça o propósito de confessar-se o quanto antes.',
        prayerId: 'ato-de-contricao',
      },
      {
        titulo: 'Propósito para amanhã',
        instrucao:
          'Escolha uma só coisa para melhorar amanhã, pequena e concreta. Amanhã de manhã, lembre-se dela na oração.',
        oracao: 'Senhor, com a vossa graça, amanhã eu quero...',
      },
      {
        titulo: 'Entregar-se nas mãos de Deus',
        instrucao:
          'Entregue a Deus o descanso, as preocupações e as pessoas que você ama. A Igreja reza palavras como estas todas as noites nas Completas, a última oração do dia.',
        oracao: 'Em vossas mãos, Senhor, entrego o meu espírito (Sl 31,6). Guardai-nos, Senhor, enquanto velamos; protegei-nos enquanto dormimos.',
        voz: 'ele',
      },
      {
        titulo: 'Com Nossa Senhora',
        instrucao:
          'As Completas terminam sempre com uma antífona a Nossa Senhora. Reze a Salve-Rainha e faça o sinal da cruz antes de dormir.',
        prayerId: 'salve-rainha',
      },
    ],
    fonte:
      'Exame de consciência de Santo Inácio de Loyola, Exercícios Espirituais, n. 43 (dar graças, pedir luz, examinar, pedir perdão, propor emenda); Catecismo da Igreja Católica, n. 2698; responsório e antífonas das Completas na Liturgia das Horas. As orações curtas deste guia foram escritas para o app.',
  },
]

export function guidedPrayerById(id: string): GuidedPrayer<GuidedPrayerId> | undefined {
  return GUIDED_PRAYERS.find((prayer) => prayer.id === id)
}

const AFTERNOON_HOUR = 15

export function guidedPrayerForNow(now: Date = new Date()): GuidedPrayerId {
  return now.getHours() < AFTERNOON_HOUR ? 'manha' : 'noite'
}
