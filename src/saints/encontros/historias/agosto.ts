import type { EncounterStory } from '../types'

export default [
  {
    id: 'cura-d-ars',
    cenas: [
      {
        rotulo: 'Com quase vinte anos',
        texto: 'Pastoreava o gado e queria ser padre, mas só então começou a estudar. O latim lhe era muito difícil, e ele foi reprovado. O padre Balley acreditou nele e o preparou.',
      },
      {
        rotulo: 'Ars, 1818',
        texto: 'Quem o mandou para lá teria avisado: "Não há muito amor de Deus nessa paróquia; o senhor o porá lá". Ele rezava longas horas, visitava as famílias e fundou uma casa para meninas órfãs.',
      },
      {
        rotulo: 'Uma noite de 1853',
        texto: 'Achava-se indigno do cargo e, pela terceira vez, tentou ir embora. O povo tocou o sino no meio da noite e foi buscá-lo. Ele voltou e entrou no confessionário.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'No dia seguinte, disse que tinha agido como criança. Ficou em Ars até morrer, aos 73 anos. No Brasil, o dia dele, 4 de agosto, é o Dia do Padre.',
      },
    ],
    gesto: 'Procure um padre depois da Missa e agradeça por ele estar ali. Se algo pesa em você, pergunte a que horas ele atende confissões.',
    frase: { texto: 'Eu vos amo, ó meu Deus, e o meu único desejo é amar-vos até o último suspiro da minha vida.', fonte: 'Ato de amor' },
    laco: { id: null, sentido: 'ajudou', texto: 'O padre Balley acreditou nele quando o seminário o reprovou.' },
  },
  {
    id: 'sao-domingos',
    cenas: [
      {
        rotulo: 'Palência, tempo de fome',
        texto: 'Estudante, tinha livros preciosos, com anotações dele mesmo. Veio a fome, e ele vendeu os livros para dar de comer aos pobres.',
      },
      {
        rotulo: 'A pé, sem pompa',
        texto: 'Os enviados da Igreja viajavam com pompa e não convenciam ninguém. Domingos e o bispo Diogo foram de outro jeito: a pé, pobres, debatendo com paciência.',
      },
      {
        rotulo: 'Numa viagem a Roma',
        texto: 'Choveu tanto que os rios encheram. Domingos cantou em voz alta um hino a Nossa Senhora e, quando acabou, cantou outro ao Espírito Santo.',
      },
      {
        rotulo: 'Bolonha, 1221',
        texto: 'Já tinha fundado os dominicanos e mandado os frades para as cidades universitárias. Ao morrer, pediu a eles que tivessem caridade, guardassem a humildade e vivessem pobres.',
      },
    ],
    gesto: 'Pergunte a um amigo o que ele pensa de Deus e escute até o fim, sem querer ganhar a discussão.',
    frase: {
      texto: 'Não quero estudar em peles mortas quando há homens morrendo de fome',
      fonte: 'Ao vender os livros, segundo frei Estêvão, no processo de 1233',
    },
    laco: { id: null, sentido: 'juntos', texto: 'O bispo Diogo viajou com ele e começou a pregar do mesmo jeito: a pé e pobre.' },
  },
  {
    id: 'sao-lourenco',
    cenas: [
      {
        rotulo: 'O primeiro dos sete',
        texto: 'Roma tinha sete diáconos, homens ordenados para servir. Lourenço era o primeiro: cuidava dos bens da comunidade e da ajuda aos pobres.',
      },
      {
        rotulo: '6 de agosto de 258',
        texto: 'Segundo a tradição, o papa Sisto II foi preso enquanto celebrava. Santo Ambrósio conta que Lourenço chorou por ter de ficar, e que Sisto lhe disse que em três dias ele o seguiria.',
      },
      {
        rotulo: '10 de agosto',
        texto: 'Lourenço foi morto pela fé. A tradição fala de uma grelha, de uma brincadeira com o juiz e de uma oração por Roma. A grelha, para muitos historiadores, entrou depois na história.',
      },
      {
        rotulo: 'As estrelas de agosto',
        texto: 'Em meados de agosto, quem olha para o céu vê estrelas cadentes. Na Europa, o povo as chama de lágrimas de São Lourenço. O nome dele está numa das orações da Missa.',
      },
    ],
    gesto: 'Descubra o nome de alguém que quase ninguém cumprimenta na sua escola ou na sua rua. Amanhã, dê bom dia usando esse nome.',
    frase: { texto: 'Aonde vais, pai, sem o teu filho?', fonte: 'Ao papa Sisto II, que ia preso, segundo Santo Ambrósio' },
    laco: { id: 'sisto-ii-e-companheiros', sentido: 'juntos', texto: 'Era diácono do papa São Sisto II e o chamou de pai, segundo Santo Ambrósio.' },
  },
  {
    id: 'santa-clara',
    cenas: [
      {
        rotulo: 'Domingo de Ramos, à noite',
        texto: 'Para não ser impedida de sair, Clara foi a uma porta trancada com troncos e uma coluna de pedra. Quem morava na casa contou que, com o auxílio de Cristo, ela abriu o caminho sozinha.',
      },
      {
        rotulo: 'A gata do convento',
        texto: 'De cama, Clara precisava de um pano, e não havia ninguém perto. A gata começou a puxá-lo pelo chão até ela. Clara ralhou, e a gata, como se entendesse, enrolou o pano.',
      },
      {
        rotulo: 'São Damião, 1240',
        texto: 'Soldados escalaram os muros do convento. Clara, doente, mandou que a levassem até a porta com a Eucaristia e rezou. Testemunhas contaram que os soldados fugiram.',
      },
      {
        rotulo: 'Agosto de 1253',
        texto: 'Dois dias antes de morrer, recebeu do papa a aprovação da regra de vida que escreveu para as irmãs. Foi a primeira mulher a conseguir isso.',
      },
    ],
    gesto: 'Entre numa Igreja aberta e fique cinco minutos perto do sacrário, onde se guarda a Eucaristia. Não precisa dizer nada.',
    frase: { texto: 'Vai em paz, minha alma, porque tens boa escolta. Quem te criou te santificou', fonte: 'Ao morrer, em 11 de agosto de 1253' },
    laco: { id: 'sao-francisco-de-assis', sentido: 'ajudou', texto: 'São Francisco a acolheu e lhe deu o convento que ele mesmo tinha restaurado.' },
  },
  {
    id: 'nossa-senhora-rainha',
    cenas: [
      {
        rotulo: 'A mãe do rei',
        texto: 'No antigo Israel, a mãe do rei tinha um lugar de honra junto ao trono. Por isso os cristãos viram em Maria a rainha-mãe do reino de Cristo.',
      },
      {
        rotulo: 'A Salve Rainha',
        texto: 'Quem reza esta oração se diz "gemendo e chorando neste vale de lágrimas" e pede que ela volte os olhos para nós. A Igreja canta esse título há quase mil anos.',
      },
      {
        rotulo: 'Aparecida, 1904',
        texto: 'A imagem de Nossa Senhora Aparecida recebeu uma coroa que, diz a tradição, foi presente da princesa Isabel. Em 1930, o papa Pio XI a declarou padroeira do Brasil.',
      },
      {
        rotulo: 'Em maio, na paróquia',
        texto: 'Crianças vestidas de anjo coroam a imagem de Maria. É a cena que se contempla no terço: a Mãe coroada no céu, junto do Filho.',
      },
    ],
    gesto: 'Faça hoje um trabalho da casa que costuma ser de outra pessoa, sem avisar. Depois, reze uma Salve Rainha.',
    frase: null,
    laco: { id: 'arcanjos', sentido: 'ligado', texto: 'Quem lhe falou do reino sem fim foi São Gabriel, o anjo enviado a Nazaré.' },
  },
  {
    id: 'sao-bartolomeu',
    cenas: [
      {
        rotulo: 'Um amigo chama',
        texto: 'Filipe contou que tinham encontrado o Messias, Jesus de Nazaré. Natanael duvidou que de lá saísse algo de bom. Filipe não discutiu: "Vem e vê".',
      },
      {
        rotulo: 'Cara a cara',
        texto: 'Jesus o viu chegar e disse: "Eis um verdadeiro israelita, em quem não há falsidade". Foi a primeira coisa que Natanael ouviu dele.',
      },
      {
        rotulo: 'Na praia, de manhã',
        texto: 'Depois da ressurreição, Natanael e outros discípulos pescaram a noite toda e não pegaram nada. De manhã, Jesus os esperava na praia com pão e peixe na brasa.',
      },
      {
        rotulo: 'Índia, por volta de 180',
        texto: 'Um relato antigo diz que um mestre chamado Panteno chegou à Índia e já encontrou cristãos. Tinham um Evangelho de Mateus, deixado lá por Bartolomeu.',
      },
    ],
    gesto: 'Chame um amigo para ir à Missa com você no domingo. Se ele disser não, tudo bem: continue amigo.',
    frase: { texto: 'De Nazaré pode sair algo de bom?', fonte: 'Natanael a Filipe, antes de conhecer Jesus' },
    laco: { id: 'filipe-e-tiago', sentido: 'ajudou', texto: 'O amigo que lhe disse "Vem e vê" é São Filipe.' },
  },
  {
    id: 'santa-monica',
    cenas: [
      {
        rotulo: 'No meio das brigas',
        texto: 'Quando duas pessoas brigavam, Mônica ouvia as queixas dos dois lados. Depois, só passava adiante o que ajudava a fazer as pazes.',
      },
      {
        rotulo: 'O sonho da régua',
        texto: 'Sonhou que estava de pé sobre uma régua de madeira, e um jovem lhe dizia que o filho estaria onde ela estava. Agostinho quis entender ao contrário. Ela respondeu na hora que não.',
      },
      {
        rotulo: 'No mar',
        texto: 'O filho fugiu para a Itália, e ela foi atrás. No perigo do mar, era ela quem animava os marinheiros. Em Milão, conheceu o bispo Ambrósio, que a admirava.',
      },
      {
        rotulo: 'Óstia, 387',
        texto: 'Perto da viagem de volta, mãe e filho conversaram sobre a vida eterna, junto a uma janela que dava para um jardim. Dias depois, ela adoeceu. Morreu tendo visto o que tinha pedido.',
      },
    ],
    gesto: 'Quando uma fofoca chegar até você hoje, não passe adiante. Se der, conte à pessoa algo de bom que falaram dela.',
    frase: {
      texto: 'Enterrai este corpo em qualquer lugar; só vos peço que vos lembreis de mim no altar do Senhor, onde quer que estejais',
      fonte: 'Nos últimos dias, contado por Agostinho nas Confissões',
    },
    laco: { id: 'santo-agostinho', sentido: 'recebeu', texto: 'O filho por quem ela rezou tanto é Santo Agostinho.' },
  },
  {
    id: 'santo-agostinho',
    cenas: [
      {
        rotulo: 'Por volta dos 16 anos',
        texto: 'De noite, com amigos, roubou as peras de uma árvore vizinha. Não estava com fome, e quase tudo foi para os porcos. Escreveu depois que, sozinho, não teria feito aquilo.',
      },
      {
        rotulo: 'Aos 19 anos',
        texto: 'Um livro de Cícero lhe acendeu o amor à sabedoria. A Bíblia, ele desprezou: achou simples demais. Passou nove anos numa seita.',
      },
      {
        rotulo: 'No jardim, com Alípio',
        texto: 'O amigo Alípio estava com ele. Leu a frase seguinte da carta, aplicou-a a si mesmo e quis acompanhá-lo. Os dois foram contar a Mônica, a mãe, que saltou de alegria.',
      },
      {
        rotulo: 'Hipona, 391',
        texto: 'De volta à África, vivia com os amigos quando o povo de Hipona o aclamou, e ele foi ordenado padre quase à força. A regra de vida que deixou inspira até hoje muitas famílias de frades e freiras.',
      },
    ],
    gesto: 'Escolha uma coisa que você sempre deixa para depois e dê hoje o primeiro passo, por menor que seja.',
    frase: { texto: 'Fizestes-nos para vós, e o nosso coração anda inquieto enquanto não descansar em vós', fonte: 'Confissões, I,1' },
    laco: { id: 'santa-monica', sentido: 'ajudou', texto: 'A mãe, Santa Mônica, rezou por ele mais de quinze anos.' },
  },
  {
    id: 'assuncao',
    cenas: [
      {
        rotulo: 'Uma lenda antiga',
        texto: 'Conta-se que os apóstolos se reuniram em torno dela e a sepultaram. Tomé, diz a lenda, chegou atrasado, pediu para ver o corpo e encontrou o túmulo cheio de flores.',
      },
      {
        rotulo: 'Oriente, século VI',
        texto: 'Já se celebrava em 15 de agosto a Dormição, o adormecer de Maria. Nas imagens, ela está deitada no leito, e Cristo segura a alma dela como uma criança.',
      },
      {
        rotulo: 'Cachoeira, Bahia',
        texto: 'Nesta cidade, em agosto, a Irmandade da Boa Morte faz a sua festa. Foi criada por mulheres negras no tempo da escravidão. Elas juntavam dinheiro para comprar a liberdade de pessoas escravizadas.',
      },
      {
        rotulo: '1º de novembro de 1950',
        texto: 'O papa Pio XII consultou os bispos do mundo inteiro e declarou essa fé um dogma, isto é, uma verdade que toda a Igreja crê. Maria é sinal de esperança para quem ainda está a caminho.',
      },
    ],
    gesto: 'Reze hoje por alguém que já morreu e de quem você sente falta. Comece dizendo o nome dessa pessoa em voz alta.',
    frase: null,
    laco: { id: 'sao-joao-damasceno', sentido: 'ligado', texto: 'O monge que fez o túmulo falar é São João Damasceno.' },
  },
  {
    id: 'santa-teresa-benedita-da-cruz',
    cenas: [
      {
        rotulo: 'Enfermeira na guerra',
        texto: 'Na Primeira Guerra, serviu como enfermeira voluntária. Um colega dela morreu, e a fé da viúva a marcou mais do que a de qualquer outro amigo.',
      },
      {
        rotulo: 'Janeiro de 1922',
        texto: 'Recém-batizada, foi contar à mãe, judia de fé firme, que agora era católica. As duas choraram. Só onze anos depois entrou para um mosteiro.',
      },
      {
        rotulo: 'Münster, 1933',
        texto: 'Com os nazistas no poder, perdeu o cargo de professora por ser judia. Escreveu ao papa Pio XI pedindo que a Igreja falasse contra a perseguição.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Em 1942, foi presa com a irmã Rosa e, segundo testemunhas, lhe disse: "Vem, vamos pelo nosso povo". Morreu em Auschwitz. Hoje é uma das padroeiras da Europa e ponte entre judeus e cristãos.',
      },
    ],
    gesto: 'Entre numa Igreja aberta, mesmo de mochila e com pressa. Sente-se e converse cinco minutos com Deus, do seu jeito.',
    frase: { texto: 'A minha sede de verdade era uma única oração', fonte: 'Edith Stein, lembrando os anos antes do Batismo' },
    laco: { id: 'santa-teresa-de-jesus', sentido: 'ajudou', texto: 'O livro que a levou ao Batismo foi escrito por Santa Teresa de Ávila.' },
  },
  {
    id: 'santa-dulce-dos-pobres',
    cenas: [
      {
        rotulo: 'Aos treze anos',
        texto: 'Maria Rita tinha perdido a mãe aos sete. Aos treze, acolhia mendigos e doentes na porta de casa, e a família deu um nome àquela porta: "portaria de São Francisco".',
      },
      {
        rotulo: 'No presídio, 1939',
        texto: 'Já freira, foi conhecer Volta Seca, rapaz do bando de Lampião, preso desde os 15 anos. Levou uma sanfona. A música aproximou os dois, e ela passou a pedir por ele às autoridades.',
      },
      {
        rotulo: 'Com os pulmões doentes',
        texto: 'Era pequena e frágil, com a saúde muito comprometida. Mesmo assim, procurava ricos e poderosos para pedir ajuda, e dizia que tudo era para os pobres.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Morreu em 1992. Em 2014, um maestro de Salvador, cego havia cerca de catorze anos, rezou pedindo a ajuda dela e voltou a enxergar. Em 2019, foi declarada a primeira santa nascida no Brasil.',
      },
    ],
    gesto: 'Ligue para alguém que está doente ou sozinho. Pergunte como foi o dia, escute com calma e, no fim, mande uma música.',
    frase: {
      texto: 'Aquele que bate à nossa porta, em busca de conforto para a sua dor, para o seu sofrimento, é um outro Cristo que nos procura',
      fonte: 'Santa Dulce, em frase guardada pelas Obras Sociais Irmã Dulce',
    },
    laco: { id: 'sao-joao-paulo-ii', sentido: 'ajudou', texto: 'São João Paulo II a encontrou em 1980 e a incentivou a continuar.' },
  },
  {
    id: 'sao-maximiliano-kolbe',
    cenas: [
      {
        rotulo: 'Ainda menino',
        texto: 'Segundo a mãe, depois de uma travessura ele perguntou a Nossa Senhora o que seria dele. Ela lhe ofereceu duas coroas: a branca, da pureza, e a vermelha, do martírio. Ele escolheu as duas.',
      },
      {
        rotulo: 'Estudante em Roma',
        texto: 'Numa aula de física, e olhando fogos de artifício, imaginou um aparelho que chegasse à Lua com explosões em sequência. Fez o projeto e tentou publicá-lo numa revista de ciência.',
      },
      {
        rotulo: 'De volta à Polônia',
        texto: 'Doente de tuberculose, criou uma revista. Depois fundou um convento com gráfica, rádio e jornais. Quando a guerra chegou, aquela casa acolheu milhares de refugiados, entre eles muitos judeus.',
      },
      {
        rotulo: 'Agosto de 1941',
        texto: 'Preso com os outros nove, conduziu os companheiros em orações e cantos. Morreu no dia 14, véspera da Assunção, a festa de Nossa Senhora elevada ao Céu.',
      },
    ],
    gesto: 'Assuma hoje, no lugar de alguém da sua casa, a tarefa que ninguém quer. Faça sem avisar.',
    frase: null,
    laco: { id: 'imaculada-conceicao', sentido: 'ligado', texto: 'Deu o nome da Imaculada à revista e à cidade de frades que fundou.' },
  },
  {
    id: 'sao-roque',
    cenas: [
      {
        rotulo: 'Nas cidades da peste',
        texto: 'As biografias antigas dizem que nasceu rico, ficou órfão jovem, deu os bens aos pobres e partiu para Roma. No caminho, parou para cuidar dos doentes e fazia sobre eles o sinal da cruz.',
      },
      {
        rotulo: 'O dono do cachorro',
        texto: 'O pão, diz a tradição, saía da mesa de um homem chamado Gotardo. Ele seguiu o animal até o bosque, encontrou Roque, cuidou dele e se tornou seu discípulo.',
      },
      {
        rotulo: 'Na prisão',
        texto: 'Curado, foi preso na volta como espião e não disse quem era. Algumas vidas antigas contam que o governante era seu tio, e que só o reconheceram depois da morte, por uma marca em forma de cruz.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Pouco se sabe dele com certeza. Mas cidades inteiras se confiaram a ele nas epidemias. No Brasil, muitas paróquias o celebram em agosto, algumas com bênção de animais.',
      },
    ],
    gesto: 'Procure alguém que esteja cuidando de um doente e pergunte: e você, como está?',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Gotardo, o dono do cão, cuidou dele no bosque, conta a tradição.' },
  },
  {
    id: 'santa-rosa-de-lima',
    cenas: [
      {
        rotulo: 'Uma menina de Lima',
        texto: 'Recebeu o nome de Isabel. Segundo a tradição, uma empregada viu o rosto da menina transformado numa rosa, e a casa passou a chamá-la de Rosa. Na crisma, ela tomou esse nome como seu.',
      },
      {
        rotulo: 'No jardim dos pais',
        texto: 'Entrou na família dos dominicanos sem sair de casa e, com o irmão, ergueu no jardim um quartinho para rezar. Contam que ali não incomodava os mosquitos, e eles não a picavam.',
      },
      {
        rotulo: 'Tempos de secura',
        texto: 'Houve longos períodos em que a oração lhe parecia seca, sem consolo. Houve também grandes graças, que teólogos e médicos do seu tempo examinaram.',
      },
      {
        rotulo: 'Aos 31 anos',
        texto: 'Morreu em agosto de 1617, e o povo inteiro da cidade acompanhou o enterro. Foi a primeira pessoa nascida nas Américas a ser declarada santa.',
      },
    ],
    gesto: 'Cante para Deus uma música que você sabe de cor. Vale baixinho, no quarto, mesmo sem sentir nada.',
    frase: {
      texto: 'Passarinho rouxinol, louvemos ao Senhor; tu louvas o teu Criador, eu louvarei o meu Senhor',
      fonte: 'Versos que, contam, ela cantava no jardim',
    },
    laco: { id: 'santa-catarina-de-sena', sentido: 'ligado', texto: 'Tinha como modelo Santa Catarina de Sena e, como ela, vivia em casa.' },
  },
] satisfies readonly EncounterStory[]
