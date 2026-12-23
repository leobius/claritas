import type { EncounterStory } from '../types'

export default [
  {
    id: 'santa-teresa-de-calcuta',
    cenas: [
      {
        rotulo: 'Num trem, 1946',
        texto: 'Era professora num colégio de Calcutá havia quase vinte anos. A caminho de Darjeeling, recebeu o que chamou de "chamado dentro do chamado": viver entre os mais pobres e servir a Cristo neles.',
      },
      {
        rotulo: 'Nas favelas, 1948',
        texto: 'Com a autorização da Igreja, saiu do convento, vestiu um sári branco simples e foi. Depois abriu uma casa para recolher quem morria na rua e acompanhá-lo até o fim, com dignidade.',
      },
      {
        rotulo: 'Três dias sem açúcar',
        texto: 'Faltou açúcar em Calcutá. Um menino hindu de quatro anos ficou três dias sem comer o seu e foi com os pais levar a parte dele para as crianças de Madre Teresa.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'Morreu em Calcutá, em 1997. As irmãs que ela fundou, as Missionárias da Caridade, cuidam hoje de moribundos, doentes e abandonados no mundo inteiro.',
      },
    ],
    gesto: 'Entre numa Igreja e fique cinco minutos em silêncio. Se não sentir nada, tudo bem: ela também não sentia.',
    frase: { texto: 'Talvez não fale a língua deles, mas posso sorrir', fonte: 'Citada pelo papa Francisco na Missa da canonização, 4 de setembro de 2016' },
    laco: { id: 'santa-teresinha', sentido: 'ligado', texto: 'Ela escolheu o nome de Teresa em honra de Santa Teresinha.' },
  },
  {
    id: 'natividade-de-nossa-senhora',
    cenas: [
      {
        rotulo: 'Joaquim e Ana',
        texto: 'Um escrito do século II conta que os pais dela eram justos, mas não tinham filhos. Naquele tempo, isso era motivo de vergonha. Ele foi rezar no deserto. Ela rezava em casa.',
      },
      {
        rotulo: 'Um abraço',
        texto: 'Segundo o mesmo escrito, um anjo anunciou aos dois que Ana teria uma criança. Quando Joaquim voltou, ela correu ao encontro dele e o abraçou.',
      },
      {
        rotulo: 'O primeiro aniversário',
        texto: 'Quando a menina fez um ano, diz ainda o relato, o pai deu uma grande festa e convidou o povo. Nada disso está na Bíblia, mas a memória ficou na oração e na arte.',
      },
      {
        rotulo: 'Todo 8 de setembro',
        texto: 'No Brasil e em Portugal, há Igrejas e festas populares ligadas a esta data. Ela é lembrada também pelas famílias que esperam um filho.',
      },
    ],
    gesto: 'Pergunte a quem criou você como foi o dia em que você nasceu, ou o dia em que chegou. Escute até o fim.',
    frase: null,
    laco: { id: 'joaquim-e-ana', sentido: 'juntos', texto: 'A tradição chama os pais dela de Joaquim e Ana. São os avós de Jesus.' },
  },
  {
    id: 'nossa-senhora-das-dores',
    cenas: [
      {
        rotulo: 'Quando Jesus tinha 12 anos',
        texto: 'Na volta de Jerusalém, Maria e José perderam Jesus. Procuraram por três dias, até achá-lo no Templo. A devoção conta esta como a terceira das sete dores dela.',
      },
      {
        rotulo: 'No Calvário',
        texto: 'São João conta que ela estava de pé junto à cruz. A devoção a acompanha antes e depois: no caminho, na descida do corpo e no sepultamento.',
      },
      {
        rotulo: 'Em 1814',
        texto: 'O papa Pio VII voltou a Roma depois de anos preso por Napoleão. Em agradecimento, estendeu a festa das dores de Maria a toda a Igreja.',
      },
      {
        rotulo: 'Brasil, Semana Santa',
        texto: 'Duas imagens saem em procissão: a dela, vestida de roxo, e a de Jesus, o Senhor dos Passos. Mãe e Filho se encontram. Nas cidades históricas, multidões ainda acompanham.',
      },
    ],
    gesto: 'Fique um pouco ao lado de alguém que está sofrendo. Você não precisa achar o que dizer, só não vá embora logo.',
    frase: null,
    laco: { id: 'sete-santos-fundadores-servitas', sentido: 'ligado', texto: 'Sete homens de Florença deixaram tudo para ser Servos de Maria.' },
  },
  {
    id: 'sao-mateus',
    cenas: [
      {
        rotulo: 'Na coletoria',
        texto: 'Quem cobrava impostos trabalhava para os romanos ou para Herodes. Os Evangelhos de Marcos e Lucas chamam este cobrador por outro nome: Levi, filho de Alfeu.',
      },
      {
        rotulo: 'Uma queixa à mesa',
        texto: 'Houve quem reclamasse das companhias de Jesus naquele banquete. Ele respondeu: "Não são os sãos que precisam de médico, mas os doentes".',
      },
      {
        rotulo: 'Um dos Doze',
        texto: 'O cobrador entrou no grupo dos doze apóstolos. Um historiador antigo conta que, antes de partir para outros povos, deixou aos seus o Evangelho por escrito.',
      },
      {
        rotulo: 'Um olhar que ficou',
        texto: 'Não se sabe com certeza como morreu. Séculos depois, São Beda escreveu que Jesus o olhou "com misericórdia e o escolheu". O papa Francisco tomou essa frase como lema.',
      },
    ],
    gesto: 'No recreio ou no almoço, sente-se com alguém de quem falam mal. Pergunte como foi o dia e escute a resposta.',
    frase: null,
    laco: { id: 'sao-beda', sentido: 'ligado', texto: 'São Beda escreveu sobre o olhar de Jesus para ele, uns sete séculos depois.' },
  },
  {
    id: 'padre-pio',
    cenas: [
      {
        rotulo: 'Aos 15 anos',
        texto: 'Francesco, filho de camponeses de uma aldeia pobre, entrou nos frades capuchinhos e virou frei Pio. A saúde frágil o obrigou a passar longos períodos em casa.',
      },
      {
        rotulo: '20 de setembro de 1918',
        texto: 'Rezava diante do crucifixo quando recebeu as feridas nas mãos, nos pés e no lado. Vários médicos o examinaram. A Igreja não se pronunciou sobre a natureza delas.',
      },
      {
        rotulo: 'De 1931 a 1933',
        texto: 'A fama trouxe também desconfiança. A Igreja o proibiu de celebrar a Missa em público e de atender confissões. Ele obedeceu em silêncio, até poder voltar.',
      },
      {
        rotulo: 'O que ficou',
        texto: 'O hospital que ele fundou abriu em 1956 e atende doentes até hoje. Ele morreu em 1968, com o terço nas mãos. Mais de cem mil pessoas foram ao funeral.',
      },
    ],
    gesto: 'Descubra o horário de confissão na paróquia mais perto. Se for, pode começar dizendo ao padre que não sabe como se faz.',
    frase: {
      texto: 'A oração é a melhor arma que possuímos, uma chave que abre o coração de Deus',
      fonte: 'Padre Pio, citado por São João Paulo II na canonização, 2002',
    },
    laco: { id: 'sao-joao-paulo-ii', sentido: 'recebeu', texto: 'Em 1962, o futuro São João Paulo II lhe escreveu pedindo oração por uma amiga.' },
  },
  {
    id: 'cosme-e-damiao',
    cenas: [
      {
        rotulo: 'Segundo a tradição',
        texto: 'Nasceram na Arábia, talvez gêmeos, e estudaram medicina na Síria. Os pacientes confiavam neles e os ouviam falar de Cristo. Muitos se convertiam.',
      },
      {
        rotulo: 'Por volta de 303',
        texto: 'O imperador Diocleciano perseguia os cristãos. Contam os relatos antigos que os dois foram presos, levados ao governador e mortos sem renegar a fé.',
      },
      {
        rotulo: 'Uma noite na Igreja',
        texto: 'Desde a Antiguidade, doentes passavam a noite nas Igrejas dos dois, pedindo a cura. Muitos desses relatos foram anotados em grego.',
      },
      {
        rotulo: 'No Brasil, desde 1535',
        texto: 'Em Igarassu, Pernambuco, começou naquele ano uma Igreja com o nome deles, considerada a mais antiga em funcionamento no país. E em muitos lugares a festa tem doces para as crianças.',
      },
    ],
    gesto: 'Escolha algo que você sabe fazer bem e faça hoje por alguém, de graça. Vale explicar a matéria a um colega.',
    frase: null,
    laco: null,
  },
  {
    id: 'sao-vicente-de-paulo',
    cenas: [
      {
        rotulo: 'Padre novo',
        texto: 'Filho de camponeses, foi ordenado muito jovem, em 1600. Nos primeiros anos, o que buscava era uma boa posição que lhe garantisse renda.',
      },
      {
        rotulo: 'Châtillon, 1617',
        texto: 'Encontrou uma família inteira doente e sem ajuda. Reuniu então senhoras da paróquia, que passaram a se revezar no cuidado dos pobres.',
      },
      {
        rotulo: 'Paris, 1633',
        texto: 'Com Luísa de Marillac, fundou as Filhas da Caridade. Em vez de ficar atrás dos muros de um convento, elas serviam os pobres nas casas, nos hospitais e nas ruas.',
      },
      {
        rotulo: 'Depois dele, 1833',
        texto: 'O estudante Frederico Ozanam deu o nome de São Vicente a um grupo que visita os pobres em casa. São os vicentinos, hoje em quase todas as paróquias do Brasil.',
      },
    ],
    gesto: 'Pergunte na paróquia mais perto quem são os vicentinos e o que está faltando nas casas que eles visitam.',
    frase: { texto: 'O seu convento será a casa dos doentes', fonte: 'São Vicente, sobre as Filhas da Caridade' },
    laco: { id: 'santa-luisa-de-marillac', sentido: 'juntos', texto: 'Santa Luísa de Marillac fundou com ele as Filhas da Caridade.' },
  },
  {
    id: 'arcanjos',
    cenas: [
      {
        rotulo: 'Rafael',
        texto: 'O nome quer dizer "Deus cura". Ele acompanhou o jovem Tobias na estrada, livrou Sara do demônio e devolveu a vista ao velho Tobit.',
      },
      {
        rotulo: 'Gabriel',
        texto: 'O nome quer dizer "Força de Deus". Foi enviado a Nazaré para anunciar a Maria que ela seria a Mãe do Filho de Deus.',
      },
      {
        rotulo: 'Miguel',
        texto: 'O nome pergunta: "Quem é como Deus?" No Apocalipse, o último livro da Bíblia, ele luta contra o dragão, figura do demônio, e o expulsa do céu.',
      },
      {
        rotulo: 'Juntos, em 29 de setembro',
        texto: 'Anjo significa mensageiro: diz o que fazem, não o que são. Antes, cada um tinha a sua data. Desde 1969, a Igreja celebra os três no mesmo dia.',
      },
    ],
    gesto: 'Acompanhe hoje um amigo em um pedaço do caminho: até a sala, o portão ou o ponto. Vá sem pressa.',
    frase: null,
    laco: { id: 'santa-joana-darc', sentido: 'recebeu', texto: 'Santa Joana d\'Arc disse ouvir, desde os 13 anos mais ou menos, a voz de São Miguel.' },
  },
  {
    id: 'sao-jeronimo',
    cenas: [
      {
        rotulo: 'Estudante em Roma',
        texto: 'Vinha da Dalmácia e estudou com o gramático Donato. Apaixonou-se pelos grandes autores latinos e foi batizado ali, ainda jovem.',
      },
      {
        rotulo: 'No deserto da Síria',
        texto: 'Um judeu convertido lhe ensinou hebraico. Jerônimo perdia a esperança, parava e recomeçava. Mais tarde, agradeceu a Deus pelos frutos daquele esforço.',
      },
      {
        rotulo: 'Roma, 382',
        texto: 'Era secretário do papa São Dâmaso, que lhe pediu uma revisão dos Evangelhos em latim. Orientava também mulheres que estudavam a Escritura, entre elas Santa Paula.',
      },
      {
        rotulo: 'Junto à gruta de Belém',
        texto: 'Trabalhou e morreu perto do lugar onde Jesus nasceu. Do seu trabalho veio a Bíblia em latim usada por mais de mil anos. No Brasil, setembro é o Mês da Bíblia por causa dele.',
      },
    ],
    gesto: 'Escolha uma frase do Evangelho e copie à mão, devagar, como quem traduz. Leve o papel no bolso até amanhã.',
    frase: { texto: 'Ignorar as Escrituras é ignorar Cristo', fonte: 'São Jerônimo, Comentário sobre Isaías, prólogo' },
    laco: { id: null, sentido: 'juntos', texto: 'Santa Paula estudava a Escritura com ele e fundou mosteiros em Belém.' },
  },
] satisfies readonly EncounterStory[]
