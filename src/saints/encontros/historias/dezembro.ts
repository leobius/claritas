import type { EncounterStory } from '../types'

export default [
  {
    id: 'santa-barbara',
    cenas: [
      {
        rotulo: 'A terceira janela',
        texto: 'O pai mandou fazer uma casa de banhos com duas janelas. Conta a tradição que ela pediu três, por causa do Pai, do Filho e do Espírito Santo, e explicou a ele o motivo.',
      },
      {
        rotulo: 'A fuga',
        texto: 'O pai, que era pagão, ficou furioso, e ela fugiu. A tradição conta que uma rocha se abriu para escondê-la. Descoberta e presa, não renegou a fé, e morreu mártir.',
      },
      {
        rotulo: 'O que se sabe',
        texto: 'Não há documentos seguros sobre a vida dela, e os relatos discordam até do lugar. Mesmo assim, o nome dela atravessou os séculos, no Oriente e no Ocidente.',
      },
      {
        rotulo: 'Quando troveja',
        texto: 'A lenda fala de um raio, e por isso o povo reza a ela na tempestade. No Brasil a prece até rima: "Santa Bárbara bendita, que no céu estais escrita, com papel e água benta".',
      },
    ],
    gesto: 'Abra uma janela hoje e faça o sinal da cruz bem devagar. Diga cada nome sem pressa: Pai, Filho, Espírito Santo.',
    frase: null,
    laco: {
      id: 'santa-catarina-de-alexandria',
      sentido: 'ligado',
      texto: 'As duas estão entre os Catorze Santos Auxiliares, chamados nas horas de aflição.',
    },
  },
  {
    id: 'sao-francisco-xavier',
    cenas: [
      {
        rotulo: 'Paris, 1534',
        texto: 'No começo, olhava Inácio com certo desprezo. Anos depois, os dois e mais cinco companheiros prometeram juntos a vida a Deus. Era o começo dos jesuítas.',
      },
      {
        rotulo: 'Ilhas Molucas, 1546',
        texto: 'Longe de todos, levava sempre consigo os nomes dos amigos, escritos pela mão de cada um e recortados das cartas que recebia. Contou a eles que aquilo o consolava.',
      },
      {
        rotulo: 'Japão, a partir de 1549',
        texto: 'Sem saber a língua, escreveu que eram como estátuas no meio do povo. Liam em voz alta pelas ruas, e os meninos iam atrás, zombando. Mesmo assim, nasceram ali pequenas comunidades cristãs.',
      },
      {
        rotulo: 'Diante da China, 1552',
        texto: 'Morreu numa ilha, aos 46 anos, esperando o barco que o levaria à China. As suas cartas, lidas em voz alta em colégios da Europa, despertaram muitas vocações.',
      },
    ],
    gesto: 'Escreva à mão, num papel, o nome de três amigos. Leve no bolso hoje e, em algum momento, reze por eles.',
    frase: {
      texto: 'Tomei das cartas que me escrevestes os vossos nomes, escritos pelas vossas próprias mãos',
      fonte: 'Carta aos companheiros da Europa, 10 de maio de 1546',
    },
    laco: { id: 'santo-inacio', sentido: 'ajudou', texto: 'Santo Inácio insistiu com ele em Paris e, anos depois, o mandou ao Oriente.' },
  },
  {
    id: 'sao-nicolau',
    cenas: [
      {
        rotulo: 'A herança',
        texto: 'As biografias, escritas séculos depois, contam que era filho de pais cristãos e ricos. Quando herdou a fortuna, usou-a às escondidas para socorrer quem precisava.',
      },
      {
        rotulo: 'Três inocentes',
        texto: 'Um relato muito antigo diz que ele correu para salvar três homens condenados sem culpa. Tirou a espada da mão do carrasco e foi repreender o governador.',
      },
      {
        rotulo: 'Bari, Itália, 1087',
        texto: 'Tinha sido bispo de Mira, na atual Turquia. Séculos depois, marinheiros levaram para Bari os restos do seu corpo. Até hoje, católicos e ortodoxos visitam o mesmo túmulo.',
      },
      {
        rotulo: 'Na noite de 5 de dezembro',
        texto: 'Nos Países Baixos, ele virou Sinterklaas, que traz presentes às crianças. Os holandeses levaram o costume para a América do Norte, e dali veio o Papai Noel.',
      },
    ],
    gesto: 'Faça às escondidas uma tarefa que é de outra pessoa da sua casa: a louça, o lixo, a cama. Não conte que foi você.',
    frase: null,
    laco: { id: 'sao-nicolau-de-tolentino', sentido: 'ligado', texto: 'Conta-se que um casal pediu um filho no túmulo dele e lhe deu o nome de Nicolau.' },
  },
  {
    id: 'santo-ambrosio',
    cenas: [
      {
        rotulo: 'Milão, 386',
        texto: 'A imperatriz queria uma Igreja para os arianos, que não aceitavam Jesus como Deus igual ao Pai. Ambrósio ficou dias lá dentro com o povo e, para animar a todos, os fez cantar.',
      },
      {
        rotulo: 'Páscoa de 387',
        texto: 'Na celebração da noite de Páscoa, batizou Agostinho, que mais tarde contou, no livro das Confissões, como a pregação dele o tinha tocado.',
      },
      {
        rotulo: 'Ano 390',
        texto: 'O imperador Teodósio mandou massacrar milhares de pessoas. Ambrósio lhe escreveu: sem penitência, não celebraria a Missa diante dele. O imperador fez penitência em público.',
      },
      {
        rotulo: 'Sábado Santo de 397',
        texto: 'Morreu de madrugada, na véspera da Páscoa. Hinos que ele escreveu são cantados até hoje na oração diária da Igreja.',
      },
    ],
    gesto: 'Vá à Missa no domingo e cante com o povo. Pode ser baixinho, pode ser sem saber a letra inteira.',
    frase: null,
    laco: { id: 'santo-agostinho', sentido: 'recebeu', texto: 'Agostinho se deixou tocar pela pregação dele e foi batizado por ele em 387.' },
  },
  {
    id: 'imaculada-conceicao',
    cenas: [
      {
        rotulo: 'Uma pergunta difícil',
        texto: 'Se Maria nunca teve pecado, como Cristo a salvou? Até grandes mestres tinham dificuldade. O frade Duns Escoto respondeu: Cristo nos levanta depois da queda. A Maria, ele segurou antes de cair.',
      },
      {
        rotulo: 'Rio Paraíba do Sul, 1717',
        texto: 'Três pescadores tiraram da água o corpo e depois a cabeça de uma pequena imagem de barro. Era a Imaculada Conceição. O Brasil a conhece como Aparecida.',
      },
      {
        rotulo: 'Roma, 1854',
        texto: 'Depois de consultar os bispos do mundo inteiro, o papa Pio IX proclamou como verdade de fé, para toda a Igreja, o que já se festejava havia séculos.',
      },
      {
        rotulo: 'Lourdes, 1858',
        texto: '"Eu sou a Imaculada Conceição", disse a Senhora na gruta. Bernadete não conhecia a expressão. Foi repetindo as palavras pelo caminho, até entregá-las ao padre.',
      },
    ],
    gesto: 'Repita baixinho no seu caminho de hoje, como fez Bernadete: "Ó Maria concebida sem pecado, rogai por nós que recorremos a vós".',
    frase: null,
    laco: { id: 'santa-bernadete', sentido: 'recebeu', texto: 'Foi a Santa Bernadete, menina de Lourdes, que a Senhora disse este nome.' },
  },
  {
    id: 'sao-juan-diego',
    cenas: [
      {
        rotulo: 'Batizados juntos',
        texto: 'Ele e a esposa, María Lucía, receberam o batismo por volta de 1524. Ela morreu em 1529. Já com mais de cinquenta anos, ele andava quilômetros para chegar à Missa.',
      },
      {
        rotulo: 'Na casa do bispo',
        texto: 'Levou ao bispo o recado da Senhora. Conta o relato que os criados disseram que ele mentia, inventava ou sonhava. Ele voltou assim mesmo.',
      },
      {
        rotulo: 'O manto aberto',
        texto: 'Usava uma tilma, manto rústico amarrado no ombro. Foi nela que a imagem de Nossa Senhora apareceu estampada, diante do bispo Zumárraga.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Deixou a casa e as terras e foi morar ao lado da capela. Varria o chão, acolhia os peregrinos e contava o que tinha visto. Foi o primeiro santo indígena da América.',
      },
    ],
    gesto: 'Entre numa Igreja que fique no seu caminho. Sente-se no último banco e conte a Nossa Senhora como você amanheceu hoje.',
    frase: null,
    laco: { id: 'nossa-senhora-de-guadalupe', sentido: 'ajudou', texto: 'Nossa Senhora de Guadalupe desceu o monte para falar com ele.' },
  },
  {
    id: 'santa-luzia',
    cenas: [
      {
        rotulo: 'Mãe e filha',
        texto: 'A mãe pediu que ela esperasse a herança para ajudar os pobres. Luzia respondeu, conta o relato, que quem dá ao morrer dá porque não pode levar. As duas deram em vida.',
      },
      {
        rotulo: 'Diante do governador',
        texto: 'Quando entendeu, o noivo a denunciou por ser cristã, em tempo de perseguição. Conta-se que Luzia respondeu ao juiz com firmeza e que nem juntas de bois a tiraram dali. Morreu por causa da fé.',
      },
      {
        rotulo: 'Nas catacumbas',
        texto: 'O relato é tardio, mas Luzia existiu. Em Siracusa, uma inscrição de cerca de cem anos depois lembra uma mulher que morreu na festa da "minha senhora Luzia".',
      },
      {
        rotulo: '13 de dezembro',
        texto: 'Conta-se que, numa grande fome, Siracusa pediu ajuda a Santa Luzia e chegou um navio de trigo. O povo cozinhou os grãos sem moer. Até hoje, nesse dia, a Sicília come trigo cozido.',
      },
    ],
    gesto: 'Faça hoje uma bondade que você vinha deixando para depois. Pode ser uma visita, uma ligação ou uma ajuda em casa.',
    frase: null,
    laco: { id: 'santa-agueda', sentido: 'ajudou', texto: 'Conta o relato que ela e a mãe foram rezar no túmulo de Santa Águeda.' },
  },
  {
    id: 'sao-joao-da-cruz',
    cenas: [
      {
        rotulo: 'Infância pobre',
        texto: 'O pai morreu quando ele era pequeno. A mãe criou os filhos com muita pobreza, mudando de cidade em busca de trabalho. João trabalhou num hospital e conseguiu estudar.',
      },
      {
        rotulo: 'Toledo, agosto de 1578',
        texto: 'Quem o prendeu era contra a reforma da ordem, que ele fazia com Santa Teresa. Depois de cerca de nove meses, João fugiu de noite, descendo por uma corda feita de tiras de pano.',
      },
      {
        rotulo: 'Livre, entre os frades',
        texto: 'Quem viveu com ele conta que gostava de fazer os outros rirem. Levava os frades às montanhas para descansar e rezar e, nas obras dos conventos, tirava pedras e assentava tijolos.',
      },
      {
        rotulo: 'Úbeda, 1591',
        texto: 'Morreu à meia-noite, aos 49 anos, depois de dizer aos irmãos que ia cantar no Céu a oração que os frades cantam juntos. Os seus poemas estão entre os mais belos da língua espanhola.',
      },
    ],
    gesto: 'Pense num lugar onde anda faltando amor, como a casa ou a turma. Ponha ali, hoje, uma palavra boa.',
    frase: { texto: 'Confiem em Deus, que não falta aos que o buscam com coração simples e reto', fonte: 'Noite Escura, livro I, capítulo 10' },
    laco: { id: 'santa-teresa-de-jesus', sentido: 'juntos', texto: 'Santa Teresa escreveu que ele era pequeno de estatura e grande aos olhos de Deus.' },
  },
  {
    id: 'santo-estevao',
    cenas: [
      {
        rotulo: 'As viúvas esquecidas',
        texto: 'Em Jerusalém, as viúvas de língua grega eram esquecidas na distribuição de cada dia. Os Apóstolos pediram sete homens de boa reputação para resolver aquilo. O primeiro da lista foi Estêvão.',
      },
      {
        rotulo: 'Nas discussões',
        texto: 'Quem discutia com ele não resistia à sabedoria com que falava. Então pagaram testemunhas para acusá-lo de falar contra o Templo e contra a Lei de Moisés.',
      },
      {
        rotulo: 'No tribunal',
        texto: 'Os que estavam sentados ali viram o seu rosto "como o rosto de um anjo". Ele olhou para o alto e disse que via os céus abertos e Jesus de pé, à direita de Deus.',
      },
      {
        rotulo: 'O rapaz dos mantos',
        texto: 'As testemunhas deixaram os mantos aos pés de Saulo, um jovem que aprovava tudo. Santo Agostinho diz que Estêvão já era ouvido em favor dele. Saulo virou São Paulo. Hoje os dois se alegram juntos.',
      },
    ],
    gesto: 'Reze hoje um Pai-Nosso, de joelhos se puder, por alguém que foi injusto com você. Não precisa procurar a pessoa.',
    frase: { texto: 'Eis que vejo os céus abertos e o Filho do Homem de pé à direita de Deus', fonte: 'Santo Estêvão, nos Atos dos Apóstolos' },
    laco: { id: 'conversao-de-sao-paulo', sentido: 'recebeu', texto: 'Rezou pelos inimigos. Um deles, o jovem Saulo, se tornou São Paulo.' },
  },
  {
    id: 'sao-joao-evangelista',
    cenas: [
      {
        rotulo: 'O apelido',
        texto: 'Consertava redes com o irmão quando Jesus os chamou. Ganharam o apelido de filhos do trovão, talvez pelo temperamento: um dia quiseram fazer descer fogo do céu sobre uma aldeia.',
      },
      {
        rotulo: 'Da Ceia à cruz',
        texto: 'A tradição reconhece nele o discípulo que se reclinou junto ao peito de Jesus na Última Ceia. Ficou aos pés da cruz e recebeu a Mãe de Jesus com as palavras "Eis a tua mãe".',
      },
      {
        rotulo: 'A perdiz',
        texto: 'Conta-se que um homem vestido de caçador estranhou vê-lo acariciar uma perdiz. João perguntou por que ele não deixava o arco sempre esticado. Porque perderia a força. João disse que a alma também precisa de descanso.',
      },
      {
        rotulo: 'Já muito velho',
        texto: 'São Jerônimo conta que o levavam nos braços às reuniões, e ele só dizia: "Filhinhos, amai-vos uns aos outros". Por que sempre o mesmo? Porque, se isso fosse cumprido, bastava.',
      },
    ],
    gesto: 'Escreva a um amigo que se afastou. Não cobre nada, diga só que sentiu falta dele.',
    frase: { texto: 'Filhinhos, amai-vos uns aos outros', fonte: 'São João, segundo São Jerônimo' },
    laco: { id: 'sao-policarpo', sentido: 'recebeu', texto: 'São Policarpo foi seu discípulo, e Santo Ireneu conheceu São Policarpo.' },
  },
  {
    id: 'santos-inocentes',
    cenas: [
      {
        rotulo: 'Por outro caminho',
        texto: 'Magos do Oriente procuravam o rei que acabava de nascer, e Herodes ficou inquieto. Avisados em sonho, voltaram por outro caminho. José fugiu para o Egito com o Menino e a Mãe.',
      },
      {
        rotulo: 'O choro das mães',
        texto: 'Herodes, vendo-se enganado, deu a ordem contra os meninos. Para falar dessa dor, o Evangelho usa palavras do profeta Jeremias: "é Raquel que chora os seus filhos e não quer ser consolada".',
      },
      {
        rotulo: 'O que dizem os historiadores',
        texto: 'Só São Mateus narra as mortes, e alguns historiadores duvidam que tenham acontecido. Outros observam que Belém era pequena: a perda de poucas crianças não chamaria a atenção dos cronistas.',
      },
      {
        rotulo: '28 de dezembro',
        texto: 'Na Idade Média, em muitas Igrejas, a festa era das crianças. Um menino do coro usava mitra, o chapéu do bispo, e se sentava na cadeira dele. Os outros meninos conduziam o canto.',
      },
    ],
    gesto: 'Convide alguém de casa para rezar uma Ave-Maria com você pelas mães que perderam um filho.',
    frase: null,
    laco: { id: 'sao-jose', sentido: 'ligado', texto: 'Avisado em sonho, São José levou o Menino Jesus para o Egito.' },
  },
] satisfies readonly EncounterStory[]
