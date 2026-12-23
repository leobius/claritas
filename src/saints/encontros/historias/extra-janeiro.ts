import type { EncounterStory } from '../types'

export default [
  {
    id: 'sao-raimundo-de-penyafort',
    cenas: [
      {
        rotulo: 'Barcelona, 1222',
        texto: 'Tinha estudado e ensinado leis em Bolonha, o maior centro da Europa nessa matéria. Já com mais de quarenta anos, pediu para entrar na família de frades que São Domingos fundara havia pouco.',
      },
      {
        rotulo: 'Roma, 1235',
        texto: 'Tinha reunido as leis da Igreja a pedido do papa, que então quis fazê-lo arcebispo. Raimundo suplicou que não, e adoeceu de aflição. O papa desistiu, mas pediu que indicasse outro.',
      },
      {
        rotulo: 'Maiorca, diz a lenda',
        texto: 'Repreendeu o rei Jaime I, que proibiu os barqueiros de levá-lo embora. Então estendeu o manto sobre o mar, fez do bastão um mastro e chegou a Barcelona em poucas horas.',
      },
      {
        rotulo: 'Barcelona, até o fim',
        texto: 'Incentivou o estudo do árabe e do hebraico, para o diálogo e a missão entre muçulmanos e judeus. Viveu quase cem anos. A oração da sua Missa lembra a misericórdia que teve com os pecadores.',
      },
    ],
    gesto: 'Descubra em que dia e hora há confissões na Igreja mais perto de você. Se quiser, vá conversar com o padre.',
    frase: null,
    laco: { id: 'sao-domingos', sentido: 'ligado', texto: 'A família de frades em que ele entrou foi fundada por São Domingos.' },
  },
  {
    id: 'santo-hilario',
    cenas: [
      {
        rotulo: 'Uma busca em Poitiers',
        texto: 'De família pagã e rica, perguntava-se pelo sentido da vida, e os filósofos não lhe bastaram. Então leu o nome que Deus disse a Moisés: "Eu sou aquele que sou". Foi batizado já adulto.',
      },
      {
        rotulo: 'Béziers, 356',
        texto: 'Já era bispo. Quiseram que condenasse Santo Atanásio, que defendia a mesma fé. Hilário não aceitou, e o condenado foi ele: exílio na Ásia Menor, por quase quatro anos.',
      },
      {
        rotulo: 'Longe de casa',
        texto: 'Aproveitou para conhecer o pensamento dos bispos do Oriente e para escrever. Procurou trazer de volta os que se afastavam da fé mais pelas palavras do que pela doutrina.',
      },
      {
        rotulo: 'De volta a Poitiers',
        texto: 'Acolheu como discípulo Martinho, que um dia seria bispo de Tours. Perto dali, Martinho fundou o primeiro mosteiro conhecido da Gália, onde hoje é a França.',
      },
    ],
    gesto: 'Abra o Evangelho de São João e leia devagar a primeira página. Anote num papel a pergunta que ficar.',
    frase: null,
    laco: { id: 'sao-martinho', sentido: 'recebeu', texto: 'São Martinho de Tours deixou o exército e foi aprender com ele.' },
  },
  {
    id: 'santo-amaro',
    cenas: [
      {
        rotulo: 'Entregue a São Bento',
        texto: 'Nobres de Roma levavam os filhos a Bento, em Subiaco, para serem educados no serviço de Deus. Mauro chegou assim, cresceu no mosteiro e virou o ajudante de confiança do mestre.',
      },
      {
        rotulo: 'De quem foi o mérito?',
        texto: 'Bento dizia que tudo se devia à obediência de Mauro. Mauro dizia que era por causa da ordem de Bento. Quem resolveu foi o menino: contou ter visto sobre a cabeça o manto do abade.',
      },
      {
        rotulo: 'Uma lição',
        texto: 'Morreu um padre que perseguia Bento, e Mauro mandou a notícia ao mestre, contente. Bento chorou pelo inimigo e corrigiu o discípulo por aquela alegria.',
      },
      {
        rotulo: 'No Brasil',
        texto: 'Santo Amaro deu nome a uma cidade da Bahia, a um bairro de São Paulo e a muitos outros lugares. Em Lauro de Freitas, janeiro tem cortejo e Missa em sua honra.',
      },
    ],
    gesto: 'Quando alguém de casa pedir sua ajuda hoje, vá no primeiro chamado. Deixe o celular onde estiver.',
    frase: null,
    laco: { id: 'sao-bento', sentido: 'ajudou', texto: 'Quem o educou desde menino, e também o corrigiu, foi São Bento.' },
  },
  {
    id: 'sao-fabiano',
    cenas: [
      {
        rotulo: 'Sete regiões',
        texto: 'Segundo listas antigas dos papas, ele dividiu Roma em sete partes. Cada uma ficou com um diácono, encarregado de cuidar dos pobres.',
      },
      {
        rotulo: 'Os que ficaram longe',
        texto: 'O papa Ponciano e o padre Hipólito tinham morrido no exílio, na Sardenha. As mesmas listas dizem que Fabiano mandou trazer os corpos de volta para casa.',
      },
      {
        rotulo: 'Janeiro de 250',
        texto: 'O imperador Décio exigiu que todos oferecessem sacrifícios aos deuses do império. Fabiano foi um dos primeiros a morrer. De Cartago, São Cipriano escreveu que ele tinha morrido com a retidão com que governou.',
      },
      {
        rotulo: 'O nome na pedra',
        texto: 'A sua lápide foi encontrada nas catacumbas de São Calisto, um cemitério subterrâneo. Traz, em grego, o nome dele e a palavra mártir, que quer dizer testemunha.',
      },
    ],
    gesto: 'Repare em quem ninguém chama para a conversa. Hoje, chame essa pessoa pelo nome e escute o que ela tem a dizer.',
    frase: null,
    laco: { id: 'ponciano-e-hipolito', sentido: 'ligado', texto: 'Conta-se que ele mandou trazer da Sardenha os corpos de Ponciano e Hipólito.' },
  },
  {
    id: 'sao-vicente-diacono',
    cenas: [
      {
        rotulo: 'Dois presos',
        texto: 'O bispo Valério falava com dificuldade, e era Vicente quem pregava por ele. Presos os dois, conta a tradição que o bispo lhe confiou também a resposta ao governador. Vicente falou com firmeza.',
      },
      {
        rotulo: 'Hipona, no dia da festa',
        texto: 'Valério foi mandado para o exílio. Vicente foi torturado e morreu sereno, cercado pelos cristãos da cidade. Na África, Santo Agostinho pregou muitas vezes no dia da festa dele.',
      },
      {
        rotulo: 'Lisboa, 1173',
        texto: 'As relíquias, restos do corpo venerados como dele, foram levadas por mar a Lisboa. A tradição conta que corvos acompanharam o barco, e há dois deles no brasão da cidade.',
      },
      {
        rotulo: 'Brasil, 1502',
        texto: 'No dia 22 de janeiro, festa dele, uma expedição portuguesa chegou a uma ilha e lhe deu o nome de São Vicente. Ali nasceu, trinta anos depois, a primeira vila do Brasil.',
      },
    ],
    gesto: 'Quando alguém demorar para encontrar as palavras, espere. Deixe a pessoa terminar sem completar a frase por ela.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'O bispo Valério, preso com ele, lhe confiou a pregação e a resposta pela fé dos dois.' },
  },
  {
    id: 'santa-angela-merici',
    cenas: [
      {
        rotulo: 'Bréscia, depois de 1516',
        texto: 'Chegou para consolar uma família de luto e ficou. Quando dois nobres marcaram um duelo, as esposas pediram ajuda a Ângela. Ela falou com cada um, e os dois fizeram as pazes.',
      },
      {
        rotulo: 'Creta, 1524',
        texto: 'A caminho da Terra Santa, perdeu a vista e seguiu assim mesmo. Os primeiros testemunhos contam que, na volta, rezando no mesmo lugar, tornou a ver.',
      },
      {
        rotulo: 'Roma, 1525',
        texto: 'O papa Clemente VII, que já ouvira falar dela, quis que ficasse em Roma. Ângela pediu para voltar a Bréscia, onde gente de todo tipo a procurava para pedir conselho.',
      },
      {
        rotulo: 'Bréscia, 1535',
        texto: 'Com vinte e oito companheiras, começou algo novo: mulheres consagradas a Deus que moravam com a própria família e ensinavam meninas. Delas nasceram as ursulinas, que chegaram também ao Brasil.',
      },
    ],
    gesto: 'Escolha três pessoas da sua vida e reze por elas hoje, uma por uma, dizendo a Deus o nome de cada uma.',
    frase: {
      texto: 'Façam, movam-se, creiam, esforcem-se, esperem, gritem a ele com o coração, e sem dúvida verão coisas maravilhosas.',
      fonte: 'Conselhos às que governariam a Companhia, prólogo',
    },
    laco: { id: null, sentido: 'juntos', texto: 'Vinte e oito companheiras começaram com ela, cada uma na casa da própria família.' },
  },
] satisfies readonly EncounterStory[]
