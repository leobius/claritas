import type { GuidedPath } from '../types'

const path: GuidedPath = {
  id: 'voltar',
  titulo: 'Faz tempo que não vou',
  chamada: 'Parei de ir à Missa. Ainda posso voltar?',
  abertura: {
    titulo: 'Faz tempo? Entre do mesmo jeito.',
    texto: 'Um ano, dez, ou desde a Primeira Comunhão. Talvez desde que perdeu alguém. Você não precisa explicar nada na porta. O Batismo que você recebeu não se apagou. A casa continua sua.',
    cena: 'porta',
  },
  passos: [
    {
      titulo: 'Posso ir sem me confessar?',
      texto:
        'Pode. Venha neste Domingo, mesmo antes de se confessar. Para comungar, confesse-se primeiro. Até lá, fique no banco nessa hora e reze. Muita gente fica, por muitos motivos. Depois da confissão, se já fez a Primeira Comunhão, vá comungar.',
      nota: 'Comungar é receber o próprio Jesus. Deixar a Missa sabendo e querendo é algo sério, e a confissão refaz a amizade com Ele. Se você não ia porque não podia, não se culpe.',
      cena: 'comunhao',
    },
    {
      titulo: 'Por que me confessar?',
      texto:
        'Jesus contou a história de um filho que foi embora, gastou tudo e voltou com um pedido de perdão ensaiado. O pai o viu de longe, correu e o abraçou antes da primeira palavra (Lc 15,20). É assim que Deus recebe quem se confessa.',
      nota: 'Só Deus perdoa os pecados. Jesus quis que esse perdão chegasse pela voz dos apóstolos (Jo 20,22-23) e, hoje, pela voz dos bispos e dos padres.',
      cena: 'lamparina',
    },
    {
      titulo: 'Como eu começo?',
      texto:
        'Pergunte o horário de confissão ao padre ou na secretaria, a sala onde a paróquia atende. Na hora, faça o sinal da cruz e diga há quanto tempo não se confessa, ou que é a primeira vez. Se travar, uma frase basta. Ele ajuda com o resto.',
      dizer: 'Padre, faz muito tempo. O senhor me ajuda?',
      nota: 'Você não incomoda. É para isso que ele está ali.',
      cena: 'confissao',
    },
    {
      titulo: 'E se eu não lembrar de tudo?',
      texto:
        'Comece pelo mais sério: o que você fez e, mais ou menos, quantas vezes. Diga o que lembra, sem esconder nada de propósito. O padre ajuda. Não precisa contar a história toda nem dizer nomes. O que mais conta é arrepender-se e querer mudar.',
      nota: 'O que você esquecer sem querer também está perdoado. Se for algo sério e vier à memória depois, conte na próxima. O que já contou não precisa repetir.',
      cena: 'banco',
    },
    {
      titulo: 'Tenho vergonha de contar',
      texto:
        'Quase todo mundo tem. O padre já ouviu de tudo, e também se confessa. O que você disser, ele não pode contar a ninguém, nunca. Se ajudar, vá a outra paróquia, ou procure um confessionário, a cabine com uma grade entre vocês dois.',
      nota: 'O papa Francisco lembrava o que as mães e as avós diziam: "é melhor corar uma vez do que empalidecer mil vezes". Corar é ficar vermelho.',
      cena: 'confissao',
    },
    {
      titulo: 'Tenho menos de 18. Muda algo?',
      texto:
        'Só o cuidado. Confesse-se na Igreja, onde os outros veem e ninguém escuta, e vá com alguém de confiança. Se quiserem marcar a sós em outro lugar, você pode dizer não. O segredo obriga o padre, não você: conte o que quiser a quem confia.',
      dizer: 'Padre, pode ser aqui, onde todo mundo vê?',
      nota: 'Se alguém machuca ou machucou você, a culpa não é sua. Conte também fora da confissão, a um adulto em quem confia: da família, da escola ou da paróquia. Ou ligue 100: é grátis, dia e noite.',
      veja: { rotulo: 'Preciso de ajuda', leva: { tipo: 'pagina', page: { kind: 'ajuda' } } },
      cena: 'nave',
    },
    {
      titulo: 'Minha situação é complicada',
      texto:
        'Mora junto, casou só no civil, se separou e tem outra pessoa, passou por outra Igreja ou religião? Venha à Missa e converse com o padre, com calma. A resposta pode demorar, ou não ser a que você quer. Há lugar para você na Missa.',
      nota: 'Para comungar, espere essa conversa. Quem só se separou não precisa esperar: vale o mesmo caminho de todos, a confissão. Se a situação é dos seus pais, ela não impede a sua volta.',
      cena: 'povo',
    },
  ],
  fim: {
    titulo: 'Comece por sentar num banco.',
    texto: 'O papa Francisco escreveu que Deus nunca se cansa de perdoar. Jesus ama você, deu a vida por você e já esperava a sua volta.',
    acoes: [
      { rotulo: 'Como se confessar', leva: { tipo: 'aba', tab: 'aprender', parte: 'confissao' } },
      { rotulo: 'Não fiz a Primeira Comunhão', leva: { tipo: 'caminho', id: 'quero-ser-batizado' } },
      { rotulo: 'Pedir companhia', leva: { tipo: 'convite', id: 'pedir-companhia' } },
    ],
  },
  fontes: [
    'Evangelho de São Lucas 15,11-24 e de São João 20,22-23, na Bíblia Ave-Maria, conferidos com a Nova Vulgata.',
    'Catecismo da Igreja Católica, n. 1272 (o Batismo não se apaga), nn. 1382, 1385 e 1457 (confessar-se antes de comungar), nn. 1423 a 1468 (a confissão), n. 1467 (o segredo) e n. 2181 (a Missa de Domingo).',
    'Código de Direito Canônico, câns. 843, 916, 964, 979, 983, 986, 988 e 991.',
    'Ritual da Penitência, edição portuguesa, nn. 10, 16, 18, 41, 44 e 45 (liturgia.pt).',
    'Papa Francisco, audiências gerais de 20 de novembro de 2013 (a vergonha, e o papa também se confessa) e 19 de fevereiro de 2014 (quando já passou muito tempo).',
    'Papa Francisco, Evangelii gaudium (2013), nn. 3, 44 e 164.',
    'João Paulo II, Familiaris consortio (1981), nn. 81 a 84, e papa Francisco, Amoris laetitia (2016), nn. 242, 243, 297 a 300 e 312: as situações que pedem conversa.',
    'Penitenciaria Apostólica, Nota sobre a importância do foro interno e a inviolabilidade do sigilo sacramental (2019), textos em italiano e inglês: o segredo não tem exceção, e o confessor orienta a vítima sobre como denunciar.',
    'Confissão de menores em lugar visível: Arquidiocese de São Paulo, Diretrizes para a proteção de menores (2023), n. 13, e, sobre ficar sempre à vista dos outros quando há menores, Vicariato da Cidade do Vaticano, Diretrizes (2019), D, 1.',
    'Disque 100, do Ministério dos Direitos Humanos e da Cidadania: gratuito, 24 horas, todos os dias (gov.br).',
  ],
}

export default path
