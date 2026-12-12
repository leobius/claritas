export type SacramentGroup = 'iniciacao' | 'cura' | 'servico'
export type SacramentId = 'batismo' | 'crisma' | 'eucaristia' | 'confissao' | 'uncao' | 'ordem' | 'matrimonio'

export interface Sacrament {
  readonly id: SacramentId
  readonly nome: string
  readonly grupo: SacramentGroup
  readonly oQueE: string
  readonly sinal: string
  readonly quem: string
  readonly paraVoce: string
  readonly fonte: string
}

export const GROUP_LABEL: Readonly<Record<SacramentGroup, string>> = {
  iniciacao: 'Iniciação cristã',
  cura: 'Cura',
  servico: 'Serviço da comunhão',
}

const CIC = 'Catecismo da Igreja Católica'

export const SACRAMENTS_INTRO =
  'Os sacramentos são sinais eficazes da graça, instituídos por Cristo e confiados à Igreja: por meio deles, Deus nos dá a sua vida. São sete, e tocam todas as etapas da vida: nascer, crescer, alimentar-se, curar-se e servir.'

export const SACRAMENTS_INTRO_SOURCE = `${CIC}, nn. 1131, 1210 a 1212.`

export const SACRAMENTS: readonly Sacrament[] = [
  {
    id: 'batismo',
    nome: 'Batismo',
    grupo: 'iniciacao',
    oQueE: 'A porta de todos os sacramentos. Apaga o pecado original e todos os pecados, faz de nós filhos de Deus e membros da Igreja.',
    sinal: 'A água derramada sobre a cabeça, ou o mergulho, com as palavras: "Eu te batizo em nome do Pai, e do Filho e do Espírito Santo".',
    quem: 'Normalmente o bispo, o padre ou o diácono. Em perigo de morte, qualquer pessoa pode batizar, com a intenção de fazer o que a Igreja faz.',
    paraVoce: 'Se você é adulto e não é batizado, procure a secretaria da paróquia e peça para fazer o catecumenato, a preparação para receber o Batismo, a Crisma e a Eucaristia.',
    fonte: `${CIC}, nn. 1213 a 1284.`,
  },
  {
    id: 'crisma',
    nome: 'Crisma',
    grupo: 'iniciacao',
    oQueE: 'Completa a graça do Batismo: derrama o Espírito Santo com mais força, une mais a Cristo e dá a coragem de testemunhar a fé.',
    sinal: 'A unção com o óleo do crisma na fronte, com a imposição da mão e as palavras: "Recebe, por este sinal, o Espírito Santo, o Dom de Deus".',
    quem: 'O bispo, ou um padre a quem ele concede essa faculdade.',
    paraVoce: 'Quem é batizado e ainda não foi crismado pode se inscrever na catequese de Crisma da paróquia; há turmas para adultos.',
    fonte: `${CIC}, nn. 1285 a 1321.`,
  },
  {
    id: 'eucaristia',
    nome: 'Eucaristia',
    grupo: 'iniciacao',
    oQueE: 'O próprio Cristo, com o seu Corpo, Sangue, alma e divindade, sob as aparências do pão e do vinho. É a fonte e o ápice de toda a vida cristã.',
    sinal: 'O pão de trigo e o vinho de uva, sobre os quais o sacerdote diz as palavras de Jesus na Última Ceia.',
    quem: 'Só o sacerdote, bispo ou padre, consagra a Eucaristia.',
    paraVoce: 'Para comungar é preciso estar em estado de graça, isto é, sem pecado grave não confessado, e guardar o jejum de uma hora antes da comunhão.',
    fonte: `${CIC}, nn. 1322 a 1419; Código de Direito Canônico, cân. 919.`,
  },
  {
    id: 'confissao',
    nome: 'Confissão',
    grupo: 'cura',
    oQueE: 'Também chamada de Penitência ou Reconciliação. Perdoa os pecados cometidos depois do Batismo e nos reconcilia com Deus e com a Igreja.',
    sinal: 'Os atos do penitente, arrependimento, confissão e penitência, e a absolvição dada pelo sacerdote.',
    quem: 'O sacerdote, que guarda sigilo absoluto sobre tudo o que ouve.',
    paraVoce: 'A Igreja pede a confissão ao menos uma vez por ano, e sempre antes de comungar se houver pecado grave. Veja o passo a passo no tema Confissão.',
    fonte: `${CIC}, nn. 1422 a 1498; Código de Direito Canônico, cân. 989.`,
  },
  {
    id: 'uncao',
    nome: 'Unção dos Enfermos',
    grupo: 'cura',
    oQueE: 'Conforta quem está gravemente doente ou enfraquecido pela idade, une o seu sofrimento à Paixão de Cristo e, se for da vontade de Deus, devolve a saúde.',
    sinal: 'A unção com o óleo dos enfermos na fronte e nas mãos, com a oração do sacerdote.',
    quem: 'Só o sacerdote, bispo ou padre.',
    paraVoce: 'Não é só para a hora da morte: chame o padre quando alguém da família estiver gravemente doente, antes de uma cirurgia séria ou na velhice.',
    fonte: `${CIC}, nn. 1499 a 1532.`,
  },
  {
    id: 'ordem',
    nome: 'Ordem',
    grupo: 'servico',
    oQueE: 'O sacramento pelo qual a missão que Cristo confiou aos apóstolos continua na Igreja. Tem três graus: o diaconato, o presbiterato e o episcopado.',
    sinal: 'A imposição das mãos do bispo e a oração de consagração.',
    quem: 'O bispo.',
    paraVoce: 'Reze pelos padres da sua paróquia e pelas vocações; se sentir o chamado, converse com um sacerdote.',
    fonte: `${CIC}, nn. 1536 a 1600.`,
  },
  {
    id: 'matrimonio',
    nome: 'Matrimônio',
    grupo: 'servico',
    oQueE: 'A aliança pela qual um homem e uma mulher se unem para toda a vida, para o bem dos dois e para acolher e educar os filhos. É sinal do amor de Cristo pela Igreja.',
    sinal: 'O consentimento livre que os noivos trocam diante da Igreja.',
    quem: 'No rito latino, os próprios noivos são os ministros; o sacerdote ou o diácono recebe o consentimento em nome da Igreja.',
    paraVoce: 'Casais que vivem juntos ou casados só no civil podem procurar a paróquia para receber o sacramento; há preparação para noivos.',
    fonte: `${CIC}, nn. 1601 a 1666.`,
  },
]
