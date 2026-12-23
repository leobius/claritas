import type { GuidedPath } from '../types'

const FIRST_TIME: GuidedPath = {
  id: 'primeira-vez',
  titulo: 'Nunca fui, ou faz tempo',
  chamada: 'Pode entrar. Não precisa saber rezar.',
  abertura: {
    titulo: 'Quase todo mundo se perde nas primeiras Missas. Passa.',
    texto: 'Estas são as perguntas que muita gente tem vergonha de fazer. Uma de cada vez.',
    cena: 'porta',
  },
  passos: [
    {
      titulo: 'Posso entrar sem ser batizado?',
      texto: 'Pode. A entrada na Missa é livre e de graça para qualquer pessoa: quem nunca rezou, quem é de outra religião, quem sumiu há anos. Ninguém pede documento na porta.',
      veja: { rotulo: 'Achar uma Igreja perto', leva: { tipo: 'pagina', page: { kind: 'paroquia' } } },
      cena: 'porta',
    },
    {
      titulo: 'Que roupa eu uso?',
      texto: 'A que você tem. Calça jeans e tênis podem. Limpa e discreta já está bom. Se só tiver chinelo, ou se for direto do trabalho, vá assim mesmo.',
      nota: 'Na Bíblia, São Tiago já corrigia quem dava o melhor lugar à pessoa bem-vestida e deixava a pessoa pobre de pé (Tg 2,1-4).',
      cena: 'nave',
    },
    {
      titulo: 'O que eu faço quando entrar?',
      texto:
        'Se não souber, só entre e sente. Você vai ver gente dobrar um joelho até o chão: é assim que se saúda e se adora Jesus. Ele está no sacrário, a caixinha, quase sempre dourada, onde fica guardado o pão consagrado, que é o Corpo dele.',
      nota: 'Na porta costuma haver água benta. Quem quer molha os dedos e faz o sinal da cruz, para lembrar do Batismo. Não sabe fazer? Tudo bem, passe direto.',
      cena: 'sacrario',
    },
    {
      titulo: 'Onde eu sento?',
      texto: 'Escolha um banco do meio para trás: dali você vê o que os outros fazem. Nenhum tem dono. Na ponta, perto do corredor, dá para sair sem pedir licença.',
      cena: 'banco',
    },
    {
      titulo: 'E quando eu levanto?',
      texto: 'Um segundo depois dos outros. Se errar, ninguém para a Missa.',
      nota: 'No centro da Missa, quando o pão e o vinho se tornam o Corpo e o Sangue de Jesus, quase todos se ajoelham. Se não puder, ou ainda não acreditar nisso, fique de pé ou sente-se, em silêncio.',
      cena: 'povo',
    },
    {
      titulo: 'E se eu não souber as respostas?',
      texto: 'Então só escute. Ninguém repara em quem está calado. Muitas Igrejas têm folheto ou telão, e com o tempo as palavras vão ficando.',
      nota: 'Mais para o fim, o padre costuma convidar todos a desejar a paz a quem está perto. Um aperto de mão ou um sorriso basta. O abraço é só para quem quiser.',
      cena: 'povo',
    },
    {
      titulo: 'Quanto tempo dura? Posso sair antes?',
      texto: 'No Domingo, por volta de uma hora, às vezes um pouco mais. Se precisar sair, saia sem culpa. A bênção vem no fim, e ela também é para você.',
      nota: 'Se der vontade de chorar, chore, ali mesmo ou lá fora. Em toda Missa a Igreja reza por quem já morreu. Se você sente falta de alguém, diga o nome em silêncio.',
      cena: 'leitura',
    },
    {
      titulo: 'Posso entrar na fila da comunhão?',
      texto:
        'Se você não recebeu o Batismo, não é católico ou não fez a Primeira Comunhão, ainda não. Se fez, mas está longe há muito tempo ou cometeu um pecado grave, a confissão vem antes. Fique no banco e reze. Muita gente fica, por muitos motivos.',
      dizer: 'Jesus, hoje eu ainda não posso te receber na comunhão, mas quero estar perto de ti. Vem ao meu coração.',
      nota: 'Pecado grave é algo sério, feito sabendo e querendo. Comungar é receber Jesus: vai o católico preparado, em jejum há uma hora (água e remédio podem). Quem fica também participa de verdade.',
      cena: 'comunhao',
    },
    {
      titulo: 'Tenho que dar dinheiro?',
      texto: 'Não, a Missa não se paga. Em algum momento uma cesta corre os bancos, e você só passa adiante. Quem pode e quer deixa algo, que ajuda a paróquia e os pobres. Deu vergonha? Passe do mesmo jeito.',
      cena: 'povo',
    },
    {
      titulo: 'E se em casa não gostarem?',
      texto: 'Conte antes, com calma. Se você é menor de idade, vá com alguém de casa ou combine com quem cuida de você. Se ouvir um não, espere e peça de novo outro dia. Rezar em casa, com as suas palavras, você já pode.',
      dizer: 'Queria ir à Missa no Domingo, para conhecer. Quer vir comigo?',
      nota: 'Se contar não for seguro, fale primeiro com um adulto em quem você confia: alguém da família, da escola ou da paróquia.',
      cena: 'banco',
    },
    {
      titulo: 'E se eu não conhecer ninguém?',
      texto:
        'É normal, muita gente vai sem companhia. Chegue dez minutos antes: dá tempo de escolher lugar e olhar em volta. Na saída, se quiser, diga uma frase ao padre ou a quem recebe as pessoas na porta. Se ninguém falar com você na primeira, volte.',
      dizer: 'É a minha primeira vez.',
      nota: 'Para quem já foi e parou: "Faz muito tempo que eu não venho." Também basta. E, se ficou alguma dúvida sobre comungar, pergunte ao padre.',
      cena: 'saida',
    },
  ],
  fim: {
    titulo: 'Entre. Não precisa saber nada.',
    texto: 'Por fora, um vitral parece escuro. É de dentro que ele acende. Lá dentro está Jesus, vivo, que te ama e deu a vida para te salvar. Escolha um Domingo e confirme o horário com a paróquia.',
    acoes: [
      { rotulo: 'Pedir companhia', leva: { tipo: 'convite', id: 'pedir-companhia' } },
      { rotulo: 'Fui. E agora?', leva: { tipo: 'caminho', id: 'depois-da-primeira' } },
      { rotulo: 'Quero receber o Batismo', leva: { tipo: 'caminho', id: 'quero-ser-batizado' } },
    ],
  },
  fontes: [
    'Código de Direito Canônico, câns. 842, 844, 912 a 916, 919, 1170 e 1221.',
    'Catecismo da Igreja Católica, nn. 1185, 1351, 1355, 1371, 1376, 1378, 1379, 1382, 1385 a 1389, 1415, 1857 a 1859, 2178, 2181 e 2743.',
    'Instrução Geral sobre o Missal Romano, tradução para o Brasil, nn. 43, 73, 78, 79, 82, 140, 154, 274, 311, 314 e 355.',
    'Bento XVI, Sacramentum caritatis (2007), nn. 50, 55 e 56: quem não pode comungar participa da Missa com fruto, e a comunhão espiritual.',
    'João Paulo II, Ecclesia de Eucharistia (2003), nn. 34 a 38.',
    'Congregação para o Culto Divino, Redemptionis sacramentum (2004), nn. 72, 81 e 83 a 85.',
    'Papa Francisco, Evangelii gaudium (2013), nn. 47 e 164.',
    'Papa Francisco, audiências gerais de 20 de dezembro de 2017 (chegar antes), 7 de março de 2018 (não se paga a Missa, e o nome de quem morreu dito em silêncio), 21 de março de 2018 (comunhão) e 2 de maio de 2018 (água benta).',
    'Carta de São Tiago 2,1-4, na Nova Vulgata (vatican.va).',
    'Duração da Missa: 60 a 65 minutos, segundo a página para visitantes de uma paróquia dos Estados Unidos (lorettochurch.org). Varia de um lugar para outro.',
  ],
}

export default FIRST_TIME
