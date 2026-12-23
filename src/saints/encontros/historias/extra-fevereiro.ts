import type { EncounterStory } from '../types'

export default [
  {
    id: 'santo-oscar',
    cenas: [
      {
        rotulo: 'A caminho da Suécia, 829',
        texto: 'Piratas tomaram os navios e levaram uns quarenta livros da missão. Alguns companheiros quiseram voltar. Oscar seguiu, parte a pé, parte por mar, e batizou os primeiros cristãos daquela terra.',
      },
      {
        rotulo: 'Hamburgo, 845',
        texto: 'Os vikings saquearam e queimaram a cidade onde ele era bispo. Perderam-se a catedral, a biblioteca e a escola. Oscar escapou apenas com a vida.',
      },
      {
        rotulo: 'Depois das cinzas',
        texto: 'Voltou à Dinamarca e à Suécia, conseguiu dos reis licença para pregar e resgatou cativos. Nas visitas às paróquias, só se sentava à mesa depois de servir alguns pobres.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Muito do que fundou se apagou depois da sua morte, e a fé só se firmou na Escandinávia dois séculos mais tarde. Mesmo assim, foi Oscar quem ficou conhecido como apóstolo do Norte.',
      },
    ],
    gesto: 'Fique um minuto em silêncio e peça a Deus o milagre que Oscar queria: ser uma pessoa boa.',
    frase: null,
    laco: { id: null, sentido: 'recebeu', texto: 'Rimberto, seu discípulo, escreveu a vida dele e continuou o seu trabalho.' },
  },
  {
    id: 'sao-jeronimo-emiliani',
    cenas: [
      {
        rotulo: 'Castelnuovo, 1511',
        texto: 'Comandava uma fortaleza, que caiu. Preso e acorrentado, recorreu à Virgem Maria. Segundo a tradição, conseguiu escapar e foi deixar as correntes num santuário dela.',
      },
      {
        rotulo: 'Fome e peste, 1528',
        texto: 'O norte da Itália estava devastado. Jerônimo vendeu os seus bens e recolheu órfãos nas ruas de Veneza. Com ele, as crianças aprendiam a ler, a rezar e a trabalhar num ofício.',
      },
      {
        rotulo: 'Um hospital sem telhado',
        texto: 'Adoeceu junto com os companheiros, num hospital abandonado. Ofereceram uma casa boa, mas só para ele. Agradeceu e disse que só iria com os irmãos com quem queria viver e morrer.',
      },
      {
        rotulo: 'Somasca, 1537',
        texto: 'Morreu de peste, contraída cuidando dos doentes. Dos companheiros que reuniu nasceram os Padres Somascos, e a Igreja fez dele o padroeiro dos órfãos do mundo inteiro.',
      },
    ],
    gesto: 'Escolha um defeito só, o que mais atrapalha você. Hoje, peça ajuda a Deus e faça uma vez, de propósito, o contrário dele.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'Um amigo escreveu a vida dele logo depois da sua morte, sem assinar o nome.' },
  },
  {
    id: 'cirilo-e-metodio',
    cenas: [
      {
        rotulo: 'Tessalônica',
        texto: 'Conta a biografia antiga que o menino Cirilo perdeu o falcão no vento e se voltou para os livros. Decorava São Gregório sem entender tudo. Pediu aula de gramática, e o professor não quis.',
      },
      {
        rotulo: 'Roma, por volta de 868',
        texto: 'Parte do clero franco queria celebrações só em latim, grego ou hebraico. O papa Adriano II aprovou os livros eslavos e os fez depositar no altar da Igreja de Santa Maria Maior.',
      },
      {
        rotulo: 'Roma, 869',
        texto: 'Muito doente, Cirilo disse ao irmão que os dois tinham lavrado o mesmo sulco e que ele caía no fim do dia. Pediu que Metódio não largasse a missão. Metódio continuou sozinho.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Metódio ficou preso cerca de três anos, até o papa o libertar, e completou a tradução da Bíblia. Búlgaros, sérvios, russos, ucranianos e outros povos guardam até hoje o fruto daquela missão.',
      },
    ],
    gesto: 'Escolha uma das leituras da próxima Missa e escute cada palavra. Ela chega até você na sua língua.',
    frase: {
      texto: 'Meu irmão, dividimos a mesma sorte, lavrando o mesmo sulco. Agora caio no campo, no fim do meu dia',
      fonte: 'São Cirilo a São Metódio, antes de morrer, na antiga Vida de Metódio',
    },
    laco: { id: 'basilio-e-gregorio', sentido: 'ligado', texto: 'Conta-se que o menino Cirilo sabia de cor textos de São Gregório Nazianzeno.' },
  },
  {
    id: 'sao-jose-allamano',
    cenas: [
      {
        rotulo: 'Com Dom Bosco',
        texto: 'Estudou quatro anos no oratório dele e foi embora sem dar adeus. "Você me aprontou uma boa", reclamou Dom Bosco. "Não tive coragem", respondeu o rapaz, que não queria entristecê-lo.',
      },
      {
        rotulo: 'Turim, aos 29 anos',
        texto: 'Recebeu o cuidado do santuário da Consolata, o mais querido da cidade, e da casa onde se formavam os jovens padres. Ficou ali quase meio século, até morrer.',
      },
      {
        rotulo: 'Quênia, 1902',
        texto: 'Os primeiros missionários partiram para a África. Allamano ficou em Turim, formando de perto cada grupo. Insistia que fossem primeiro santos e depois missionários.',
      },
      {
        rotulo: 'Roraima, 1996',
        texto: 'Uma onça feriu Sorino, indígena yanomami. Ele foi operado em Boa Vista, e os missionários rezaram pedindo a ajuda de Allamano. Sorino se recuperou, e a Igreja reconheceu a cura como milagre.',
      },
    ],
    gesto: 'Ajude hoje alguém a conseguir uma coisa que você também queria. Um recado de apoio já serve.',
    frase: null,
    laco: { id: 'sao-joao-bosco', sentido: 'ajudou', texto: 'Estudou quatro anos com Dom Bosco, que era o seu confessor.' },
  },
  {
    id: 'sete-santos-fundadores-servitas',
    cenas: [
      {
        rotulo: 'Florença, por volta de 1233',
        texto: 'A cidade era rica e vivia dividida por brigas. Sete homens que rezavam no mesmo grupo de devoção a Nossa Senhora foram morar numa casa só, fora dos muros.',
      },
      {
        rotulo: 'Conta uma lenda',
        texto: 'Quando os sete pediam esmola, crianças de colo gritaram: "Eis os servos de Maria!" E o nome pegou. A família de frades que nasceu deles se chama assim até hoje.',
      },
      {
        rotulo: 'Monte Senário',
        texto: 'Queriam mais silêncio e subiram a um monte, a cerca de vinte quilômetros da cidade. O sossego durou pouco: logo chegou gente querendo viver como eles.',
      },
      {
        rotulo: 'O último dos sete',
        texto: 'A Ordem quase foi suprimida. Aleixo, o último, ainda estava vivo quando veio a aprovação definitiva do papa, em 1304. Hoje os restos dos sete estão num só túmulo, no alto do monte.',
      },
    ],
    gesto: 'Chame um amigo ou alguém de casa para rezar com você uma Ave-Maria por quem está estudando longe da família.',
    frase: null,
    laco: { id: 'sao-peregrino-laziosi', sentido: 'ligado', texto: 'Na família de frades que eles fundaram entrou São Peregrino.' },
  },
  {
    id: 'sao-pedro-damiao',
    cenas: [
      {
        rotulo: 'Dois irmãos',
        texto: 'Órfão cedo, foi maltratado por um dos irmãos, que o punha para cuidar de porcos. Outro irmão, Damião, o acolheu e pagou os seus estudos. Por gratidão, Pedro juntou o nome dele ao seu.',
      },
      {
        rotulo: 'O pão branco',
        texto: 'Conta-se que, almoçando com um cego pobre, pegou para si o pão melhor. Sentiu como um osso preso na garganta. Arrependeu-se, trocou os pães, e o incômodo passou.',
      },
      {
        rotulo: 'Por volta de 1035',
        texto: 'Era um professor muito procurado. Deixou a carreira e foi viver nas montanhas, com os eremitas de Fonte Avellana. Ali rezava, estudava a Bíblia e escrevia cartas.',
      },
      {
        rotulo: 'Faenza, 1072',
        texto: 'Contra a sua vontade, o papa o fez cardeal e o mandou em missões de paz. Ele pedia para voltar à sua cela nas montanhas. Morreu na volta de uma dessas viagens. Os seus escritos ficaram.',
      },
    ],
    gesto: 'Agradeça a alguém que cuidou de você numa hora difícil. Conte a essa pessoa o que ela fez por você.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'O irmão Damião o acolheu em casa e pagou os seus estudos.' },
  },
  {
    id: 'sao-policarpo',
    cenas: [
      {
        rotulo: 'Um menino escutava',
        texto: 'Policarpo repetia o que tinha ouvido do apóstolo João e de outros que viram o Senhor. Entre os ouvintes estava o menino Ireneu, que nunca esqueceu o lugar onde ele se sentava.',
      },
      {
        rotulo: 'Roma, já idoso',
        texto: 'Foi conversar com o papa Aniceto sobre a data da Páscoa. Nenhum convenceu o outro. Despediram-se em paz, e o papa o deixou presidir a Missa.',
      },
      {
        rotulo: 'No estádio de Esmirna',
        texto: 'A autoridade romana pediu que ele amaldiçoasse Cristo. Policarpo respondeu que o servia havia oitenta e seis anos e nunca tinha recebido dele mal algum. Foi condenado à morte.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Antes de morrer, agradeceu a Deus. A sua comunidade escreveu tudo e passou a celebrar cada ano aquele dia, que chamou de nascimento para o céu.',
      },
    ],
    gesto: 'Pergunte a uma pessoa idosa da sua família ou da sua comunidade como a fé entrou na vida dela. Depois, só escute.',
    frase: {
      texto: 'Há oitenta e seis anos eu o sirvo, e ele nunca me fez mal algum. Como poderia blasfemar contra o meu Rei, que me salvou?',
      fonte: 'Resposta ao procônsul, no relato do seu martírio',
    },
    laco: { id: 'santo-ireneu', sentido: 'recebeu', texto: 'O menino que o escutava em Esmirna é Santo Ireneu.' },
  },
  {
    id: 'sao-gregorio-de-narek',
    cenas: [
      {
        rotulo: 'Armênia, século X',
        texto: 'A mãe morreu cedo. O pai, Cosroes, confiou o filho ao mosteiro de Narek, junto ao lago de Van, hoje na Turquia. Quem dirigia a casa era um parente, Ananias.',
      },
      {
        rotulo: 'Por volta de 1002',
        texto: 'Terminou o seu grande livro. Cada oração leva o mesmo título: "Palavras a Deus desde o fundo do coração". O povo passou a chamar o livro só de "Narek".',
      },
      {
        rotulo: 'Uma das orações',
        texto: 'Pede que Deus dê perdão e misericórdia também aos inimigos. Para os que o fazem sofrer, não quer vingança. Quer que Deus os transforme.',
      },
      {
        rotulo: 'Roma, 2015',
        texto: 'Na basílica de São Pedro, o papa Francisco o proclamou doutor da Igreja, isto é, um mestre da fé para todos. Foi o primeiro de tradição armênia.',
      },
    ],
    gesto: 'Escreva num papel o que está no fundo do seu coração. Depois entre numa Igreja e leia para Deus, em voz baixa.',
    frase: { texto: 'Não extermines aqueles que me afligem: transforma-os.', fonte: 'Livro das Lamentações, oração 83' },
    laco: { id: null, sentido: 'ajudou', texto: 'O pai o levou ao mosteiro, dirigido por um parente, Ananias.' },
  },
] satisfies readonly EncounterStory[]
