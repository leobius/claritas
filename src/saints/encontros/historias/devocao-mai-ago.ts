import type { EncounterStory } from '../types'

export default [
  {
    id: 'luis-e-zelia-martin',
    cenas: [
      {
        rotulo: 'Antes da ponte',
        texto: 'Para ser monge nos Alpes, Luís precisava de latim. Estudou mais de um ano, adoeceu e voltou aos relógios. Zélia, recusada pelas Filhas da Caridade, abriu um negócio de renda.',
      },
      {
        rotulo: 'À noite, em casa',
        texto: 'Havia castanhas assadas, canções e poemas, e Luís era conhecido pelas imitações. De manhã cedo, os dois iam à Missa. Os pobres eram acolhidos naquela casa.',
      },
      {
        rotulo: 'Quatro despedidas',
        texto: 'Tiveram nove filhos, e quatro morreram ainda crianças. Zélia sofreu muito com cada perda. Suas cartas mostram uma mulher trabalhadora, bem-humorada e de fé firme.',
      },
      {
        rotulo: 'Depois de Zélia',
        texto: 'O câncer a levou aos 45 anos, quando Teresinha tinha quatro. Luís foi com as filhas para Lisieux. Anos depois, Teresinha escreveu que Deus lhe dera pais mais dignos do Céu que da terra.',
      },
    ],
    gesto: 'Mande hoje uma mensagem a alguém que perdeu uma pessoa querida. Não precisa explicar nada, só diga que lembrou.',
    frase: null,
    laco: { id: 'santa-teresinha', sentido: 'recebeu', texto: 'A filha caçula deles é Santa Teresinha.' },
  },
  {
    id: 'sao-peregrino-laziosi',
    cenas: [
      {
        rotulo: 'Uma cidade dividida',
        texto: 'Peregrino era de família rica. Num tempo de lutas entre partidos políticos, militava entre os adversários do papa. Frei Filipe tinha sido enviado a Forlì para pacificar a cidade.',
      },
      {
        rotulo: 'De volta a Forlì',
        texto: 'Já frade, voltou para a mesma cidade e viveu ali até o fim. Ficou conhecido pelo silêncio e pelo cuidado com os enfermos e os pobres.',
      },
      {
        rotulo: 'A noite diante da cruz',
        texto: 'A tradição conta que os médicos iam amputar sua perna, por causa de um tumor. Na véspera, ele rezou diante de um crucifixo até adormecer. Acordou curado.',
      },
      {
        rotulo: '1º de maio de 1345',
        texto: 'Morreu com cerca de oitenta anos, e o povo logo o venerou. Ainda hoje, quem tem câncer e quem ama alguém doente pedem que ele reze por eles.',
      },
    ],
    gesto: 'Peça desculpas hoje a alguém com quem você foi duro. Uma frase curta já é um começo.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Frei Filipe Benício o recebeu com bondade quando ele pediu perdão.' },
  },
  {
    id: 'santa-luisa-de-marillac',
    cenas: [
      {
        rotulo: 'Sem casa certa',
        texto: 'O pai, um nobre, não era casado com a mãe dela. Luísa cresceu sem mãe e sem lar fixo. Estudou num convento e aprendeu a pintar, gosto que guardou a vida toda.',
      },
      {
        rotulo: 'Cartas de um amigo',
        texto: 'Viúva, vivia preocupada. O padre Vicente de Paulo a acalmava com bom humor: numa carta, falou de um temporal e perguntou se o tempo ficava menos bonito por isso.',
      },
      {
        rotulo: '29 de novembro de 1633',
        texto: 'Luísa abriu a própria casa a moças do povo que iam servir os pobres. Nasciam as Filhas da Caridade, mulheres dedicadas a Deus que iam até a casa dos doentes.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Morreu em 1660, poucos meses antes do amigo Vicente. A obra que começou com algumas moças pobres tem milhares de irmãs em muitos países, o Brasil entre eles.',
      },
    ],
    gesto: 'Escreva num papel uma pergunta que você quer fazer a Deus. Guarde no bolso e, quando passar por uma Igreja, entre e pergunte.',
    frase: { texto: 'Num instante, meu espírito ficou livre de toda dúvida', fonte: 'Escrito dela sobre o dia de Pentecostes de 1623' },
    laco: { id: 'sao-vicente-de-paulo', sentido: 'juntos', texto: 'Com o amigo São Vicente de Paulo, fundou as Filhas da Caridade.' },
  },
  {
    id: 'sao-damiao-de-molokai',
    cenas: [
      {
        rotulo: 'No lugar do irmão',
        texto: 'Era o irmão quem iria para o Havaí, mas adoeceu. Damião partiu no lugar dele, aos 23 anos, e no ano seguinte foi ordenado padre em Honolulu.',
      },
      {
        rotulo: 'Molokai, 1873',
        texto: 'O governo isolava ali os doentes, quase sem cuidados. Damião construiu casas e uma Igreja, tratou feridas, ensinou o catecismo e levou os doentes à Missa.',
      },
      {
        rotulo: 'Um visitante, em 1884',
        texto: 'Um escritor viu Damião chamar as galinhas. Elas vinham de todos os lados e pousavam nos braços, nos ombros e até na cabeça dele.',
      },
      {
        rotulo: 'Quatro mãos no harmônio',
        texto: 'Na Missa de domingo, dois doentes tocavam juntos, porque a cada um faltavam alguns dedos. Damião também adoeceu, seguiu trabalhando e morreu entre eles, aos 49 anos.',
      },
    ],
    gesto: 'Sente-se hoje perto de alguém que costuma ficar sozinho. Pergunte como foi o dia e escute até o fim.',
    frase: { texto: 'Eu me faço leproso com os leprosos, para ganhar todos para Jesus Cristo.', fonte: 'Carta ao irmão, 25 de novembro de 1873' },
    laco: { id: null, sentido: 'juntos', texto: 'A irmã Marianne Cope, hoje também santa, veio cuidar com ele dos doentes.' },
  },
  {
    id: 'santa-maria-mazzarello',
    cenas: [
      {
        rotulo: 'Na vinha de Mornese',
        texto: 'Filha de lavradores, trabalhava num ritmo que os homens contratados pelo pai custavam a acompanhar. Sabia pouco de letras e rezava muito.',
      },
      {
        rotulo: 'Mornese, 1860',
        texto: 'Cuidou de parentes com tifo, adoeceu também e quase morreu. Sem forças para a roça, aprendeu a costurar e passou a ensinar as meninas do povoado.',
      },
      {
        rotulo: 'Festa na oficina',
        texto: 'No Carnaval, as moças enchiam a oficina de costura. Dançavam, cantavam, comiam frituras feitas na hora e terminavam a noite rezando.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Em 1872, com Dom Bosco, começou o instituto das Filhas de Maria Auxiliadora. Cinco anos depois, as primeiras irmãs partiram para a América do Sul. No fim do século, já estavam no Brasil.',
      },
    ],
    gesto: 'Ensine a alguém mais novo uma coisa que você sabe fazer: uma conta, uma receita, um acorde. Vá no ritmo dele.',
    frase: { texto: 'Dom Bosco é um santo, e eu sinto isso', fonte: 'Às companheiras, Mornese, outubro de 1864' },
    laco: { id: 'sao-joao-bosco', sentido: 'ajudou', texto: 'São João Bosco deu forma à obra que ela tinha começado com uma amiga.' },
  },
  {
    id: 'sao-joao-nepomuceno',
    cenas: [
      {
        rotulo: 'De Pomuk a Pádua',
        texto: 'Nasceu em Pomuk, na Boêmia, por volta de 1345. Estudou em Praga e em Pádua, onde se dedicou às leis da Igreja. Depois foi notário e padre.',
      },
      {
        rotulo: 'Praga, 1393',
        texto: 'João ajudava o arcebispo a governar. O rei Venceslau IV queria controlar as rendas de uma abadia, e João confirmou o novo abade sem o consentimento dele.',
      },
      {
        rotulo: '20 de março',
        texto: 'O rei mandou prendê-lo, e João morreu no rio Moldava. A tradição conta que cinco estrelas apareceram sobre a água. Por isso as imagens trazem estrelas em volta da cabeça dele.',
      },
      {
        rotulo: 'Na mesma ponte',
        texto: 'Uma estátua de 1683 o lembra na Ponte Carlos e serviu de modelo para milhares de outras. Por ali passa, em maio, a procissão da festa dele.',
      },
    ],
    gesto: 'Descubra a que horas há confissão numa Igreja perto de você. O que se diz ali, o padre não pode contar a ninguém.',
    frase: null,
    laco: null,
  },
  {
    id: 'santo-ivo',
    cenas: [
      {
        rotulo: 'Paris e Orléans',
        texto: 'Filho de pequenos nobres da Bretanha, foi estudar longe de casa. Voltou formado em direito e trabalhou como juiz em Rennes, depois em Tréguier.',
      },
      {
        rotulo: 'O cavalo do bispo',
        texto: 'Um oficial do rei tomou um cavalo da casa do bispo. Ivo agarrou o animal pelo freio. Pobres, cegos e gente que mal podia andar correram para ajudá-lo, e o oficial desistiu.',
      },
      {
        rotulo: 'Uma família dividida',
        texto: 'Um homem não queria paz com os enteados, só justiça. Ivo pediu que o esperassem e foi celebrar a Missa. Quando voltou, a família pôs a briga nas mãos dele.',
      },
      {
        rotulo: '19 de maio de 1303',
        texto: 'Morreu em Kermartin, onde tinha nascido, com cerca de cinquenta anos. Até hoje chegam peregrinos ao túmulo dele, na catedral de Tréguier.',
      },
    ],
    gesto: 'Quando falarem mal de quem não está presente, defenda essa pessoa com uma frase boa e verdadeira.',
    frase: { texto: 'Bendito seja Deus, que me enviou um mensageiro.', fonte: 'A um mendigo, segundo testemunha ouvida em 1330' },
    laco: { id: null, sentido: 'ajudou', texto: 'A mãe, conta-se, lhe repetia que vivesse de modo a se tornar santo.' },
  },
  {
    id: 'santa-quiteria',
    cenas: [
      {
        rotulo: 'O que é certo',
        texto: 'Em Aire-sur-l\'Adour, na França, uma santa chamada Quitéria já era venerada na Idade Média. Os estudiosos não concordam sobre o século em que ela viveu.',
      },
      {
        rotulo: 'O que diz a lenda',
        texto: 'A mãe viu um mau sinal naquele parto e quis livrar-se das meninas. A criada, cristã às escondidas, levou as nove ao bispo de Braga, que as batizou.',
      },
      {
        rotulo: 'O pastor e os cães',
        texto: 'Conta-se que um pastor denunciou Quitéria e foi ferido pelos próprios cães. Ela o mandou lavar as feridas numa fonte. O povo passou a chamá-la contra a raiva.',
      },
      {
        rotulo: 'Todo ano, em maio',
        texto: 'Na cidade cearense de Santa Quitéria, ela é a padroeira e tem a sua festa. Os documentos da época dela não chegaram até nós. O carinho do povo chegou.',
      },
    ],
    gesto: 'Entre na Igreja do padroeiro da sua cidade ou do seu bairro e reze ali um Pai-Nosso. Se não souber quem ele é, pergunte.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Na lenda, uma criada cristã a salvou e a levou para ser batizada.' },
  },
  {
    id: 'nossa-senhora-de-caravaggio',
    cenas: [
      {
        rotulo: 'Maio de 1432',
        texto: 'Eram tempos de guerra entre as cidades. No campo, entre lágrimas e orações, uma mulher viu uma Senhora de grande beleza. É o que conta a tradição.',
      },
      {
        rotulo: 'A fonte',
        texto: 'A tradição diz que a água brotou naquele lugar. Logo se construiu ali uma capela, e até hoje os peregrinos levam a água para casa.',
      },
      {
        rotulo: 'Um quadro na serra gaúcha',
        texto: 'Famílias italianas ergueram uma capela e escolheram Nossa Senhora de Loreto. Faltava a imagem. Um morador emprestou o quadro que tinha, de Nossa Senhora de Caravaggio, e ela ficou.',
      },
      {
        rotulo: 'Farroupilha, hoje',
        texto: 'Todo ano, em especial em maio, grandes romarias chegam ao santuário. Os descendentes daquelas famílias ainda pedem paz em casa e boa colheita.',
      },
    ],
    gesto: 'Mande uma linha a alguém com quem você brigou por pouca coisa: "Quero ficar em paz com você."',
    frase: null,
    laco: { id: 'sao-carlos-borromeu', sentido: 'ligado', texto: 'Quem mandou aumentar o santuário de Caravaggio, em 1575, foi São Carlos Borromeu.' },
  },
  {
    id: 'sao-joao-batista-scalabrini',
    cenas: [
      {
        rotulo: 'Piacenza, 1876',
        texto: 'Tornou-se bispo e saiu a pé ou a cavalo para conhecer as paróquias. Cuidava tanto do ensino da fé que o chamaram de "apóstolo do catecismo".',
      },
      {
        rotulo: 'Um bebê nos braços',
        texto: 'Um missionário chegou ao Brasil com um bebê cuja mãe tinha morrido na travessia. O caso ajudou a nascer, em 1895, as Missionárias de São Carlos.',
      },
      {
        rotulo: 'De junho a dezembro',
        texto: 'No Brasil, percorreu colônias italianas em São Paulo e no Sul. Três anos antes, tinha ido aos Estados Unidos. Também trabalhou por leis que protegessem os migrantes.',
      },
      {
        rotulo: '1º de junho de 1905',
        texto: 'Morreu em Piacenza, meses depois da viagem. Suas últimas palavras foram: "Senhor, estou pronto, vamos!" A obra dele está hoje em vários países.',
      },
    ],
    gesto: 'Converse com alguém que veio de outra cidade ou de outro país. Pergunte do que essa pessoa sente saudade.',
    frase: { texto: 'Chorei pela sorte deles e resolvi tentar alguma coisa', fonte: 'Relatório ao cardeal Ledochowski, 1900' },
    laco: {
      id: 'santa-francisca-xavier-cabrini',
      sentido: 'recebeu',
      texto: 'Com o apoio dele, Santa Francisca Cabrini foi a Nova York cuidar dos migrantes.',
    },
  },
  {
    id: 'santo-anibal-di-francia',
    cenas: [
      {
        rotulo: 'Aos 17 anos',
        texto: 'Rezando diante da Eucaristia, compreendeu que era preciso pedir a Deus novos padres e religiosos. Fez desse pedido o programa da sua vida.',
      },
      {
        rotulo: 'O bairro Avignone',
        texto: 'Ali havia crianças abandonadas e famílias em necessidade extrema. Ele começou a acolher os órfãos e fundou uma congregação de irmãs e outra de padres e irmãos.',
      },
      {
        rotulo: '28 de dezembro de 1908',
        texto: 'Um terremoto destruiu Messina. Ele perdeu treze dos seus religiosos e muitos órfãos. Abriu orfanatos em outras cidades para as crianças que ficaram sem família.',
      },
      {
        rotulo: 'Messina, 1927',
        texto: 'Quando morreu, o povo dizia: "Vamos ver o santo que dorme." Os padres, irmãos e irmãs das duas congregações que ele fundou trabalham em muitos países, e o Brasil é um deles.',
      },
    ],
    gesto: 'Pergunte o nome do padre da Igreja mais perto de você. Hoje, reze por ele dizendo esse nome.',
    frase: { texto: 'Apaixonai-vos por Jesus Cristo', fonte: 'Aos jovens, citado por São João Paulo II em 2004' },
    laco: { id: 'sao-luis-orione', sentido: 'ligado', texto: 'São Luís Orione também foi socorrer Messina depois do terremoto e abrigou órfãos.' },
  },
  {
    id: 'sao-marcelino-champagnat',
    cenas: [
      {
        rotulo: 'Aos 16 anos',
        texto: 'Entrou no seminário com pouco estudo e colegas bem mais novos, que zombavam dele. No fim do ano, disseram que não era capaz. Ele rezou, insistiu e ficou.',
      },
      {
        rotulo: 'La Valla, outubro de 1816',
        texto: 'Era padre havia cerca de três meses quando o chamaram para junto de um rapaz de 17 anos, muito doente, que não sabia nada de Deus. Marcelino viu que não dava para esperar.',
      },
      {
        rotulo: 'Mãos à obra',
        texto: 'Em janeiro de 1817, começou com dois jovens numa casa. O grupo cresceu e foi preciso construir. Todos trabalharam, e o padre foi de pedreiro e carpinteiro.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Dizia que, para educar, é preciso amar os alunos, e todos do mesmo modo. Morreu em 1840. Hoje há maristas em dezenas de países, com forte presença no Brasil.',
      },
    ],
    gesto: 'Conte a um professor uma coisa que você aprendeu com ele e não esqueceu. Uma frase na saída da aula basta.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Um padre e um colega o apoiaram quando o seminário quis desistir dele.' },
  },
  {
    id: 'santo-inacio-maloyan',
    cenas: [
      {
        rotulo: 'De Mardin para o mundo',
        texto: 'Nasceu Chukrallah, numa família armênia católica. Foi para um mosteiro no Líbano, onde tomou o nome de Inácio, e trabalhou como padre em várias comunidades do Oriente Médio.',
      },
      {
        rotulo: 'De volta para casa, 1911',
        texto: 'Foi nomeado arcebispo da cidade onde nasceu. Quatro anos depois, em plena guerra, o governo otomano começou a deportar e a massacrar os armênios. Ele foi preso com cerca de quatrocentos cristãos.',
      },
      {
        rotulo: 'A despedida',
        texto: 'Antes da partida, deixaram que ele se despedisse da mãe. Pediu a ela sapatos maiores que os seus. Tinha os pés feridos e não queria que se visse.',
      },
      {
        rotulo: 'Roma, 2025',
        texto: 'Ele e os companheiros foram mortos em 11 de junho de 1915. Cento e dez anos depois, o papa Leão XIV o proclamou santo. Os cristãos armênios e do Oriente Médio o veneram.',
      },
    ],
    gesto: 'Entre numa Igreja nesta semana, ou vá à Missa, e reze pelos cristãos que hoje são perseguidos.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'Cerca de quatrocentos cristãos de Mardin foram presos com ele.' },
  },
  {
    id: 'santo-onofre',
    cenas: [
      {
        rotulo: 'Um caminhante no deserto',
        texto: 'O monge Pafnúcio teria andado muitos dias pela Tebaida, no Egito. Um dia, viu um homem de aspecto selvagem, coberto de cabelo e de folhas. Foi quando correu.',
      },
      {
        rotulo: 'A história dele',
        texto: 'Mais calmo, ouviu o desconhecido. Onofre tinha sido monge num grande mosteiro. Contou que um anjo lhe trazia pão e água todos os dias, e a comunhão aos domingos.',
      },
      {
        rotulo: 'A despedida',
        texto: 'Conta-se que Onofre pediu a Pafnúcio que se lembrasse dele nas orações. Depois o abençoou e morreu. O monge o enterrou numa fenda de rocha.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Não há como comprovar os detalhes, que vêm de um só relato. Certo é que os cristãos pedem a oração dele há muitos séculos, da Itália a Portugal e ao Brasil.',
      },
    ],
    gesto: 'Pergunte a um amigo se você pode rezar por ele. À noite, em silêncio, diga a Deus o nome dele.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'O monge Pafnúcio passou uma noite em oração com ele, diz o relato.' },
  },
  {
    id: 'sao-vito',
    cenas: [
      {
        rotulo: 'O que se sabe',
        texto: 'Houve um mártir chamado Vito, no sul da Itália, e quase nada além disso é seguro. No século V, o nome dele já estava nas listas dos mártires, no dia 15 de junho.',
      },
      {
        rotulo: 'O que a lenda conta',
        texto: 'Vito seria um menino de uns doze anos, de família pagã. Encontrou a fé com Modesto, seu professor, e Crescência, sua ama. Os três ficaram juntos até o fim.',
      },
      {
        rotulo: 'Alemanha, Idade Média',
        texto: 'Uma doença nervosa ganhou o nome de "dança de São Vito", porque o povo pedia a ele a cura. Com o tempo, atores e dançarinos também o tomaram por protetor.',
      },
      {
        rotulo: 'São Paulo, 1918',
        texto: 'Italianos de Polignano a Mare fizeram no Brás a primeira festa. Mais de cem anos depois, as "mammas" ainda cozinham, e a mesa cheia vira cuidado com crianças pequenas.',
      },
    ],
    gesto: 'Procure numa Igreja a imagem de um santo que você não conhece. Descubra o nome e peça que ele reze por você.',
    frase: null,
    laco: { id: 'sao-venceslau', sentido: 'ligado', texto: 'Em Praga, São Venceslau construiu uma Igreja dedicada a São Vito.' },
  },
  {
    id: 'sao-josemaria-escriva',
    cenas: [
      {
        rotulo: 'Uma casa provada',
        texto: 'Entre 1910 e 1913, três irmãs pequenas morreram. Logo depois, o pai faliu. Josemaria ainda era menino, e o que ele queria era ser arquiteto.',
      },
      {
        rotulo: 'Madri, 1928',
        texto: 'Padre havia três anos, cuidava de pobres e doentes. Em 2 de outubro, disse ter visto com clareza um caminho para gente comum ser santa no trabalho e na família. Nascia o Opus Dei.',
      },
      {
        rotulo: 'O leiteiro',
        texto: 'Toda manhã, do confessionário, ouvia um barulho de latas na porta da Igreja. Era João, que passava só para cumprimentar Jesus. O padre passou o dia querendo rezar como ele.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Morreu em Roma, em 1975. A obra dele tem admiradores e críticos, e os estudiosos seguem avaliando. Quem quer oferecer a Deus o trabalho comum reza a ele.',
      },
    ],
    gesto: 'Ao passar por uma Igreja, entre um instante e diga a Jesus só isto: aqui estou eu. E diga o seu nome.',
    frase: { texto: 'Senhor, aqui está este desgraçado, este sacerdote desgraçado que não te sabe amar como João, o leiteiro', fonte: 'Contado por ele mesmo, anos depois' },
    laco: { id: null, sentido: 'ajudou', texto: 'Um leiteiro chamado João lhe mostrou, sem saber, um jeito simples de rezar.' },
  },
] satisfies readonly EncounterStory[]
