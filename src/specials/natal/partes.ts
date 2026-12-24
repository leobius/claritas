import { epiphanyOf } from './periodo'
import type { SpecialPart } from '../types'
import { LUCAS_2, LUCAS_2_CREDITO, MENSAGEM_DA_CEIA, NOITE_FELIZ_CREDITO } from './textos'

const DIREITO_CANONICO = 'Código de Direito Canônico, cânones 916, 917, 919, 1246 a 1248 e 1251. https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html'
const DIRETORIO = 'Diretório sobre a piedade popular e a liturgia (2001), n. 109 a 118. https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html'
const INDULGENCIAS = 'Enchiridion Indulgentiarum, norma 20 e concessões 4 e 26. https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html'

const NATAL: SpecialPart = {
  id: 'natal',
  rotulo: 'Natal',
  blocos: [
    {
      tipo: 'presepio',
      titulo: 'Monte o presépio',
      texto: 'Cada gesto de preparação traz alguém para perto da manjedoura. Toque no que você já fez ou decidiu fazer.',
      gestos: [
        { id: 'estrela', titulo: 'Confessar-me', texto: 'O melhor presente para levar ao Menino. Muitas paróquias abrem mais horários nesta semana.', chegou: 'A estrela acendeu sobre a gruta.' },
        { id: 'pastores', titulo: 'Escolher a minha Missa', texto: 'Os pastores foram depressa (Lc 2,16). Veja já o horário na sua paróquia.', chegou: 'Os pastores chegaram.' },
        { id: 'familia', titulo: 'Chamar quem passaria sozinho', texto: 'Maria e José também procuraram um lugar naquela noite (Lc 2,7).', chegou: 'Maria e José encontraram lugar.' },
        { id: 'ovelhas', titulo: 'Separar algo para um pobre', texto: 'Entre os presentes da casa, a Igreja pede que haja um para quem não tem.', chegou: 'As ovelhas vieram com os pastores.' },
        { id: 'animais', titulo: 'Combinar a oração da ceia', texto: 'Avise quem cozinha: são poucos minutos antes de servir.', chegou: 'O boi e o burro se aquietaram.' },
        { id: 'lanterna', titulo: 'Rezar cinco minutos hoje', texto: 'Sem celular, diante do presépio ou de uma vela acesa.', chegou: 'Há luz na gruta.' },
      ],
      meninoEm: (ano) => `${ano}-12-24`,
      reisEm: epiphanyOf,
    },
    {
      tipo: 'dias-de-missa',
      titulo: 'Anote os dias de Missa',
      texto: 'São dias de preceito: todo católico participa da Missa. Cada dia pede a sua, e a do Natal não vale pelo domingo.',
    },
    {
      tipo: 'perguntas',
      titulo: 'Tira-dúvidas',
      itens: [
        { pergunta: 'A Missa da noite do dia 24 vale?', resposta: 'Vale. O preceito se cumpre no próprio dia ou na noite da véspera, em qualquer Igreja católica. Quem vai à Missa do Galo já participou da Missa de Natal.', fonte: 'cân. 1248' },
        { pergunta: 'Posso comungar no dia 24 à noite e no dia 25?', resposta: 'Pode. E, se as duas comunhões caírem no mesmo dia, a segunda é permitida quando você participa da Missa inteira.', fonte: 'cân. 917' },
        { pergunta: 'Vou à Missa depois da ceia. Quanto tempo sem comer?', resposta: 'Uma hora antes da comunhão, não da Missa. Água e remédio podem. Idosos, doentes e quem cuida deles estão dispensados.', fonte: 'cân. 919' },
        { pergunta: 'Preciso me confessar antes?', resposta: 'Precisa quem tem consciência de um pecado grave. Para os outros, é um ótimo jeito de chegar ao Natal. Se faz muito tempo, diga isso ao padre: ele ajuda.', fonte: 'cân. 916' },
        { pergunta: 'Natal na sexta-feira: posso comer carne?', resposta: 'Pode. Quando uma solenidade cai na sexta-feira, a abstinência fica suspensa. O mesmo vale para o 1.º de janeiro.', fonte: 'cân. 1251' },
        { pergunta: 'O dia 24 é de jejum?', resposta: 'Hoje não é obrigatório. Antigamente a véspera do Natal era dia de jejum e abstinência, e a festa começava depois da Missa. Quem quiser pode guardar uma refeição mais simples até a noite.', fonte: 'cân. 1251; Código de 1917, cân. 1252' },
        { pergunta: 'Trabalho no Natal ou estou doente. É pecado faltar?', resposta: 'Não, se você realmente não pode ir. Reze em casa, leia o Evangelho do dia e, se der, acompanhe a Missa pela TV. Vá assim que puder.', fonte: 'cân. 1248; Catecismo, 2181' },
      ],
    },
    {
      tipo: 'musicas',
      titulo: 'Música para a casa',
      texto: 'Para tocar enquanto a mesa é posta ou o presépio é montado.',
    },
    {
      tipo: 'roteiro',
      titulo: 'Para o Natal não passar correndo',
      itens: [
        { quando: 'Até 24', titulo: 'Deixe a manjedoura vazia', texto: 'Monte o presépio sem o Menino. A espera faz parte da festa, e as crianças entendem na hora.' },
        { quando: 'Noite de 24', titulo: 'O Menino antes da ceia', texto: 'Primeiro a oração e o Menino no presépio, depois a comida e os presentes. A ordem ensina quem é o aniversariante.' },
        { quando: 'Dia 25', titulo: 'Receba a bênção do Papa', texto: 'Ele costuma abençoar a cidade e o mundo ao meio-dia de Roma, 8h em Brasília. Pela TV ou pela internet também vale, com a indulgência plenária nas condições de costume.' },
        { quando: 'Dia 25', titulo: 'Ligue para alguém', texto: 'Mensagem é boa, voz é melhor. Escolha uma pessoa que talvez não receba nenhuma ligação hoje.' },
        { quando: 'Até a Epifania', titulo: 'Não desmonte ainda', texto: 'O Natal dura oito dias como se fosse um só, e o tempo de festa segue até o Batismo do Senhor. Continue rezando diante do presépio.' },
      ],
    },
    {
      tipo: 'atalhos',
      titulo: 'Para rezar',
      itens: [
        { titulo: 'Novena de Natal', detalhe: 'Até o dia 24, com as antífonas do Ó', page: { kind: 'oracao', id: 'novena-de-natal' } },
        { titulo: 'Ato de Contrição', detalhe: 'Para antes e depois da confissão', page: { kind: 'oracao', id: 'ato-de-contricao' } },
        { titulo: 'O terço', detalhe: 'O nascimento de Jesus é o terceiro mistério gozoso', page: { kind: 'terco' } },
      ],
    },
  ],
  fontes: [DIREITO_CANONICO, DIRETORIO, INDULGENCIAS],
}

const CEIA: SpecialPart = {
  id: 'ceia',
  rotulo: 'A ceia',
  blocos: [
    {
      tipo: 'oracoes-guiadas',
      titulo: 'Como rezar na hora da ceia',
      texto: 'Coloque o celular na mesa e siga os passos. Não precisa saber nada de cor, nem ser padre: pais, avós ou você mesmo podem conduzir.',
      opcoes: [
        { guiadaId: 'ceia-de-natal', tempo: 'Uns 10 minutos' },
        { guiadaId: 'ceia-curta', tempo: '2 minutos' },
      ],
    },
    {
      tipo: 'compartilhar',
      titulo: 'Avise a família',
      texto: 'Mande o roteiro no grupo e já combine quem lê e quem coloca o Menino no presépio.',
      botao: 'Mandar no grupo',
      mensagem: MENSAGEM_DA_CEIA,
    },
    {
      tipo: 'perguntas',
      titulo: 'E se...',
      itens: [
        { pergunta: 'Minha família não reza. Como faço?', resposta: 'Combine antes com quem recebe e escolha a versão curta. Convide sem cobrar. Uma criança colocando o Menino no presépio costuma abrir mais corações do que um discurso.' },
        { pergunta: 'Se ninguém quiser rezar comigo?', resposta: 'Faça o sinal da cruz e reze em silêncio, sem irritação. Sirva, escute, ajude a lavar a louça. Isso também anuncia o Natal.' },
        { pergunta: 'Rezamos antes ou depois da meia-noite?', resposta: 'Tanto faz. O dia de Natal, na liturgia, já começa ao anoitecer do dia 24. O melhor horário é aquele em que todos ainda estão juntos e ninguém está com pressa.' },
        { pergunta: 'Vou passar sozinho. O que faço?', resposta: 'Vá à Missa da noite: lá você tem família. Em casa, ponha a mesa com cuidado, acenda uma vela e leia o Evangelho. Deus nasceu numa noite sem lugar e sem plateia.' },
        { pergunta: 'Posso abençoar a mesa sem um padre?', resposta: 'Pode. Todo batizado é chamado a abençoar, e a bênção da mesa é da família. Ao padre ficam a Missa, a confissão e as bênçãos próprias da Igreja.', fonte: 'Catecismo, 1669' },
      ],
    },
    {
      tipo: 'leitura',
      titulo: 'Para ler em voz alta',
      referencia: 'Evangelho segundo São Lucas 2,1-14',
      paragrafos: LUCAS_2,
      credito: LUCAS_2_CREDITO,
      nota: '"A claridade de Deus os cercou de luz." Em latim, claritas Dei. É daqui que vem o nome da Claritas.',
    },
    { tipo: 'canto', titulo: 'Noite feliz', credito: NOITE_FELIZ_CREDITO },
  ],
  fontes: [DIRETORIO, 'Catecismo da Igreja Católica, n. 1669.'],
}

const ANO_NOVO: SpecialPart = {
  id: 'ano-novo',
  rotulo: 'Ano novo',
  blocos: [
    {
      tipo: 'gracas',
      titulo: 'O seu ano em três graças',
      texto: 'Antes de pedir coisas para o ano que vem, olhe para trás. O que Deus lhe deu neste ano?',
    },
    {
      tipo: 'oracoes-guiadas',
      titulo: 'Para rezar na virada',
      texto: 'Agradecer, pedir perdão e entregar o ano novo. Dá para fazer sozinho ou com os amigos, minutos antes dos fogos.',
      opcoes: [{ guiadaId: 'virada-do-ano', tempo: 'Uns 15 minutos' }],
    },
    {
      tipo: 'perguntas',
      titulo: 'Tira-dúvidas',
      itens: [
        { pergunta: 'O 1.º de janeiro é dia de Missa?', resposta: 'É. A Igreja celebra Santa Maria, Mãe de Deus, e é dia de preceito no Brasil. A Missa da noite do dia 31 também vale.', fonte: 'cân. 1246 e 1248' },
        { pergunta: 'Vou viajar. Vale a Missa de outra cidade?', resposta: 'Vale a Missa de qualquer Igreja católica, em qualquer lugar do mundo. Procure o horário antes de sair: em cidade de praia, as Missas costumam lotar.', fonte: 'cân. 1248' },
        { pergunta: 'O que é a indulgência do fim do ano?', resposta: 'Quem participa do Te Deum na Igreja no dia 31, ou do Veni Creator no dia 1.º, pode receber indulgência plenária. As condições são confissão, comunhão, oração pelo Papa e nenhum apego ao pecado.', fonte: 'Enchiridion Indulgentiarum, 26' },
        { pergunta: 'E as simpatias da virada?', resposta: 'Roupa de cor para atrair sorte, lentilha para ter dinheiro: o católico não precisa disso. Quem guia o ano é Deus, não um ritual. Vista branco se quiser, porque é bonito, e ponha a confiança nele.', fonte: 'Catecismo, 2111' },
      ],
    },
    {
      tipo: 'roteiro',
      titulo: 'Os primeiros dias do ano',
      itens: [
        { quando: '31 de dezembro', titulo: 'Te Deum', texto: 'Pergunte se a sua paróquia canta o hino de ação de graças na última Missa do ano.' },
        { quando: '1.º de janeiro', titulo: 'Mãe de Deus e Dia da Paz', texto: 'Comece o ano com ela. Reze também pela paz: a Igreja dedica este dia a isso há mais de cinquenta anos.' },
        { quando: 'Epifania', titulo: 'Abençoe a casa', texto: 'É costume escrever na porta, com giz bento, o ano e as letras C, M e B: Cristo abençoe esta casa.' },
        { quando: 'Batismo do Senhor', titulo: 'Guarde o presépio', texto: 'O tempo do Natal termina aqui. Desmontem juntos e agradeçam.' },
      ],
    },
    {
      tipo: 'atalhos',
      titulo: 'Os hinos',
      itens: [
        { titulo: 'Te Deum', detalhe: 'O hino de ação de graças, em português e latim', page: { kind: 'oracao', id: 'te-deum' } },
        { titulo: 'Veni Creator Spiritus', detalhe: 'Para pôr o ano nas mãos do Espírito Santo', page: { kind: 'oracao', id: 'veni-creator' } },
      ],
    },
  ],
  fontes: [DIREITO_CANONICO, DIRETORIO, INDULGENCIAS, 'Catecismo da Igreja Católica, n. 2111 (superstição) e n. 1471 (indulgências).'],
}

export const PARTES_DO_NATAL: readonly SpecialPart[] = [NATAL, CEIA, ANO_NOVO]
