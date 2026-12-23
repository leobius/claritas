import type { EncounterStory } from '../types'

export default [
  {
    id: 'sao-domingos-savio',
    cenas: [
      {
        rotulo: 'Depois da aula',
        texto: 'Dois colegas mais velhos marcaram um duelo a pedradas. Domingos foi junto, ergueu o crucifixo que levava ao pescoço e lembrou que Jesus morreu perdoando. Os dois desistiram.',
      },
      {
        rotulo: 'Um novato no pátio',
        texto: 'O rapaz tinha acabado de chegar e estava triste e sozinho. Domingos foi até ele e explicou: "Aqui fazemos consistir a santidade em estar muito alegres". Ficaram amigos.',
      },
      {
        rotulo: 'Turim, 1856',
        texto: 'Aos 14 anos, fundou com os amigos a Companhia da Imaculada. O compromisso do grupo era viver o Evangelho e ajudar os colegas.',
      },
      {
        rotulo: 'O livro do professor',
        texto: 'Adoeceu e morreu em casa, em 1857, aos 14 anos. Dois anos depois, Dom Bosco escreveu a vida do aluno, e o livro espalhou a fama do menino.',
      },
    ],
    gesto: 'Puxe conversa com alguém que chegou há pouco na sua turma ou que costuma ficar sozinho. Comece perguntando o nome.',
    frase: {
      texto: 'Aqui fazemos consistir a santidade em estar muito alegres',
      fonte: 'Dita a um colega recém-chegado, segundo São João Bosco, Vida do jovem Domingos Sávio (1859)',
    },
    laco: { id: 'sao-joao-bosco', sentido: 'ajudou', texto: 'São João Bosco o acolheu em Turim e depois escreveu a vida dele.' },
  },
  {
    id: 'sao-luis-orione',
    cenas: [
      {
        rotulo: 'Aos 13 anos',
        texto: 'Depois de trabalhar com o pai calçando ruas, entrou num convento franciscano. Adoeceu e teve de voltar para casa. No ano seguinte, achou lugar no Oratório de Dom Bosco.',
      },
      {
        rotulo: 'Tortona, 1892',
        texto: 'Ainda não era padre e já abria um oratório, um lugar para reunir meninos. No ano seguinte, abriu um colégio. Foi o começo da sua obra.',
      },
      {
        rotulo: 'Avezzano, 1915',
        texto: 'Depois do terremoto, pôs crianças órfãs num carro do rei. Os guardas não deixaram. De chapéu na mão, ele pediu o carro ao próprio rei, que consentiu.',
      },
      {
        rotulo: 'Até o Brasil',
        texto: 'Viajou à América do Sul e fundou novas casas. Morreu em 1940. No Brasil, a família que ele fundou mantém até hoje escolas, hospitais e casas de acolhida.',
      },
    ],
    gesto: 'Escreva num papel um erro pelo qual você já pediu perdão e que ainda volta à cabeça. Depois, rasgue o papel.',
    frase: null,
    laco: { id: 'sao-joao-bosco', sentido: 'ajudou', texto: 'São João Bosco o confessou e, na despedida, disse: "Nós seremos sempre amigos".' },
  },
  {
    id: 'sao-longuinho',
    cenas: [
      {
        rotulo: 'Um versículo de João',
        texto: 'Jesus já tinha morrido quando um dos soldados lhe abriu o lado com a lança. O Evangelho conta que saiu sangue e água, mas não diz o nome do soldado.',
      },
      {
        rotulo: 'O que a tradição conta',
        texto: 'O nome "Longino" veio de escritos de fora da Bíblia. Contava-se que ele se converteu, deixou o exército e morreu pela fé. Não há confirmação histórica.',
      },
      {
        rotulo: 'Na Basílica de São Pedro',
        texto: 'Uma estátua de Bernini com quase cinco metros o mostra de braços abertos, olhando para o alto. É o momento em que ele reconhece Jesus como Filho de Deus.',
      },
      {
        rotulo: 'No Brasil',
        texto: 'Quem perde algo promete três pulinhos e um grito de agradecimento. A origem do costume é incerta. O que fica é a confiança simples, com bom humor.',
      },
    ],
    gesto: 'Mande uma mensagem a um amigo que você perdeu de vista. Se ele responder, agradeça a Deus, com pulinhos ou sem.',
    frase: null,
    laco: { id: 'sao-joao-evangelista', sentido: 'ligado', texto: 'A cena da lança está no Evangelho de São João.' },
  },
  {
    id: 'sao-oscar-romero',
    cenas: [
      {
        rotulo: 'Um homem discreto',
        texto: 'Padre desde 1942, trabalhou décadas como pároco. Era inseguro: chegava a consultar três confessores para ter certeza de não errar.',
      },
      {
        rotulo: 'Março de 1977',
        texto: 'O padre Rutilio Grande, amigo dele, que defendia os camponeses, foi assassinado. Romero sentiu que devia defender os pobres com a mesma firmeza.',
      },
      {
        rotulo: 'Março de 1980',
        texto: 'Sabia que podia ser morto e não quis deixar o país. Num domingo, pediu aos soldados que deixassem de reprimir o povo. No dia seguinte, foi assassinado enquanto celebrava a Missa.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Em 2015, uma mãe salvadorenha, Cecilia, esteve à beira da morte depois do parto. Rezaram pedindo a ajuda de Romero, e ela se recuperou. Em 2018, ele foi declarado santo.',
      },
    ],
    gesto: 'Quando falarem mal de alguém que não está ali, diga uma coisa boa e verdadeira sobre essa pessoa. Com calma, sem brigar.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'O padre Rutilio Grande, seu amigo, já defendia os camponeses antes dele.' },
  },
  {
    id: 'sao-dimas',
    cenas: [
      {
        rotulo: 'Dois condenados',
        texto: 'Dois malfeitores foram crucificados com Jesus. Um deles o insultava. O outro repreendeu quem insultava e disse que Jesus era inocente.',
      },
      {
        rotulo: 'Um homem sem nome',
        texto: 'Os Evangelhos não dizem como ele se chamava. "Dimas" vem de um texto de fora da Bíblia, escrito séculos depois. O nome é tradição.',
      },
      {
        rotulo: 'Uma lenda medieval',
        texto: 'Conta a lenda que um chefe de salteadores poupou o Menino Jesus e sua Mãe na fuga para o Egito. Seria ele o futuro bom ladrão. O relato não é histórico.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'A Igreja o venera desde a Antiguidade e, em certos anos, lê essa cena na festa de Cristo Rei. Ela ensina que ninguém está longe demais da misericórdia de Deus.',
      },
    ],
    gesto: 'Procure um padre e peça para se confessar. Se não souber por onde começar, diga exatamente isso a ele.',
    frase: { texto: 'Jesus, lembra-te de mim quando vieres com o teu Reino', fonte: 'Evangelho de São Lucas 23,39-43' },
    laco: { id: 'sao-lucas', sentido: 'ligado', texto: 'Quem guardou essa conversa na cruz foi São Lucas, no seu Evangelho.' },
  },
  {
    id: 'santa-gema-galgani',
    cenas: [
      {
        rotulo: 'A casa do farmacêutico',
        texto: 'Era a quinta de oito filhos. Perdeu a mãe aos oito anos. O pai se arruinou, a família ficou na pobreza e, aos 19, Gema o perdeu também.',
      },
      {
        rotulo: 'De cama, em Lucca',
        texto: 'Gravemente doente da coluna, leu várias vezes a vida de São Gabriel e dormia com o retrato dele debaixo do travesseiro. Em março de 1899, depois de nove dias de oração, ficou curada.',
      },
      {
        rotulo: 'Junho de 1899',
        texto: 'Segundo ela e pessoas próximas, surgiram no seu corpo os estigmas, sinais da Paixão de Cristo. A Igreja não obriga ninguém a crer nisso. O que ela reconhece é a santidade da vida de Gema.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Morreu aos 25 anos, no Sábado Santo de 1903. A moça que não pôde ser freira repousa hoje num mosteiro, o das passionistas de Lucca.',
      },
    ],
    gesto: 'Escolha um santo de quem você gostou e deixe uma imagem dele perto da cama. À noite, conte a ele como foi o seu dia.',
    frase: null,
    laco: { id: 'sao-gabriel-da-virgem-dolorosa', sentido: 'ajudou', texto: 'Doente, leu várias vezes a vida de São Gabriel e se confiou a ele.' },
  },
  {
    id: 'santa-teresa-dos-andes',
    cenas: [
      {
        rotulo: 'Aos dez anos',
        texto: 'Quando menina, Juanita era briguenta e se zangava com facilidade. Então chegou a hora de receber Jesus na primeira comunhão, e ela decidiu mudar o gênio.',
      },
      {
        rotulo: 'Nas férias',
        texto: 'Reunia as crianças do lugar para o catecismo. Uma vez, rifou o próprio relógio para dar sapatos a um menino pobre que costumava ajudar.',
      },
      {
        rotulo: 'Duas leituras',
        texto: 'Leu os escritos de duas carmelitas, Santa Teresa de Ávila e Santa Elisabete da Trindade, e decidiu. Em maio de 1919, entrou no Carmelo de Los Andes, perto da cordilheira.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Viveu ali onze meses. Adoeceu de tifo e, já muito mal, fez a promessa com que uma carmelita se entrega a Deus. As suas cartas e o seu diário levaram muitos jovens a descobrir a oração.',
      },
    ],
    gesto: 'Escreva à mão um bilhete a um amigo e conte nele uma coisa que fez você rir esta semana.',
    frase: { texto: 'É tão bom dar.', fonte: 'Santa Teresa dos Andes, nos seus escritos' },
    laco: { id: 'santa-elisabete-da-trindade', sentido: 'ligado', texto: 'Leu os escritos de Santa Elisabete da Trindade antes de decidir ser carmelita.' },
  },
  {
    id: 'santa-kateri-tekakwitha',
    cenas: [
      {
        rotulo: 'Depois da varíola',
        texto: 'A doença levou os pais e o irmão, e deixou a menina com o rosto marcado e a vista fraca. Cresceu na casa dos tios. O tio, chefe da aldeia, era contra a fé dos missionários.',
      },
      {
        rotulo: 'Em vez do nome',
        texto: 'Depois do batismo, crianças apontavam para ela e a chamavam de "cristã", por zombaria. A família e os vizinhos também a hostilizaram. Kateri não voltou atrás.',
      },
      {
        rotulo: 'A fuga, 1677',
        texto: 'Três cristãos indígenas a ajudaram a chegar a uma missão perto de Montreal. Ali rezava, cuidava dos doentes e dos idosos, gostava de brincadeiras e ria com gosto.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Kateri morreu aos 24 anos. Em 2006, Jake, um menino do povo lummi, teve uma infecção que os médicos consideravam quase sempre fatal. Rezaram pedindo a ajuda dela, e ele se recuperou.',
      },
    ],
    gesto: 'Chame pelo nome, hoje, alguém que os outros só chamam por um apelido que machuca.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'Na missão, Anastácia, antiga amiga da sua mãe, foi a sua guia na fé.' },
  },
  {
    id: 'nossa-senhora-do-bom-conselho',
    cenas: [
      {
        rotulo: 'A obra parada',
        texto: 'Petruccia, uma viúva, deu tudo o que tinha para reformar uma Igreja, e não bastou. Os vizinhos riam dela. A tradição guarda a resposta: "Meus filhos, não se preocupem."',
      },
      {
        rotulo: '25 de abril de 1467',
        texto: 'Conta a tradição que, num dia de festa, a cidade ouviu uma música suave e viu uma nuvem pousar sobre a Igreja inacabada. Numa parede, apareceu a imagem de Maria com o Menino.',
      },
      {
        rotulo: 'O que está nos registros',
        texto: 'A Igreja não propõe esse relato como fato. O que se sabe é que, naquele ano, peregrinos começaram a chegar e as graças passaram a ser anotadas. A obra da viúva é hoje uma basílica.',
      },
      {
        rotulo: 'No Brasil',
        texto: 'A devoção atravessou o mar e deu nome a muitas Igrejas e a uma cidade, Bom Conselho, em Pernambuco. Estudantes e gente com uma decisão difícil pedem a ajuda dela.',
      },
    ],
    gesto: 'Conte a alguém de confiança a decisão que está pesando em você e escute com calma. Pode ser um padre, uma avó, um professor.',
    frase: { texto: 'Fazei tudo o que ele vos disser', fonte: 'Maria, em Caná (Jo 2,5)' },
    laco: null,
  },
  {
    id: 'santa-zita',
    cenas: [
      {
        rotulo: 'Aos doze anos',
        texto: 'Zita nasceu numa família camponesa pobre, perto de Lucca. Ainda menina, foi trabalhar na casa dos Fatinelli, comerciantes da cidade.',
      },
      {
        rotulo: 'De madrugada',
        texto: 'De temperamento alegre, ia à Missa todos os dias, mesmo quando isso custava levantar-se de madrugada. Visitava presos e doentes e dividia o que tinha com quem precisava.',
      },
      {
        rotulo: 'O pão dos anjos, uma lenda',
        texto: 'Conta a tradição que Zita se demorou a rezar e deixou o pão por assar. Os anjos, então, terminaram o trabalho por ela.',
      },
      {
        rotulo: '27 de abril',
        texto: 'Zita morreu nesse dia, em 1278, e o povo logo a venerou como santa. Todo ano, Lucca a festeja com um mercado de flores. No Brasil, é o Dia da Empregada Doméstica.',
      },
    ],
    gesto: 'Agradeça hoje, chamando pelo nome, a alguém que limpa, cozinha ou arruma para você.',
    frase: null,
    laco: { id: null, sentido: 'recebeu', texto: 'Os colegas que a maltratavam tiveram nela quem os desculpasse diante dos patrões.' },
  },
] satisfies readonly EncounterStory[]
