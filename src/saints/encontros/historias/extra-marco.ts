import type { EncounterStory } from '../types'

export default [
  {
    id: 'sao-casimiro',
    cenas: [
      {
        rotulo: 'Hungria, 1471',
        texto: 'Mal tinha feito 13 anos. Parte dos nobres de lá queria fazê-lo rei, e o pai o mandou com um exército. Não deu certo. Ele sentiu, anotou o seu mestre, tristeza e vergonha.',
      },
      {
        rotulo: 'Polônia, de 1481 a 1483',
        texto: 'O pai estava na Lituânia, e coube ao filho cuidar do reino. Os relatos da época falam de um jovem inteligente, humilde e gentil, que queria a justiça.',
      },
      {
        rotulo: 'Um casamento proposto',
        texto: 'Queriam casá-lo com a filha de um imperador. Contam os biógrafos que ele disse não e preferiu viver em castidade. Rezava muito um hino que diz: "Todos os dias, louva a Maria".',
      },
      {
        rotulo: 'Grodno, 1484',
        texto: 'Morreu de tuberculose, aos 25 anos, e foi sepultado em Vilnius. A Lituânia o tem como padroeiro, e ele é lembrado como protetor da juventude.',
      },
    ],
    gesto: 'Quando passar em frente a uma Igreja, pare um minuto e reze ali mesmo, ainda que a porta esteja fechada.',
    frase: null,
    laco: { id: null, sentido: 'ajudou', texto: 'O padre João Długosz, historiador, foi seu mestre na fé e nos estudos.' },
  },
  {
    id: 'perpetua-e-felicidade',
    cenas: [
      {
        rotulo: 'O pai e o jarro',
        texto: 'O pai suplicava que ela renegasse a fé. Perpétua lhe mostrou um jarro: aquilo podia ter outro nome? Ele disse que não. "Assim também eu", ela respondeu.',
      },
      {
        rotulo: 'No cárcere',
        texto: 'Ela conta o calor, a escuridão e a angústia pelo filho. Quando deixaram que o amamentasse ali, a prisão lhe pareceu um palácio.',
      },
      {
        rotulo: 'Uma resposta ao oficial',
        texto: 'Ele endureceu com os presos, por medo de magia. Perpétua perguntou se não seria melhor para ele mostrá-los bem alimentados na festa do imperador. Ele corou e passou a tratá-los melhor.',
      },
      {
        rotulo: '7 de março de 203',
        texto: 'Felicidade tinha dado à luz uma menina, que uma cristã criou como filha. Na arena, Perpétua caiu, levantou-se e deu a mão a Felicidade. As duas ficaram de pé, juntas.',
      },
    ],
    gesto: 'Diga hoje a alguém de confiança, com simplicidade, em que você acredita. Uma frase basta.',
    frase: { texto: 'não posso me chamar de outra coisa senão do que sou: cristã', fonte: 'Perpétua ao pai, no diário da prisão' },
    laco: { id: null, sentido: 'ajudou', texto: 'Saturo, o catequista, entregou-se para não deixar os presos sozinhos.' },
  },
  {
    id: 'sao-joao-de-deus',
    cenas: [
      {
        rotulo: 'Muitos caminhos',
        texto: 'Saiu da casa dos pais, em Portugal, aos 8 anos. Foi pastor, soldado e pastor de novo. Levou vida desregrada e escapou por pouco de uma condenação injusta.',
      },
      {
        rotulo: 'Um sermão em Granada',
        texto: 'Vendia livros quando ouviu São João de Ávila pregar. Abalado, acusou-se dos pecados no meio da rua. O pregador foi visitá-lo no hospital e o orientou a servir o próximo.',
      },
      {
        rotulo: 'A capa e o nome',
        texto: 'Dava a própria capa aos mendigos que encontrava. Um bispo, então, mandou fazer para ele uma roupa simples de religioso e lhe deu um nome novo: João de Deus.',
      },
      {
        rotulo: 'Granada, 1550',
        texto: 'Já esgotado, entrou no rio para salvar um rapaz que se afogava, e a saúde piorou. Morreu naquele ano. Dois antigos inimigos, reconciliados, estavam entre os que o seguiram.',
      },
    ],
    gesto: 'Se alguém perto de você é chamado de louco ou de esquisito, sente-se hoje ao lado dele e puxe conversa.',
    frase: { texto: 'Fazei o bem, irmãos, a vós mesmos', fonte: 'Pedindo esmola de noite pelas ruas' },
    laco: { id: 'sao-joao-de-avila', sentido: 'ajudou', texto: 'O sermão que o abalou era de São João de Ávila, que depois foi visitá-lo.' },
  },
  {
    id: 'santa-francisca-romana',
    cenas: [
      {
        rotulo: 'Por volta dos 12 anos',
        texto: 'Queria ser freira, mas o pai decidiu casá-la com um homem de família rica. O começo foi difícil, e ela adoeceu. Na cunhada Vanozza, encontrou companhia para rezar e fazer o bem.',
      },
      {
        rotulo: 'Roma em guerra',
        texto: 'Feriram o marido, saquearam a casa e tomaram um filho como refém. A peste levou outro, ainda menino, e depois morreu a filha, Inês. Francisca acolhia doentes em casa.',
      },
      {
        rotulo: 'O anjo e o serviço da casa',
        texto: 'Contam as irmãs da sua comunidade que o anjo sumia da vista dela quando, cansada das tarefas de casa, ela deixava os deveres para ler e rezar.',
      },
      {
        rotulo: 'Os últimos anos',
        texto: 'Reuniu mulheres para servir os pobres e foi morar com elas quando ficou viúva. Morreu em 1440, na casa do filho, aonde tinha ido cuidar dele.',
      },
    ],
    gesto: 'Faça hoje, sem avisar ninguém, uma tarefa da casa que sempre sobra para outra pessoa.',
    frase: null,
    laco: { id: null, sentido: 'juntos', texto: 'A cunhada Vanozza rezava com ela e ia com ela aos hospitais.' },
  },
  {
    id: 'sao-cirilo-de-jerusalem',
    cenas: [
      {
        rotulo: 'Por volta de 350',
        texto: 'Na basílica do Santo Sepulcro, fez dezoito conferências sobre o Credo, o resumo da fé, para quem seria batizado na noite da Páscoa.',
      },
      {
        rotulo: '7 de maio de 351',
        texto: 'Escreveu ao imperador que uma grande cruz de luz tinha aparecido no céu de Jerusalém. Segundo ele, a cidade toda a viu, durante horas.',
      },
      {
        rotulo: 'Acusado e expulso',
        texto: 'Disseram que ele vendeu objetos da Igreja para alimentar os pobres numa fome. Brigou com o bispo Acácio sobre a fé e foi exilado em 357. Silvano, bispo de Tarso, o acolheu.',
      },
      {
        rotulo: 'De volta, 378',
        texto: 'O terceiro exílio durou onze anos. Cirilo voltou a Jerusalém e, em 381, os bispos reunidos em concílio reconheceram que a sua fé era a da Igreja.',
      },
    ],
    gesto: 'Convide alguém para ir com você à Missa, mesmo que essa pessoa vá só pela companhia. Sentem-se juntos.',
    frase: { texto: 'Faze da mão esquerda um trono para a direita, que vai receber o Rei.', fonte: 'Sobre a Comunhão, nas Catequeses atribuídas a ele' },
    laco: { id: null, sentido: 'ajudou', texto: 'No primeiro exílio, Silvano, bispo de Tarso, o acolheu.' },
  },
  {
    id: 'sao-turibio-de-mogrovejo',
    cenas: [
      {
        rotulo: 'Espanha, 1579',
        texto: 'Era jurista, presidia o tribunal da Inquisição em Granada e nem padre era. Quando o nomearam arcebispo de Lima, respondeu que as leis da Igreja proibiam. No fim, aceitou.',
      },
      {
        rotulo: 'Nos caminhos do Peru',
        texto: 'Passou boa parte de 25 anos visitando o povo, por desertos, montanhas e selvas. O secretário dizia que aqueles caminhos eram mais para cabras do que para pessoas.',
      },
      {
        rotulo: 'Lima, 1584',
        texto: 'Ficou pronto um catecismo em espanhol, quíchua e aimará, considerado o primeiro livro impresso na América do Sul. Ele insistia em que os padres falassem a língua do povo.',
      },
      {
        rotulo: 'Saña, Peru, 1606',
        texto: 'Morreu numa Quinta-feira Santa, durante mais uma visita. Conta-se que pediu que cantassem um salmo, uma oração da Bíblia: "Alegrei-me quando me disseram".',
      },
    ],
    gesto: 'Escolha uma oração que você sabe e explique a uma criança da família, com palavras que ela entenda. Depois rezem juntos.',
    frase: null,
    laco: { id: 'santa-rosa-de-lima', sentido: 'recebeu', texto: 'Numa das suas visitas, crismou a menina que seria Santa Rosa de Lima.' },
  },
] satisfies readonly EncounterStory[]
