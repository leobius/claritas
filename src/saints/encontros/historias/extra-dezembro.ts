import type { EncounterStory } from '../types'

export default [
  {
    id: 'sao-joao-damasceno',
    cenas: [
      {
        rotulo: 'Damasco, por volta de 675',
        texto: 'Nasceu numa família cristã, na capital do califado muçulmano. O pai tinha um cargo importante nas finanças do califa, o governante. João estudou e foi trabalhar no mesmo serviço.',
      },
      {
        rotulo: 'Por volta do ano 700',
        texto: 'Deixou tudo e entrou num mosteiro no deserto. Conta-se que os monges hesitaram em ensinar um homem tão estudado, até que um ancião o aceitou.',
      },
      {
        rotulo: 'Três discursos',
        texto: 'Um imperador combatia as imagens sagradas. João explicou: Deus se fez visível em Jesus, e por isso podemos representá-lo. A honra não para na imagem, passa para quem ela mostra.',
      },
      {
        rotulo: 'Niceia, 787',
        texto: 'João tinha morrido no mosteiro, por volta de 749. Quase quarenta anos depois, um concílio, a reunião dos bispos da Igreja, confirmou o que ele ensinou sobre as imagens.',
      },
    ],
    gesto: 'Entre numa Igreja e pare diante de uma imagem de Jesus. Olhe para o rosto dele por um minuto e diga uma frase sua.',
    frase: {
      texto: 'Não venero a matéria, mas o Criador da matéria, que por mim se fez matéria',
      fonte: 'Discursos em defesa das imagens, citados por Bento XVI',
    },
    laco: { id: 'sao-tomas-de-aquino', sentido: 'ligado', texto: 'Séculos depois, São Tomás de Aquino leu a obra dele.' },
  },
  {
    id: 'nossa-senhora-de-loreto',
    cenas: [
      {
        rotulo: 'A viagem, na tradição',
        texto: 'Conta-se que anjos levaram a casa pelo ar, primeiro até a atual Croácia e depois, em 10 de dezembro de 1294, até a região de Loreto.',
      },
      {
        rotulo: 'A viagem, nos estudos',
        texto: 'Estudos sugerem que as pedras vieram da Terra Santa por mar, talvez por iniciativa de uma família chamada Angeli. Daí pode ter nascido a história dos anjos.',
      },
      {
        rotulo: 'Novembro de 1887',
        texto: 'Santa Teresinha entrou ali aos 14 anos. Pôs o terço numa tigelinha que se dizia ter sido do Menino Jesus. Ela e a irmã quiseram comungar dentro da casinha, e conseguiram.',
      },
      {
        rotulo: 'Loreto, 2019',
        texto: 'O papa Francisco assinou ali a Christus vivit, um documento dirigido aos jovens. No mesmo ano, pôs a festa de Loreto no calendário de toda a Igreja.',
      },
    ],
    gesto: 'Escolha um canto da sua casa e reze ali uma Ave-Maria, que começa com a saudação do anjo. Reze por quem mora com você.',
    frase: null,
    laco: { id: 'santa-teresinha', sentido: 'ligado', texto: 'Aos 14 anos, Santa Teresinha quis comungar dentro daquela casinha.' },
  },
  {
    id: 'sao-damaso-i',
    cenas: [
      {
        rotulo: 'Para a irmã, Irene',
        texto: 'Irene morreu antes de completar vinte anos. Nos versos para o túmulo dela, Dâmaso não escondeu a dor: tinha certeza de que ela ia para o Céu e, mesmo assim, sofria por perder a sua companhia.',
      },
      {
        rotulo: 'Roma, 366',
        texto: 'Foi eleito papa, mas um grupo elegeu outro. Os partidários dos dois entraram em conflito, e houve mortes. Durante anos, os adversários usaram aquele começo contra ele.',
      },
      {
        rotulo: 'Um jovem secretário',
        texto: 'Os Evangelhos em latim circulavam em versões cheias de diferenças. Dâmaso pediu ao jovem Jerônimo que os revisasse. Desse trabalho nasceu a Vulgata, a Bíblia latina usada por mais de mil anos.',
      },
      {
        rotulo: '11 de dezembro de 384',
        texto: 'Morreu com quase oitenta anos. Para o próprio túmulo, tinha escrito em que confiava: Jesus, que andou sobre as águas e devolveu a vida a Lázaro, o ressuscitaria do pó.',
      },
    ],
    gesto: 'Pergunte em casa por um parente que morreu antes de você nascer. Descubra o nome, ouça uma história e reze por essa pessoa.',
    frase: {
      texto: 'Não temi a morte, porque ela ia livre para o Céu, mas sofri, confesso, por perder a sua companhia',
      fonte: 'Versos para o túmulo da irmã, Irene',
    },
    laco: { id: 'sao-jeronimo', sentido: 'recebeu', texto: 'Confiou a um jovem secretário, São Jerônimo, a revisão dos Evangelhos.' },
  },
  {
    id: 'sao-pedro-canisio',
    cenas: [
      {
        rotulo: 'Mogúncia, 1543',
        texto: 'O pai o queria no direito e casado. Pedro escolheu estudar teologia. Fez um retiro com um dos primeiros companheiros de Santo Inácio e, no dia em que completava 22 anos, entrou para os jesuítas.',
      },
      {
        rotulo: 'Na estrada, desde 1549',
        texto: 'Foi mandado para a Alemanha, onde muitas regiões estavam sem padres e sem quem ensinasse a fé. Pregou também em Viena, em Praga e em muitas outras cidades, e fundou colégios.',
      },
      {
        rotulo: 'Perguntas e respostas',
        texto: 'Escreveu catecismos, livros que explicam a fé, e fez versões menores para jovens e crianças. Dizia que Cristo não se afastou dos pequenos. Sempre que podia, ele mesmo dava a aula.',
      },
      {
        rotulo: 'Friburgo, Suíça, 1597',
        texto: 'Passou ali os últimos anos e fundou mais um colégio. Mesmo doente, continuou a escrever. Os seus catecismos tiveram centenas de edições, em muitas línguas.',
      },
    ],
    gesto: 'Anote uma pergunta sobre a fé que você nunca teve coragem de fazer. Leve a um padre ou a um catequista, mesmo que pareça simples.',
    frase: null,
    laco: { id: 'santo-inacio', sentido: 'ajudou', texto: 'Santo Inácio o teve por perto em Roma antes de lhe confiar a missão.' },
  },
  {
    id: 'sao-joao-cancio',
    cenas: [
      {
        rotulo: 'Na paróquia de Olkusz',
        texto: 'Era filho de camponeses. Já padre, foi cuidar de uma paróquia e sentiu que não levava jeito. Voltou para a universidade onde tinha estudado e ensinou ali por muitos anos.',
      },
      {
        rotulo: 'Os sapatos',
        texto: 'Dava aos pobres até a roupa. Conta-se que um dia calçou um mendigo com os próprios sapatos e foi para casa escondendo os pés descalços sob o manto.',
      },
      {
        rotulo: 'Conselho aos colegas',
        texto: 'Dizia aos outros professores que combatessem as opiniões erradas. As pessoas, não: essas deviam ser tratadas com mansidão.',
      },
      {
        rotulo: 'Cracóvia, 1473',
        texto: 'Morreu já idoso, na véspera do Natal. Os livros que copiou à mão ainda estão na biblioteca da universidade, e o seu túmulo, numa Igreja ao lado, recebe quem vai rezar.',
      },
    ],
    gesto: 'Lembre-se de algo que você disse e não era bem verdade. Procure a pessoa hoje e conte direito.',
    frase: null,
    laco: { id: null, sentido: 'recebeu', texto: 'Estudantes que não tinham como se manter encontravam ajuda nesse professor.' },
  },
  {
    id: 'sao-tomas-becket',
    cenas: [
      {
        rotulo: 'Cantuária, 1162',
        texto: 'Era um ministro rico e mundano. Feito padre e arcebispo, deixou o governo, passou a dar esmolas e mudou de vida. O rei esperava um aliado, e encontrou alguém que defendia a Igreja.',
      },
      {
        rotulo: 'A ruptura, 1164',
        texto: 'O rei quis julgar os padres nos tribunais dele e limitar a ligação da Igreja inglesa com Roma. Tomás não aceitou. Ameaçado, fugiu para a França e ficou lá seis anos.',
      },
      {
        rotulo: '29 de dezembro de 1170',
        texto: 'Os dois pareciam reconciliados. Então o rei, irritado, disse uma frase, e quatro cavaleiros a entenderam como ordem. Tomás morreu na sua catedral, dizendo que aceitava a morte pelo nome de Jesus.',
      },
      {
        rotulo: 'Diante do túmulo, 1174',
        texto: 'O rei Henrique fez penitência em público diante do túmulo do antigo amigo. Gente de toda a Europa passou a ir a Cantuária para rezar ali.',
      },
    ],
    gesto: 'Lembre-se de uma vez em que você fez algo errado só para agradar a um amigo. Conte isso a Deus e leve à sua próxima confissão.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'O arcebispo Teobaldo o acolheu a seu serviço e confiou nele antes do rei.' },
  },
  {
    id: 'sao-silvestre-i',
    cenas: [
      {
        rotulo: 'Roma em obras',
        texto: 'O imperador Constantino mandou construir a basílica do Latrão, que se tornou a catedral do papa, e a primeira basílica de São Pedro, sobre o túmulo do apóstolo.',
      },
      {
        rotulo: 'Niceia, 325',
        texto: 'Uma grande reunião de bispos proclamou que Jesus é Deus como o Pai. Silvestre, já idoso, não pôde ir. Mandou dois padres em seu lugar.',
      },
      {
        rotulo: 'O que é lenda',
        texto: 'Um relato do século V conta que ele batizou Constantino e fechou a boca de um dragão. São lendas. O imperador só foi batizado em 337, quando Silvestre já tinha morrido.',
      },
      {
        rotulo: '31 de dezembro de 335',
        texto: 'Morreu no último dia do ano. Por isso a corrida de São Paulo tem o nome dele, e há quem reze a São Silvestre nessa noite para agradecer o ano que passou.',
      },
    ],
    gesto: 'Antes de dormir, agradeça a Deus por três coisas boas deste ano, uma de cada vez. Se der, faça isso com alguém da sua casa.',
    frase: null,
    laco: { id: 'pedro-e-paulo', sentido: 'ligado', texto: 'No tempo dele, o túmulo de São Pedro ganhou a primeira basílica.' },
  },
] satisfies readonly EncounterStory[]
