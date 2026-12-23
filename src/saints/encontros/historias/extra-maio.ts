import type { EncounterStory } from '../types'

export default [
  {
    id: 'santo-atanasio',
    cenas: [
      {
        rotulo: 'Niceia, 325',
        texto: 'Ainda jovem, acompanhou o seu bispo a um concílio, uma grande reunião da Igreja. Discutiam quem é Jesus: a mais alta das criaturas, como ensinava Ário, ou Deus como o Pai.',
      },
      {
        rotulo: 'Bispo de Alexandria',
        texto: 'Partidários de Ário, com apoio de imperadores, o acusaram de crimes que não cometera. Somando os cinco exílios, passou cerca de dezessete anos longe da sua gente.',
      },
      {
        rotulo: 'No deserto do Egito',
        texto: 'Por três vezes, o refúgio foi o deserto, entre os monges. Escreveu a vida do amigo Santo Antão, que lhe deixou de herança uma das suas duas túnicas de pele.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Voltou para ficar em 366 e viveu em paz os últimos anos. Foi o primeiro a listar exatamente os 27 livros do Novo Testamento, e a fé que defendeu está no Credo até hoje.',
      },
    ],
    gesto: 'Procure o Credo de Niceia e reze sem pressa. Pare um instante em "Deus verdadeiro de Deus verdadeiro".',
    frase: { texto: 'É uma nuvem que logo passa', fonte: 'aos amigos, segundo Teodoreto, História Eclesiástica, III, 5' },
    laco: { id: 'santo-antao', sentido: 'ajudou', texto: 'Santo Antão saiu do deserto para apoiá-lo em Alexandria.' },
  },
  {
    id: 'sao-joao-de-avila',
    cenas: [
      {
        rotulo: 'De Salamanca a Alcalá',
        texto: 'Filho único de uma família rica, largou o curso de leis para levar uma vida de oração. Depois estudou teologia e se fez padre. Quando os pais morreram, deu a herança aos pobres.',
      },
      {
        rotulo: 'O navio que não tomou',
        texto: 'Quis partir para a América como missionário. O arcebispo de Sevilha admirava a sua pregação e pediu que ficasse. Ele ficou e pregou por toda a Andaluzia, no sul da Espanha.',
      },
      {
        rotulo: 'Granada, 1539',
        texto: 'Entre as pessoas que o ouviam pregar estava um português, João Cidade. Naquele dia ele se converteu, e João de Ávila o acompanhou. Hoje o chamamos São João de Deus.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Santa Teresa de Jesus lhe enviou a história da própria vida para que a examinasse. Ele deixou colégios, uma universidade em Baeza e um livro sobre a vida com Deus, o Audi, filia.',
      },
    ],
    gesto: 'Depois da Missa, pergunte a um padre como ele descobriu que queria ser padre.',
    frase: null,
    laco: { id: 'sao-joao-de-deus', sentido: 'recebeu', texto: 'São João de Deus se converteu ao ouvi-lo pregar, e ele o acompanhou depois.' },
  },
  {
    id: 'nereu-e-aquiles',
    cenas: [
      {
        rotulo: 'Uma poesia no túmulo',
        texto: 'Quase tudo o que se sabe com segurança sobre os dois vem de uns versos. O papa São Dâmaso mandou gravá-los sobre o túmulo, ainda no século IV.',
      },
      {
        rotulo: 'Debaixo de Roma',
        texto: 'Foram sepultados na catacumba de Domitila, um cemitério debaixo da terra. Ali mesmo se construiu uma Igreja em honra deles e de Santa Petronila.',
      },
      {
        rotulo: 'O que é lenda',
        texto: 'Mais tarde, um relato fez dos dois servidores de uma nobre, Flávia Domitila, exilados com ela numa ilha. Essa parte é lenda.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'No século XIX, arqueólogos acharam uma coluna com a imagem de Aquiles. A Igreja lembra os dois no mesmo dia, 12 de maio.',
      },
    ],
    gesto: 'Pense numa briga que se arrasta e largue hoje uma arma: a indireta, a resposta atravessada ou o silêncio que castiga.',
    frase: null,
    laco: { id: 'sao-damaso-i', sentido: 'ligado', texto: 'Foi São Dâmaso quem contou em versos a história dos dois.' },
  },
  {
    id: 'sao-pancracio',
    cenas: [
      {
        rotulo: 'O que contam os relatos',
        texto: 'Foram escritos bem mais tarde e misturam história e lenda. Dizem que era órfão, que vinha da Frígia, na atual Turquia, e que foi para Roma com um tio.',
      },
      {
        rotulo: 'Roma, por volta de 500',
        texto: 'O papa São Símaco construiu uma basílica sobre o túmulo do rapaz, na Via Aurélia. O cemitério onde ele estava também tomou o seu nome.',
      },
      {
        rotulo: 'Do outro lado do mar',
        texto: 'Segundo a tradição, um missionário de Roma levou à Inglaterra a lembrança dele. No século VII, conta São Beda, um papa mandou relíquias suas, restos guardados com veneração, a um rei de lá.',
      },
      {
        rotulo: 'Até hoje',
        texto: 'Em Londres, uma Igreja antiga é dedicada a ele, e o nome passou ao bairro e à estação de trem. Na Espanha e na Itália, o povo lhe pede saúde e trabalho.',
      },
    ],
    gesto: 'Lembre uma promessa pequena que você fez a alguém e deixou para depois. Cumpra hoje.',
    frase: null,
    laco: {
      id: 'santo-agostinho-de-cantuaria',
      sentido: 'ligado',
      texto: 'Segundo a tradição, Santo Agostinho de Cantuária lhe dedicou uma Igreja na Inglaterra.',
    },
  },
  {
    id: 'sao-joao-i',
    cenas: [
      {
        rotulo: 'Itália, 523',
        texto: 'João já era idoso quando foi eleito papa. Quem governava a Itália era o rei Teodorico, cristão ariano, de um grupo que não reconhecia Jesus como plenamente Deus.',
      },
      {
        rotulo: 'No caminho, em Corinto',
        texto: 'Um nobre lhe emprestou o cavalo manso da esposa, conta São Gregório Magno. Devolvido, o cavalo não aceitou mais a dona. Acabou dado de presente ao papa.',
      },
      {
        rotulo: 'Constantinopla',
        texto: 'O imperador se prostrou diante dele, e João celebrou ali a Páscoa. Conta-se que, na entrada da cidade, pôs as mãos sobre um cego que lhe pedia ajuda, e ele voltou a ver.',
      },
      {
        rotulo: 'Ravena, maio de 526',
        texto: 'Enfraquecido pela viagem e pela prisão, morreu ali. O corpo foi levado para Roma, para a Basílica de São Pedro. A Igreja o venera como mártir: deu a vida pela fé.',
      },
    ],
    gesto: 'Reze um Pai-Nosso por quem está preso hoje e por quem espera essa pessoa em casa.',
    frase: null,
    laco: { id: 'sao-gregorio-magno', sentido: 'ligado', texto: 'As histórias da viagem dele chegaram até nós contadas por São Gregório Magno.' },
  },
  {
    id: 'sao-bernardino-de-sena',
    cenas: [
      {
        rotulo: 'A peste, 1400',
        texto: 'Órfão desde criança, tinha uns vinte anos quando a peste chegou a Sena. Ele e alguns amigos cuidaram dos doentes de um hospital por vários meses.',
      },
      {
        rotulo: 'A salada',
        texto: 'Comprou uma Bíblia, colheu verduras amargas, sem pão, sal nem azeite, e começou em nome de Jesus. A água descia, e a verdura ficava na boca. Com um só bocado, dizia, passou a tentação de viver assim.',
      },
      {
        rotulo: 'Nas praças da Itália',
        texto: 'Falava simples, com humor, às vezes por horas. As crônicas contam que famílias inimigas fizeram as pazes. No fim, mostrava uma tábua com as letras IHS, do nome de Jesus.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Alguns acharam a tábua uma novidade perigosa. O papa examinou a questão e a aprovou. As mesmas letras estão hoje em muitas Igrejas do Brasil.',
      },
    ],
    gesto: 'Procure as letras IHS numa Igreja perto de você. Quando encontrar, diga baixinho o nome de Jesus.',
    frase: null,
    laco: { id: 'sao-joao-de-capistrano', sentido: 'recebeu', texto: 'São João de Capistrano aprendeu com ele a pregar o nome de Jesus.' },
  },
  {
    id: 'cristovao-magallanes',
    cenas: [
      {
        rotulo: 'Totatiche, Jalisco',
        texto: 'Filho de camponeses, cuidou de ovelhas quando jovem e entrou tarde no seminário. Já padre, voltou à sua terra e abriu escolas e oficinas para o povo.',
      },
      {
        rotulo: 'A partir de 1926',
        texto: 'O governo endureceu as leis contra a Igreja, e muitos católicos pegaram em armas. Ele escreveu que não é com armas que se guarda a religião.',
      },
      {
        rotulo: 'Na prisão, 1927',
        texto: 'Foi preso quando ia celebrar a Missa. Ao padre Agostinho Caloca, bem mais jovem, ofereceram a liberdade. Ele respondeu que só aceitaria se soltassem também o seu pároco.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Os dois morreram juntos. Antes, Cristóvão deu aos soldados o pouco que tinha. A Igreja celebra com ele outros 24 mártires do México, como São Toribio Romo, querido pelos migrantes.',
      },
    ],
    gesto: 'Divida hoje o seu lanche com alguém de quem você anda afastado. Não precisa explicar o motivo.',
    frase: { texto: 'A religião não se propagou nem se há de conservar por meio das armas.', fonte: 'Artigo publicado pouco antes de ser preso, México' },
    laco: { id: null, sentido: 'juntos', texto: 'O padre Agostinho Caloca não quis a liberdade sem ele.' },
  },
  {
    id: 'sao-beda',
    cenas: [
      {
        rotulo: 'Aos sete anos',
        texto: 'Foi confiado a Bento Biscop, abade, o superior de um mosteiro no norte da Inglaterra. Passou depois ao mosteiro irmão, em Jarrow, e ali viveu até a morte.',
      },
      {
        rotulo: 'Os livros de Roma',
        texto: 'O abade tinha trazido de Roma uma biblioteca. Com ela, Beda escreveu dezenas de obras, de gramática a hinos, e a história de como o Evangelho chegou à Inglaterra.',
      },
      {
        rotulo: 'A última frase, 735',
        texto: 'Doente, ditava a tradução do Evangelho. Faltava só uma frase, avisou o rapaz que escrevia. Beda a ditou e pediu que o virassem para o lugar onde costumava rezar.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Nos seus livros, contava os anos a partir do nascimento de Cristo. Esse jeito de marcar o tempo se espalhou pela Europa a partir dele.',
      },
    ],
    gesto: 'Termine hoje uma tarefa boa que você deixou quase pronta. No fim, agradeça a Deus com um Glória ao Pai.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'O abade Bento Biscop trouxe de Roma os livros em que ele estudou a vida toda.' },
  },
  {
    id: 'sao-gregorio-vii',
    cenas: [
      {
        rotulo: 'Antes de ser papa',
        texto: 'Chamava-se Hildebrando e, ao que parece, era de família simples. Alguns cronistas dizem que o pai era carpinteiro. Em 1073, o povo de Roma o aclamou papa.',
      },
      {
        rotulo: 'Uma carta, 1076',
        texto: 'Escreveu a um príncipe muçulmano da África que cristãos e muçulmanos devem amor uns aos outros, porque creem em um só Deus, ainda que de modo diferente.',
      },
      {
        rotulo: 'Canossa, janeiro de 1077',
        texto: 'O rei Henrique IV, que o tinha declarado deposto, foi procurá-lo para pedir perdão. Esperou três dias na neve. Gregório o absolveu.',
      },
      {
        rotulo: 'Salerno, 1085',
        texto: 'O conflito recomeçou, e ele morreu longe de Roma, no exílio. A reforma que defendeu ficou com o seu nome e marcou toda a Idade Média.',
      },
    ],
    gesto: 'Lembre-se de alguém que já pediu desculpas a você por uma briga pequena. Diga hoje a essa pessoa que está perdoada.',
    frase: { texto: 'Amei a justiça e odiei a iniquidade; por isso morro no exílio.', fonte: 'Palavras ao morrer, Salerno, 1085' },
    laco: { id: null, sentido: 'ajudou', texto: 'O povo de Roma correu para libertá-lo na noite de Natal.' },
  },
  {
    id: 'santa-maria-madalena-de-pazzi',
    cenas: [
      {
        rotulo: 'Menina em Florença',
        texto: 'Chamava-se Catarina e era de uma das famílias mais ricas da cidade. Era séria, fugia das conversas e gostava de ensinar o catecismo às crianças.',
      },
      {
        rotulo: 'Aos dezesseis anos',
        texto: 'Os pais, no começo, não queriam. Ela entrou no mosteiro carmelita de Santa Maria dos Anjos e tomou o nome de Maria Madalena.',
      },
      {
        rotulo: 'De 1585 a 1590',
        texto: 'Falava com Deus em voz alta, e as irmãs anotavam. Depois vieram os anos de escuridão e tentações, que só terminaram em Pentecostes de 1590.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Ditou cartas ao papa e a bispos, pedindo a reforma da Igreja, e ensinou as jovens que chegavam ao mosteiro. As palavras que as irmãs anotaram enchem vários volumes.',
      },
    ],
    gesto: 'Fale com Deus em voz alta hoje, com as suas palavras, mesmo que não sinta nada. Dois minutos bastam.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'As irmãs anotaram o que ela dizia a Deus. Por elas, ainda podemos ler.' },
  },
  {
    id: 'santo-agostinho-de-cantuaria',
    cenas: [
      {
        rotulo: 'Na Gália, a caminho',
        texto: 'Os monges ouviram falar daqueles povos e se assustaram. Agostinho foi a Roma pedir licença para voltar. O papa Gregório o animou, por carta, a seguir adiante.',
      },
      {
        rotulo: 'Diante do rei, 597',
        texto: 'O rei Etelberto os recebeu ao ar livre, por medo de magia. Disse que as palavras eram bonitas, mas novas para ele. Mesmo assim, deu aos monges uma casa.',
      },
      {
        rotulo: 'O conselho do papa',
        texto: 'Gregório mandou dizer que não destruíssem os templos antigos do povo. Era para transformá-los em Igrejas e aproveitar os costumes bons que havia ali.',
      },
      {
        rotulo: 'Cantuária',
        texto: 'No Natal de 597, escreveu o papa Gregório, mais de dez mil pessoas já tinham sido batizadas. Agostinho foi o primeiro arcebispo da cidade e fundou ali um mosteiro.',
      },
    ],
    gesto: 'Escreva a alguém que está pensando em desistir de uma coisa boa. Uma linha basta: "Continue, estou com você."',
    frase: null,
    laco: { id: 'sao-gregorio-magno', sentido: 'ajudou', texto: 'Quando quis voltar, uma carta de São Gregório Magno o animou a seguir.' },
  },
  {
    id: 'sao-paulo-vi',
    cenas: [
      {
        rotulo: 'Aos 22 anos',
        texto: 'De saúde frágil, tinha estudado em casa boa parte da juventude. Foi ordenado padre em 1920 e, mais tarde, acompanhou estudantes universitários.',
      },
      {
        rotulo: 'Milão, 1954',
        texto: 'Arcebispo da cidade, dedicou-se aos operários e às periferias. Nove anos depois foi eleito papa, no meio do Concílio Vaticano II, a grande reunião dos bispos do mundo.',
      },
      {
        rotulo: 'Terra Santa, 1964',
        texto: 'Encontrou Atenágoras, patriarca dos cristãos ortodoxos, e o abraçou. Quatro anos depois, foi o primeiro papa a visitar a América Latina.',
      },
      {
        rotulo: '1978',
        texto: 'Naquele ano, sequestraram e mataram o seu amigo Aldo Moro. Ele sofreu muito e morreu em agosto. Quarenta anos depois, foi declarado santo junto com São Óscar Romero.',
      },
    ],
    gesto: 'Converse com alguém que tem outra religião ou outro jeito de crer. Pergunte como essa pessoa reza e escute.',
    frase: { texto: 'nunca mais a guerra', fonte: 'Discurso na ONU, 1965' },
    laco: { id: 'sao-joao-xxiii', sentido: 'ajudou', texto: 'São João XXIII o fez cardeal e abriu o Concílio que ele levou até o fim.' },
  },
] satisfies readonly EncounterStory[]
