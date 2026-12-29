import type { EncounterStory } from '../types'

export default [
  {
    id: 'sao-bartolo-longo',
    cenas: [
      {
        rotulo: 'Nápoles, na faculdade',
        texto: 'Vinha de uma família católica e foi estudar Direito. Ali deixou a fé e acabou num grupo ocultista. Saiu de lá abatido, doente e atormentado.',
      },
      {
        rotulo: 'No vale de Pompeia',
        texto: 'Já de volta à fé, foi cuidar de terras numa região de camponeses pobres. Num momento de angústia, contou ter ouvido por dentro: "Se procuras a salvação, propaga o Rosário".',
      },
      {
        rotulo: 'Os filhos dos presos',
        texto: 'Muitos achavam que aqueles meninos seriam criminosos como os pais. Bártolo e a esposa abriram uma casa para eles. O primeiro rapaz acolhido tornou-se padre.',
      },
      {
        rotulo: 'Pompeia, até hoje',
        texto: 'Em volta do santuário surgiram casas, estação de trem e até um observatório do tempo. A oração que ele escreveu a Nossa Senhora do Rosário é rezada até hoje, em maio e em outubro.',
      },
    ],
    gesto: 'Reze uma dezena do terço (um Pai-Nosso e dez Ave-Marias) por alguém que se afastou de Deus. Se puder, chame uma pessoa para rezar junto.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Um professor amigo e um frade o ajudaram a voltar para a Igreja.' },
  },
  {
    id: 'sao-bruno',
    cenas: [
      {
        rotulo: 'Num pequeno jardim',
        texto: 'Bruno e dois amigos prometeram deixar tudo por Deus. Um deles viajou, a espera se alongou e o fervor esfriou. Mas ele não esqueceu: anos depois, lembrou a promessa numa carta.',
      },
      {
        rotulo: 'De Reims aos Alpes',
        texto: 'Enfrentou um arcebispo que tinha comprado o cargo e perdeu os bens. Depois, com seis companheiros, foi morar num lugar selvagem das montanhas. Cada um rezava, estudava e trabalhava na sua cela.',
      },
      {
        rotulo: 'Roma, 1090',
        texto: 'Um antigo aluno tinha virado papa e o chamou para ser conselheiro. Bruno foi, mas sofria longe da solidão. Não quis ser arcebispo e conseguiu licença para voltar ao silêncio.',
      },
      {
        rotulo: 'O que os monges contaram',
        texto: 'Bruno morreu em 1101. Os seus monges escreveram que ele juntava a força de um pai ao carinho de uma mãe. A vida de silêncio que ele começou continua até hoje.',
      },
    ],
    gesto: 'Deixe o celular em outro cômodo e fique dez minutos em silêncio. Olhe pela janela, se quiser. Se não souber o que rezar, só fique ali com Deus.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'Seis companheiros foram com ele para as montanhas.' },
  },
  {
    id: 'dionisio-e-companheiros',
    cenas: [
      {
        rotulo: 'Por volta do ano 250',
        texto: 'Sete homens foram enviados de Roma para levar o Evangelho à Gália, região da França de hoje. Dionísio foi para Lutécia, a cidade que agora se chama Paris.',
      },
      {
        rotulo: 'Dois séculos depois',
        texto: 'Santa Genoveva mandou construir uma Igreja sobre o túmulo dele. Ali foram sepultados, mais tarde, quase todos os reis da França.',
      },
      {
        rotulo: 'Nas pinturas',
        texto: 'Uma lenda medieval diz que, depois de morto, ele tomou a própria cabeça nas mãos e andou pregando. Não é história. Quer dizer que a morte não calou a sua palavra.',
      },
      {
        rotulo: 'Uma casa cheia de luz',
        texto: 'No século XII, a Igreja do túmulo ganhou grandes vitrais que a enchem de luz, sinal de Deus. É considerada um dos berços da arte gótica.',
      },
    ],
    gesto: 'Lembre-se de quem falou de Deus com você pela primeira vez e reze um Pai-Nosso por essa pessoa. Se puder, agradeça a ela hoje.',
    frase: null,
    laco: { id: 'santa-genoveva', sentido: 'ligado', texto: 'Santa Genoveva mandou construir uma Igreja sobre o túmulo dele.' },
  },
  {
    id: 'sao-joao-leonardi',
    cenas: [
      {
        rotulo: 'Lucca, ainda jovem',
        texto: 'Aprendia a preparar remédios e, ao mesmo tempo, reunia-se com um grupo de leigos, gente que não era padre nem frade, para rezar e servir os pobres.',
      },
      { rotulo: 'As aulas', texto: 'Já padre, ensinava a fé às crianças. O jeito dele encantava tanto que os adultos começaram a aparecer também.' },
      {
        rotulo: 'Longe de casa',
        texto: 'Fundou uma comunidade de padres, e a novidade irritou gente em Lucca. Por anos, não pôde voltar à cidade. Foi em Roma que ganhou grandes amigos e sonhou com missões distantes.',
      },
      {
        rotulo: 'Roma, 1609',
        texto: 'Numa epidemia, cuidou dos doentes pobres até adoecer e morrer. O sonho dele ajudou a nascer um colégio que formou missionários para o mundo todo.',
      },
    ],
    gesto: 'Agradeça hoje a alguém que cuida de doentes: na farmácia, no posto de saúde ou na sua família. À noite, reze por essa pessoa.',
    frase: {
      texto: 'Levantai um pouco mais o coração a Deus e medi com ele as coisas',
      fonte: 'Conselho aos companheiros, citado por Bento XVI em 7 de outubro de 2009',
    },
    laco: { id: 'sao-filipe-neri', sentido: 'juntos', texto: 'Longe da sua cidade, encontrou em São Filipe Néri um amigo.' },
  },
  {
    id: 'sao-john-henry-newman',
    cenas: [
      {
        rotulo: 'Aos 15 anos',
        texto: 'Viveu uma conversão interior que marcou toda a sua vida. Teve a certeza de que existiam "duas realidades luminosas": Deus e a própria alma.',
      },
      {
        rotulo: 'Oxford, 1822',
        texto: 'Tocava violino quando lhe avisaram que um colégio da universidade o tinha escolhido. Respondeu só "Muito bem". Quando o mensageiro saiu, largou o instrumento e desceu correndo.',
      },
      {
        rotulo: 'Littlemore, uma aldeia',
        texto: 'Os seus sermões atraíam multidões, mas ele se retirou para rezar e estudar. Em 9 de outubro de 1845, foi recebido na Igreja Católica pelo Beato Domingos Barberi.',
      },
      {
        rotulo: 'Birmingham, até o fim',
        texto: 'Já padre católico, cuidou de uma paróquia, confessou e escreveu livros. Num deles, contou a própria conversão. A sua festa é no dia em que entrou na Igreja Católica.',
      },
    ],
    gesto: 'Escreva num papel uma pergunta sobre a fé que você nunca fez a ninguém. Leve essa pergunta a um padre ou a um catequista.',
    frase: {
      texto: 'Conduze-me, luz bondosa, no meio das trevas que me cercam; conduze-me tu. A noite é escura e estou longe de casa; conduze-me tu.',
      fonte: 'Hino "Lead, Kindly Light", 1833, em tradução livre',
    },
    laco: { id: null, sentido: 'ajudou', texto: 'O padre Domingos Barberi, hoje beato, o recebeu na Igreja Católica.' },
  },
  {
    id: 'sao-joao-xxiii',
    cenas: [
      {
        rotulo: 'No norte da Itália',
        texto: 'Era o quarto de treze filhos de uma família de camponeses. Aos catorze anos, já escrevia um diário sobre a sua vida com Deus, publicado só depois da sua morte.',
      },
      {
        rotulo: 'Turquia e Grécia',
        texto: 'Representava o papa nesses países durante a Segunda Guerra Mundial. Ali ajudou muitos judeus a escaparem da perseguição nazista.',
      },
      {
        rotulo: 'Roma, 1958',
        texto: 'Foi eleito aos 76 anos, e muitos pensavam que estaria ali só de passagem. Menos de três meses depois, anunciou o concílio.',
      },
      {
        rotulo: 'Depois daquela noite',
        texto: 'Escreveu uma carta pela paz "a todos os homens de boa vontade" e morreu em 1963. A Igreja o festeja em 11 de outubro, o dia do discurso da Lua.',
      },
    ],
    gesto: 'Ao chegar em casa hoje, faça um carinho em alguém da família, sem precisar de motivo. Se a pessoa estiver longe, mande uma palavra boa.',
    frase: {
      texto: 'Ao voltar para casa, vocês encontrarão as crianças. Façam um carinho nelas e digam: este é o carinho do papa',
      fonte: 'Discurso da Lua, 11 de outubro de 1962, em tradução livre',
    },
    laco: { id: 'sao-paulo-vi', sentido: 'recebeu', texto: 'Fez cardeal o futuro São Paulo VI, que levou o Concílio até o fim.' },
  },
  {
    id: 'sao-carlo-acutis',
    cenas: [
      {
        rotulo: 'Diante do computador',
        texto: 'Fez o site da paróquia. Montou também uma exposição sobre milagres da Eucaristia, que depois passou por milhares de paróquias em vários continentes.',
      },
      {
        rotulo: 'Dia após dia',
        texto: 'Procurava ficar um tempo em adoração diante da hóstia consagrada, onde os católicos creem que Jesus está presente. E se confessava toda semana.',
      },
      {
        rotulo: 'Outubro de 2006',
        texto: 'No começo do mês, adoeceu de leucemia. Ofereceu o que sofria pelo papa e pela Igreja. Morreu no dia 12, aos quinze anos.',
      },
      {
        rotulo: 'Assis, hoje',
        texto: 'Está sepultado em Assis, a cidade de São Francisco, que ele amava. Foi declarado santo em 2025. Nas imagens, aparece de calça jeans e tênis.',
      },
    ],
    gesto: 'Entre hoje numa Igreja, mesmo que por três minutos. Sente-se num banco e conte a Jesus como foi o seu dia.',
    frase: { texto: 'Todos nascem originais, mas muitos morrem como fotocópias', fonte: 'Dito de São Carlo Acutis' },
    laco: { id: null, sentido: 'recebeu', texto: 'A mãe dele, pouco praticante, voltou a se aproximar da Igreja pela fé do filho.' },
  },
  {
    id: 'sao-calisto-i',
    cenas: [
      {
        rotulo: 'O banco do patrão',
        texto: 'Quase tudo da juventude dele foi escrito por um adversário, Hipólito. Segundo ele, Calisto era escravo e cuidava do banco do patrão. O negócio quebrou, ele fugiu e foi preso.',
      },
      {
        rotulo: 'Sardenha, por volta de 190',
        texto: 'O mesmo relato diz que ele foi condenado a trabalhos forçados nas minas da ilha. Saiu de lá livre, junto com outros cristãos.',
      },
      {
        rotulo: 'Via Ápia, Roma',
        texto: 'Recebeu o cuidado do primeiro cemitério que pertencia aos cristãos. O lugar é conhecido até hoje como Catacumbas de São Calisto.',
      },
      {
        rotulo: 'Dois santos',
        texto: 'Hipólito achou que ele perdoava demais e se separou dele. Segundo a tradição, um dia fez as pazes com a Igreja. Hoje os dois são venerados como santos.',
      },
    ],
    gesto: 'Procure um padre e pergunte o horário das confissões. Se faz muito tempo que você não vai, comece dizendo só isso.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Quando voltou das minas, o papa Zeferino confiou nele e lhe deu um trabalho.' },
  },
  {
    id: 'santa-margarida-maria-alacoque',
    cenas: [
      {
        rotulo: 'Quando era criança',
        texto: 'O pai morreu cedo. Uma doença deixou a menina cerca de quatro anos presa à cama. Ela prometeu a Nossa Senhora que seria freira e contou que ficou curada.',
      },
      {
        rotulo: 'Quase ninguém acreditou',
        texto: 'As superioras e os teólogos desconfiaram das visões. Muitas irmãs não a compreendiam. Ela contou que Jesus prometeu lhe enviar o seu "fiel servo e perfeito amigo".',
      },
      {
        rotulo: '1675',
        texto: 'Chegou um padre jesuíta, São Cláudio de La Colombière. Ele a escutou em confissão e acreditou nela. Naquele ano, ela contou ter ouvido de Jesus: "Eis o Coração que tanto amou os homens".',
      },
      {
        rotulo: 'A festa',
        texto: 'Aos poucos, as irmãs acolheram o que ela contava. Em 1686, celebraram no mosteiro a primeira festa do Sagrado Coração. Em 1856, a festa foi estendida a toda a Igreja.',
      },
    ],
    gesto: 'Entre numa Igreja e procure o sacrário, onde fica guardada a Eucaristia. Faça companhia a Jesus por cinco minutos.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Um padre, São Cláudio de La Colombière, a escutou e acreditou nela.' },
  },
  {
    id: 'santo-inacio-de-antioquia',
    cenas: [
      {
        rotulo: 'Antioquia',
        texto: 'Pouco se sabe da vida dele antes da prisão. Durante muitos anos, cuidou dos cristãos da cidade onde os discípulos receberam esse nome pela primeira vez.',
      },
      {
        rotulo: 'Na estrada',
        texto: 'Foi preso no tempo do imperador Trajano e levado por terra. Nas cidades por onde a escolta passava, as comunidades cristãs o recebiam.',
      },
      {
        rotulo: 'Sete cartas',
        texto: 'De Esmirna escreveu quatro cartas. De Trôade, mais três. Chamou a Eucaristia de "remédio de imortalidade". Numa delas aparece, pela primeira vez, a expressão "Igreja católica".',
      },
      {
        rotulo: 'Roma, por volta de 107',
        texto: 'Inácio morreu no anfiteatro. Os cristãos de Antioquia levaram os seus restos mortais de volta para casa. As cartas ficaram, e a Igreja ainda as lê na sua oração.',
      },
    ],
    gesto: 'Escreva à mão três linhas para alguém que anda desanimado. Entregue hoje, mesmo que o seu dia também esteja difícil.',
    frase: { texto: 'Sou trigo de Deus', fonte: 'Carta aos cristãos de Roma, a caminho do martírio' },
    laco: { id: 'sao-policarpo', sentido: 'juntos', texto: 'Em Esmirna, encontrou o bispo São Policarpo. Depois, lhe escreveu uma carta.' },
  },
  {
    id: 'brebeuf-jogues-e-companheiros',
    cenas: [
      {
        rotulo: 'Conselhos de canoa',
        texto: 'Brébeuf escreveu aos novos missionários: não façam ninguém esperar no embarque, não levem areia para dentro da canoa, carreguem alguma coisa e mostrem sempre um rosto alegre.',
      },
      {
        rotulo: 'No meio de uma guerra',
        texto: 'Dois povos estavam em guerra, e os missionários ficaram no meio. Isaac Jogues foi capturado em 1642. Viveu mais de um ano como escravo, até fugir com a ajuda de holandeses.',
      },
      {
        rotulo: 'Natal de 1643',
        texto: 'Jogues desembarcou na França a tempo de ir à Missa. Tinha as mãos feridas. Um jesuíta escreveu que estava alegre como se nada tivesse sofrido. Já queria voltar, e voltou.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Um dos oito, Natal Chabanel, não gostava daquela vida, mas prometeu nunca abandoná-la, e cumpriu. Anos depois, na aldeia onde Jogues morreu, nasceu Kateri, a primeira santa indígena da América do Norte.',
      },
    ],
    gesto: 'Carregue hoje alguma coisa para alguém, sem que peçam: as compras, a mochila, a louça. Faça isso de bom humor.',
    frase: null,
    laco: { id: 'santa-kateri-tekakwitha', sentido: 'ligado', texto: 'Santa Kateri nasceu na aldeia onde Jogues tinha morrido dez anos antes.' },
  },
  {
    id: 'sao-paulo-da-cruz',
    cenas: [
      {
        rotulo: 'Perto dos 19 anos',
        texto: 'Vinha de uma família de comerciantes de poucos recursos. Passou por uma conversão profunda e chegou a se alistar numa guerra. Logo entendeu que aquele não era o seu caminho.',
      },
      {
        rotulo: 'Dois irmãos, 1727',
        texto: 'João Batista, o irmão mais novo, foi rezar e pregar com ele. Os dois foram ordenados padres no mesmo dia, pelo papa Bento XIII, na mesma Roma que não tinha recebido Paulo.',
      },
      {
        rotulo: 'Na estrada e nas cartas',
        texto: 'Pregou por toda a Itália central, muitas vezes com uma cruz nas mãos, e guiou muita gente por cartas. Por dentro, não sentia consolo na oração. Mesmo assim, continuou rezando.',
      },
      {
        rotulo: 'De volta a Roma, 1773',
        texto: 'O papa Clemente XIV deu aos passionistas uma casa em Roma. Ali Paulo morreu, dois anos depois. A família que ele fundou ainda prega e cuida de paróquias, também no Brasil.',
      },
    ],
    gesto: 'Fique três minutos em silêncio diante de uma cruz, em casa ou numa Igreja. Se não sentir nada, fique mesmo assim.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'O irmão mais novo, João Batista, foi companheiro dele em todos os trabalhos.' },
  },
  {
    id: 'sao-pedro-de-alcantara',
    cenas: [
      {
        rotulo: 'Aos 16 anos',
        texto: 'Tinha estudado em Salamanca quando entrou nos franciscanos. Foi ordenado padre, pregou com muito fruto e, ainda jovem, já era superior de outros frades.',
      },
      {
        rotulo: 'El Palancar, 1557',
        texto: 'Queria uma vida mais pobre e mais retirada. Com licença do papa, fundou um convento minúsculo. Dali saiu a reforma dos franciscanos descalços.',
      },
      {
        rotulo: 'Com Teresa, em Ávila',
        texto: 'Os dois combinaram que ela lhe escreveria e que rezariam um pelo outro. Em 1562, ele apoiou a fundação do primeiro mosteiro da reforma dela. Morreu em outubro daquele ano.',
      },
      {
        rotulo: 'No Brasil',
        texto: 'Os dois imperadores receberam o nome dele. Em 1826, a pedido de Dom Pedro I, o papa o declarou padroeiro do Império. O calendário daqui ainda guarda o seu dia, 19 de outubro.',
      },
    ],
    gesto: 'Escute hoje alguém que anda confuso, sem interromper. No fim, combinem de rezar um pelo outro.',
    frase: null,
    laco: { id: 'santa-teresa-de-jesus', sentido: 'recebeu', texto: 'Quando muitos duvidavam de Santa Teresa, ele a escutou e acreditou nela.' },
  },
  {
    id: 'sao-joao-de-capistrano',
    cenas: [
      {
        rotulo: 'Perúgia, 1416',
        texto: 'Tinha perdido o pai ainda menino. Estudou direito e foi juiz. Numa guerra entre cidades, acabou preso. Na prisão repensou a vida e, libertado, entrou nos franciscanos.',
      },
      {
        rotulo: 'Da Itália à Polônia',
        texto: 'Falou do nome de Jesus para multidões, em muitos países. Onde não conhecia a língua, intérpretes resumiam ao povo o que ele dizia.',
      },
      {
        rotulo: 'Breslávia, 1453',
        texto: 'Também errou, e gravemente. Num processo contra os judeus da cidade, com acusações falsas, mandou usar a tortura. Dezessete foram condenados à morte, e os outros, expulsos. A Igreja hoje rejeita isso.',
      },
      {
        rotulo: 'Belgrado, 1456',
        texto: 'Com setenta anos, reuniu voluntários, e a cidade resistiu ao cerco. Uma epidemia atingiu o acampamento, e João morreu em outubro. Nas pinturas, ele ainda ergue o nome de Jesus.',
      },
    ],
    gesto: 'Quando falarem mal de alguém que não está por perto, diga uma coisa boa e verdadeira sobre essa pessoa.',
    frase: null,
    laco: { id: 'sao-bernardino-de-sena', sentido: 'juntos', texto: 'São Bernardino foi seu mestre e amigo. João passava para o latim os sermões dele.' },
  },
  {
    id: 'santo-antonio-maria-claret',
    cenas: [
      {
        rotulo: 'Duas tentativas',
        texto: 'Partiu para ser monge, e uma tempestade no caminho o fez voltar. Já padre, entrou para os jesuítas, e uma dor na perna o obrigou a sair. Foi pregar a pé, de aldeia em aldeia.',
      },
      {
        rotulo: 'Ilhas Canárias',
        texto: 'Um dia, aceitou subir num camelo. Um companheiro não aguentaria a caminhada e disse que só montaria se ele montasse também.',
      },
      {
        rotulo: 'Vic, 1849, e Cuba, 1851',
        texto: 'Com cinco companheiros, fundou os claretianos, que hoje trabalham também no Brasil. Enviado a Cuba como arcebispo, enfrentou a escravidão, abriu escolas e uma caixa de poupança para os pobres.',
      },
      {
        rotulo: 'Holguín, Cuba, 1856',
        texto: 'Um homem o feriu no rosto. Um ano antes, Claret o tinha ajudado a sair da prisão, a pedido dos pais. Perdoou, pediu que não o condenassem à morte e quis pagar a sua viagem para casa.',
      },
    ],
    gesto: 'Vá à Missa no domingo e guarde uma frase do Evangelho. Se a cabeça fugir, volte a essa frase, sem se irritar.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Um religioso simples não quis aconselhá-lo sozinho e o levou a um padre que o ouviu.' },
  },
  {
    id: 'sao-jose-gregorio-hernandez',
    cenas: [
      {
        rotulo: 'Caracas e Paris',
        texto: 'Nascido nos Andes venezuelanos, formou-se em medicina e foi a Paris estudar bactérias. Voltou com instrumentos de laboratório e ajudou a modernizar o ensino no seu país.',
      },
      {
        rotulo: 'Itália, duas vezes',
        texto: 'Entrou num mosteiro de monges silenciosos e recebeu o nome de Frei Marcelo. Adoeceu e voltou. Em 1913, foi estudar para ser padre. A doença o fez voltar de novo.',
      },
      {
        rotulo: '29 de junho de 1919',
        texto: 'Saiu para levar remédio a uma paciente pobre e foi atropelado por um automóvel, em Caracas. O povo logo o considerou santo.',
      },
      {
        rotulo: 'Outubro de 2025',
        texto: 'O papa Leão XIV o canonizou junto com Madre Carmen Rendiles. O médico e a freira são os dois primeiros santos da Venezuela.',
      },
    ],
    gesto: 'Ligue para uma pessoa doente que você conhece. Pergunte como foi o dia dela e escute sem pressa.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'A mãe, escreveu ele, lhe ensinou a virtude desde o berço.' },
  },
] satisfies readonly EncounterStory[]
