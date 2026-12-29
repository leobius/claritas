import type { EncounterStory } from '../types'

export default [
  {
    id: 'todos-os-santos',
    cenas: [
      {
        rotulo: 'Primeiros séculos',
        texto: 'Os cristãos lembravam cada mártir, morto por causa da fé, no aniversário da sua morte. Chamavam essa data de dia do nascimento para o céu.',
      },
      {
        rotulo: 'Roma, por volta de 609',
        texto: 'Os mártires já eram tantos que faltavam dias para lembrar um por um. O papa Bonifácio IV dedicou a Santa Maria e a todos eles o Panteão, antigo templo dos deuses pagãos.',
      },
      {
        rotulo: 'Na Missa da festa',
        texto: 'Lê-se uma visão do Apocalipse, o último livro da Bíblia: gente de todas as nações e línguas, uma multidão imensa, vestida de branco diante do Cordeiro, que é Cristo.',
      },
      {
        rotulo: 'O convite continua',
        texto: 'O Concílio Vaticano II, uma grande reunião de bispos, lembrou que o chamado é para todos os fiéis, em qualquer condição de vida: todos podem ser santos.',
      },
    ],
    gesto: 'Entre numa Igreja e diga a Deus, em voz baixa, o nome de alguém bom da sua família que já morreu.',
    frase: null,
    laco: null,
  },
  {
    id: 'sao-carlos-borromeu',
    cenas: [
      {
        rotulo: 'Estudante em Pavia',
        texto: 'Nasceu nobre, mas estudou direito com pouco dinheiro. Faltava roupa boa até para quem o servia. Carlos sentia essa humilhação e não se queixava.',
      },
      {
        rotulo: 'Milão, 1566',
        texto: 'Muitos bispos viviam longe do seu povo. Carlos foi morar junto do dele, criou escolas de catecismo para as crianças e visitou até os vales mais pobres dos Alpes.',
      },
      {
        rotulo: 'Na capela, 1569',
        texto: 'Um frade de uma ordem que ele tentava reformar atirou nele enquanto rezava. Ferido de leve, Carlos continuou a oração. Quis perdoar os culpados, mas quatro foram executados.',
      },
      {
        rotulo: 'A peste, 1576',
        texto: 'Organizou o socorro aos doentes e vendeu móveis e tapeçarias para alimentar os pobres. Morreu em 1584, aos 46 anos. Os catequistas têm nele o seu padroeiro.',
      },
    ],
    gesto: 'Fique mais um pouco quando todos saírem da mesa e ajude quem sempre arruma tudo sozinho.',
    frase: null,
    laco: { id: 'sao-luis-gonzaga', sentido: 'recebeu', texto: 'São Luís Gonzaga recebeu a primeira comunhão das mãos dele.' },
  },
  {
    id: 'sao-leao-magno',
    cenas: [
      {
        rotulo: 'Longe de Roma, 440',
        texto: 'Era diácono e estava em missão na Gália, região da França de hoje, quando foi eleito papa. Governou por 21 anos, enquanto o Império do Ocidente se desfazia.',
      },
      {
        rotulo: 'Uma carta, 449',
        texto: 'Escreveu para explicar quem é Jesus: uma só pessoa, verdadeiro Deus e verdadeiro homem. Dois anos depois, os bispos reunidos em concílio ouviram a carta e a aclamaram.',
      },
      {
        rotulo: 'Átila, 452',
        texto: 'Foi ao encontro do rei dos hunos com dois enviados do imperador, e Átila se retirou. O motivo ainda se discute: a fome, a peste entre os soldados, as tropas do império.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Quando os vândalos entraram em Roma, conseguiu que não a incendiassem. Morreu em 461. No Natal, a Igreja ainda lê a sua frase sobre a dignidade de cada cristão.',
      },
    ],
    gesto: 'Diga a alguém que anda se sentindo pequeno uma coisa boa que você vê nele. De preferência, olhando nos olhos.',
    frase: { texto: 'Reconhece, ó cristão, a tua dignidade', fonte: 'São Leão Magno, sermão de Natal' },
    laco: { id: null, sentido: 'recebeu', texto: 'Flaviano, patriarca de Constantinopla, recebeu dele uma carta sobre quem é Jesus.' },
  },
  {
    id: 'sao-martinho',
    cenas: [
      {
        rotulo: 'Aos 15 anos',
        texto: 'Ainda menino, tinha pedido para se preparar para o batismo. Aos quinze anos, foi alistado no exército por lei e contra a vontade. À mesa, ele é que servia o criado.',
      },
      {
        rotulo: 'Na porta de Amiens',
        texto: 'Com meia capa, ficou com a roupa esquisita, e alguns riram. Outros lamentaram não ter feito nada, tendo mais do que ele. Pouco depois, Martinho foi batizado.',
      },
      {
        rotulo: 'Diante do imperador',
        texto: 'Disse que era soldado de Cristo e que deixava o exército. Chamado de covarde, ofereceu-se para ficar desarmado diante do inimigo. Quem conta é seu discípulo Sulpício.',
      },
      {
        rotulo: 'Tours, 371',
        texto: 'Alguns bispos não o queriam: diziam que se vestia mal e que o cabelo era horrível. O povo o escolheu mesmo assim. Seu túmulo virou um dos maiores lugares de peregrinação do Ocidente.',
      },
    ],
    gesto: 'Reparta hoje o seu lanche com alguém. Metade para cada um, como ele fez com a capa.',
    frase: null,
    laco: { id: 'santo-hilario', sentido: 'ajudou', texto: 'Ao deixar o exército, encontrou um mestre: Santo Hilário de Poitiers.' },
  },
  {
    id: 'santa-isabel-da-hungria',
    cenas: [
      {
        rotulo: 'Uma menina de quatro anos',
        texto: 'Isabel gostava de jogos, de música e de dança. Aos quatro anos, como se fazia entre os nobres, foi prometida em casamento e levada para um castelo na Alemanha. Ali cresceu e, mais tarde, casou-se com Luís.',
      },
      {
        rotulo: 'A fome de 1226',
        texto: 'Faltou comida, e Isabel abriu os celeiros do marido. Mandou também construir um hospital ao pé do castelo.',
      },
      {
        rotulo: 'A despedida, 1227',
        texto: 'Luís partiu para a cruzada e morreu de febre no sul da Itália. Com vinte anos e três filhos, Isabel ficou viúva. Saiu do castelo e passou um tempo na pobreza.',
      },
      {
        rotulo: 'Marburgo, 1228',
        texto: 'Fundou um hospital com o nome de São Francisco e cuidou ali dos doentes até o fim da vida, aos 24 anos. Sobre o seu túmulo há uma Igreja que leva o nome dela.',
      },
    ],
    gesto: 'Ligue hoje para alguém que está doente. Pergunte como foi o dia e escute sem pressa.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'Luís, o marido, apoiava a caridade dela diante de quem reclamava.' },
  },
  {
    id: 'apresentacao-de-nossa-senhora',
    cenas: [
      {
        rotulo: 'A promessa dos pais',
        texto: 'O escrito se chama Protoevangelho de Tiago. Nele, Joaquim e Ana passam muitos anos sem filhos, até receberem Maria. Os dois prometem consagrá-la a Deus.',
      },
      {
        rotulo: 'Jerusalém, 543',
        texto: 'Junto ao lugar do antigo Templo, foi dedicada uma Igreja a Maria. O dia seguinte, 21 de novembro, passou a lembrar a menina levada ao Templo.',
      },
      {
        rotulo: 'Fora e de volta',
        texto: 'Em 1568, São Pio V tirou a festa do calendário, porque o relato vinha de um texto fora da Bíblia. Em 1585, outro papa, Sisto V, a trouxe de volta.',
      },
      {
        rotulo: 'Todo 21 de novembro',
        texto: 'A Igreja reza neste dia pelas monjas e pelos monges que vivem recolhidos em oração. Também eles entregaram a vida a Deus.',
      },
    ],
    gesto: 'Entre numa Igreja, sente-se perto do altar e fique cinco minutos em silêncio. Se quiser, conte a Deus como foi o seu dia.',
    frase: null,
    laco: { id: 'joaquim-e-ana', sentido: 'ajudou', texto: 'Segundo a tradição, foram os pais, Joaquim e Ana, que a levaram ao Templo.' },
  },
  {
    id: 'santa-cecilia',
    cenas: [
      {
        rotulo: 'A noite do casamento',
        texto: 'Segundo o relato, Cecília tinha se consagrado a Deus, mas foi dada em casamento a Valeriano. Pediu que ele respeitasse a sua promessa. Ele foi procurar o papa e voltou batizado.',
      },
      {
        rotulo: 'Dois irmãos',
        texto: 'Tibúrcio, irmão de Valeriano, também se converteu. Conta-se que os dois deram a vida porque sepultavam os corpos dos cristãos.',
      },
      {
        rotulo: 'Três dias',
        texto: 'Cecília também foi condenada. O relato diz que, já ferida, ainda viveu três dias. Neles, deu os bens aos pobres e pediu que a sua casa se tornasse uma Igreja.',
      },
      {
        rotulo: 'O que é certo',
        texto: 'Com segurança, sabe-se pouco. Desde muito cedo havia em Roma uma Igreja com o nome de Cecília. Hoje, corais e escolas de música também se chamam assim.',
      },
    ],
    gesto: 'Cante junto na próxima Missa, mesmo baixinho. Se não souber a letra, acompanhe no coração.',
    frase: null,
    laco: { id: null, sentido: 'recebeu', texto: 'O noivo, Valeriano, chegou à fé por causa dela, conta a tradição.' },
  },
  {
    id: 'santo-andre',
    cenas: [
      {
        rotulo: 'Antes daquele dia',
        texto: 'André pescava no lago com o irmão e era discípulo de João Batista. Foi João quem apontou Jesus: "Eis o Cordeiro de Deus". André o seguiu.',
      },
      {
        rotulo: 'O menino dos pães',
        texto: 'Diante da multidão com fome, André apresentou um menino com cinco pães e dois peixes. Perguntou o que era aquilo para tanta gente. Logo depois veio a multiplicação.',
      },
      {
        rotulo: 'Patras, segundo a tradição',
        texto: 'A tradição conta que pregou na Grécia e deu a vida numa cruz, na cidade de Patras. A cruz em forma de X, que hoje leva o seu nome, só aparece na arte na Idade Média.',
      },
      {
        rotulo: 'De volta a Patras, 1964',
        texto: 'O papa São Paulo VI devolveu à cidade uma relíquia de André que estava em Roma desde 1462. Era um gesto de aproximação com os cristãos ortodoxos.',
      },
    ],
    gesto: 'Convide um amigo ou alguém da sua casa para ir à Missa com você no domingo. Só convide, sem insistir.',
    frase: { texto: 'Encontramos o Messias', fonte: 'Santo André ao irmão, no Evangelho de São João' },
    laco: { id: 'pedro-e-paulo', sentido: 'recebeu', texto: 'O irmão que ele foi buscar é São Pedro.' },
  },
  {
    id: 'sao-martinho-de-porres',
    cenas: [
      {
        rotulo: 'Um menino em Lima',
        texto: 'Era filho de um nobre espanhol e de Ana, uma mulher negra que tinha saído da escravidão. Foi registrado como filho de pai desconhecido. Cresceu pobre e aprendeu o ofício de barbeiro.',
      },
      {
        rotulo: 'Por volta dos 15 anos',
        texto: 'Pediu para entrar no convento. As leis dificultavam a entrada de mestiços, e ele foi aceito para servir. Só anos depois, em 1603, tornou-se irmão dominicano.',
      },
      {
        rotulo: 'Na portaria',
        texto: 'Todos os dias distribuía alimento na porta do convento. Também ajudou a fundar um abrigo para crianças abandonadas.',
      },
      {
        rotulo: 'Lima, 1639',
        texto: 'Morreu aos 59 anos, enquanto os frades rezavam o Credo. A cidade inteira foi ao enterro. Em 1962, a Igreja o declarou santo: o primeiro santo negro das Américas.',
      },
    ],
    gesto: 'Agradeça a quem limpa a sua escola, a sua rua ou o seu prédio. Pergunte o nome da pessoa e guarde.',
    frase: null,
    laco: { id: 'santa-rosa-de-lima', sentido: 'ligado', texto: 'Santa Rosa viveu na mesma Lima, no mesmo tempo, e também era dominicana.' },
  },
  {
    id: 'santa-catarina-de-alexandria',
    cenas: [
      {
        rotulo: 'Antes do debate',
        texto: 'Conta a tradição que Catarina, de família importante, foi até o imperador criticá-lo pelos sacrifícios aos deuses. Foi então que ele chamou os sábios.',
      },
      {
        rotulo: 'A roda',
        texto: 'Segundo a lenda, a roda preparada para o seu martírio se partiu quando a tocaram. Catarina morreu por causa da fé, e a roda quebrada ficou ao lado dela nas imagens.',
      },
      {
        rotulo: 'No Monte Sinai',
        texto: 'Por volta do ano 800, monges do Sinai afirmaram ter encontrado o seu corpo. O mosteiro, que já existia desde o século VI, passou a se chamar Santa Catarina.',
      },
      {
        rotulo: '1969 e 2002',
        texto: 'Por falta de dados históricos seguros, ela saiu do calendário universal da Igreja. Trinta e três anos depois, voltou. Os estudantes ainda a têm como padroeira.',
      },
    ],
    gesto: 'Escreva num papel uma dúvida sua sobre a fé. Leve a um padre ou a um catequista e pergunte sem vergonha.',
    frase: null,
    laco: { id: 'santa-joana-darc', sentido: 'ligado', texto: 'Santa Joana d\'Arc dizia ouvir a voz de Catarina.' },
  },
  {
    id: 'nossa-senhora-das-gracas',
    cenas: [
      {
        rotulo: '27 de novembro de 1830',
        texto: 'Meses depois, Catarina a viu de novo. Dos anéis saíam raios de luz, as graças que ela derrama sobre quem pede. Algumas pedras não brilhavam: eram as graças que ninguém pede.',
      },
      {
        rotulo: 'O pedido',
        texto: 'Em volta da Senhora havia uma oração: "Ó Maria concebida sem pecado, rogai por nós que recorremos a vós". Catarina ouviu que devia mandar fazer uma medalha assim.',
      },
      {
        rotulo: 'Paris, 1832',
        texto: 'Ela contou tudo só ao padre que a confessava, e ele hesitou muito. As primeiras medalhas saíram durante uma epidemia de cólera, e as irmãs as deram aos doentes.',
      },
      {
        rotulo: 'Até 1876',
        texto: 'A medalha se espalhou pelo mundo. Catarina continuou cuidando de idosos num asilo. Só pouco antes de morrer revelou que era ela quem tinha visto a Senhora.',
      },
    ],
    gesto: 'Entre numa Igreja e peça a Nossa Senhora, em voz baixa, uma graça que você ainda não tinha pensado em pedir.',
    frase: null,
    laco: { id: 'santa-catarina-laboure', sentido: 'recebeu', texto: 'A jovem que a viu é Santa Catarina Labouré. Ela se calou por mais de quarenta anos.' },
  },
] satisfies readonly EncounterStory[]
