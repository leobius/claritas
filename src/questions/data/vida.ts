import type { Question } from '../types'

const LIFE_QUESTIONS: readonly Question[] = [
  {
    id: 'tem-lugar-para-mim',
    grupo: 'vida',
    pergunta: 'Tem lugar para mim na Igreja?',
    curta: 'Tem, do jeito que você está hoje. Entre. Não precisa saber nada.',
    resposta: [
      'Zaqueu era rico, cobrava impostos e tinha má fama. Um dia subiu numa árvore para conseguir ver Jesus passar. Jesus parou e chamou pelo nome: "Zaqueu, desce depressa! Hoje eu devo ficar na tua casa" (Lc 19,5). Zaqueu não tinha pedido nada. Quem pediu lugar foi Jesus.',
      'Muita gente reclamou. Jesus já tinha respondido a isso numa mesa cheia de gente malvista: "Não são as pessoas sadias que precisam de médico, mas as doentes" (Mc 2,17). Por isso a Igreja não é lugar de gente pronta. Quem está nos bancos precisa desse médico, e o padre também: ele se confessa como todo mundo.',
      'Em Lisboa, o papa Francisco disse aos jovens: "Jesus chama-me como eu sou, não como eu gostaria de ser." Chegar é o começo. Quem convive com Ele vai mudando, às vezes devagar. Zaqueu prometeu devolver quatro vezes mais a quem tivesse prejudicado. O convite tinha vindo antes.',
      'Quando quiser, vá a uma Missa de Domingo. Se você é menor de idade, avise em casa. Na Comunhão, quando se faz fila para receber o pão consagrado, vai o católico que se preparou. Se não é o seu caso, fique no banco. Muita gente fica, por muitos motivos. Se puxarem conversa, diga: "É a minha primeira vez." Se ninguém falar com você na primeira, volte.',
    ],
    honesto:
      'Nem sempre quem está na porta sabe receber. Se já trataram você mal numa Igreja, o erro foi de quem fez isso, e não mostra o que Deus pensa de você. Se precisar, procure outra paróquia.',
    veja: { rotulo: 'A primeira vez, passo a passo', leva: { tipo: 'caminho', id: 'primeira-vez' } },
    perto: ['missa-ou-rezar-em-casa', 'caio-sempre'],
    fontes: [
      'Bíblia: Lc 19,1-10 e Mc 2,13-17, na tradução lida nas Missas no Brasil (Vatican News, Palavra do dia de 18 de novembro de 2025 e de 17 de janeiro de 2026).',
      'Catecismo da Igreja Católica, nn. 545, 827 e 1443: Jesus à mesa com os pecadores, e a Igreja que reúne pecadores a caminho (vatican.va).',
      'Catecismo da Igreja Católica, nn. 1355, 1385 e 1457: o Batismo, a fé, o preparo e a Confissão antes de comungar (vatican.va).',
      'Papa Francisco, discurso aos jovens na cerimônia de acolhimento, Lisboa, 3 de agosto de 2023 (vatican.va).',
      'Papa Francisco, Evangelii gaudium (2013), n. 47: a casa do Pai, onde há lugar para todos (vatican.va).',
      'Papa Francisco, audiência geral de 20 de novembro de 2013: padres, bispos e o papa também se confessam (vatican.va).',
    ],
  },
  {
    id: 'duvidar-e-pecado',
    grupo: 'vida',
    pergunta: 'Duvidar é pecado?',
    curta: 'Não, se a dúvida chegou sem você querer ou se a pergunta é sincera. Pecado é recusar de propósito o que Deus disse.',
    resposta: [
      'Existe a dúvida que aparece sem ninguém chamar: numa aula, numa perda, no meio da Missa. Pode vir até com angústia, e não é pecado. Outra coisa é decidir que não quer mais escutar a Deus, ou recusar, sabendo o que faz, aquilo que Ele disse. Essa escolha, sim, é pecado: fecha a porta por dentro. E dessa também se volta.',
      'Os amigos contaram a Tomé que tinham visto Jesus vivo, depois da cruz. Ele avisou que só acreditaria vendo as marcas dos pregos. Oito dias depois, estava lá com os outros, com dúvida e tudo. Jesus veio, disse "Põe o teu dedo aqui e olha as minhas mãos" (Jo 20,27) e o chamou a crer. Tomé respondeu: "Meu Senhor e meu Deus!"',
      'São John Henry Newman, padre e professor inglês do século XIX, sentia as dificuldades da fé como qualquer um e escreveu: "Dez mil dificuldades não fazem uma só dúvida." Dá para não entender e continuar crendo. Ele comparava: quem não consegue resolver um problema de matemática se irrita, mas não duvida de que exista resposta.',
      'O que fazer com a sua? Fale com Deus, como um pai aflito falou com Jesus: "Eu tenho fé, mas ajuda a minha falta de fé" (Mc 9,24). Depois pergunte a quem estudou: um padre, uma catequista, um bom livro. Você não precisa guardar isso só para você.',
    ],
    honesto:
      'Algumas perguntas levam anos, e nem todas se resolvem nesta vida. Dá para rezar, ir à Missa e querer bem a Deus com elas na mochila.',
    veja: { rotulo: 'Conheça São Tomé', leva: { tipo: 'pagina', page: { kind: 'santo', id: 'sao-tome' } } },
    perto: ['deus-existe', 'caio-sempre'],
    fontes: [
      'Catecismo da Igreja Católica, nn. 157, 158, 164, 165 e 2088: a dificuldade, a dúvida sem querer e a dúvida de propósito (vatican.va).',
      'Bíblia: Jo 20,24-29 e Mc 9,14-29, na tradução lida nas Missas no Brasil (Vatican News, Palavra do dia de 12 de abril de 2026 e de 24 de fevereiro de 2025).',
      'São John Henry Newman, Apologia pro vita sua, capítulo 5, em inglês (newmanreader.org). A frase em português é a do Catecismo, n. 157.',
      'Bento XVI, audiência geral de 27 de setembro de 2006, sobre o apóstolo Tomé (vatican.va).',
    ],
  },
  {
    id: 'caio-sempre',
    grupo: 'vida',
    pergunta: 'Por que eu caio sempre no mesmo erro?',
    curta: 'Porque a gente quer o bem e nem sempre consegue. Acontece até com santo. E Deus não se cansa de perdoar.',
    resposta: [
      'São Paulo conhecia essa luta: "não faço o bem que quero, mas faço o mal que não quero" (Rm 7,19). E agradecia a Deus por Jesus, que nos liberta. Essa fraqueza continua em todo mundo, também em quem recebeu o Batismo. Sentir vontade de errar não é pecado. Falta pequena não rompe a amizade com Deus, e para a grande existe perdão. Deus não desiste de você.',
      'Erro repetido vira costume, e costume prende. Santo Agostinho passou anos querendo mudar. Ele se comparava a quem sabe que está na hora de levantar da cama e responde "já vou", "só mais um pouco", e esse pouco vai ficando comprido. Um dia, com a ajuda de Deus, ele levantou.',
      '"Deus nunca se cansa de perdoar, somos nós que nos cansamos de pedir a sua misericórdia", escreveu o papa Francisco, que se confessava a cada quinze dias. Se você recebeu o Batismo, pode contar isso de novo na Confissão, com vontade de mudar. O padre já ouviu, já ouviu repetido e não conta a ninguém. Se ainda não recebeu, peça perdão com as suas palavras.',
      'Repare em quando acontece: a hora, o lugar, o cansaço. Mude uma coisa pequena por vez. Se você tenta parar e não consegue, pode não ser só falta de vontade. Conte a um adulto em quem você confia: alguém da família, da escola ou da paróquia. Procure também um psicólogo ou um médico. O posto de saúde atende de graça e indica aonde ir.',
    ],
    honesto:
      'Se a culpa não passa nem depois da Confissão, conte ao padre, sempre ao mesmo se der, e a um psicólogo. O perdão vale mesmo quando a gente não sente. Um pecado só é grave quando é algo sério, e a pessoa sabe e quer.',
    veja: { rotulo: 'Como se confessar', leva: { tipo: 'aba', tab: 'aprender', parte: 'confissao' } },
    perto: ['por-que-contar-a-um-padre', 'duvidar-e-pecado'],
    fontes: [
      'Bíblia: Rm 7,18-25, na tradução lida nas Missas no Brasil (Vatican News, Palavra do dia de 24 de outubro de 2025).',
      'Catecismo da Igreja Católica, nn. 1264, 1426, 1451, 1458, 1467, 1468, 1735, 1857 a 1865, 2005, 2515 e 2631 (vatican.va).',
      'Santo Agostinho, Confissões, livro VIII, capítulo 5, e livro IX, capítulo 1, na tradução inglesa (newadvent.org).',
      'Papa Francisco, Evangelii gaudium (2013), n. 3, e audiência geral de 20 de novembro de 2013 (vatican.va).',
      'Ministério da Saúde, Centros de Atenção Psicossocial: atendimento gratuito pelo SUS, com orientação na Unidade Básica de Saúde (gov.br/saude).',
    ],
  },
  {
    id: 'o-que-deus-quer',
    grupo: 'vida',
    pergunta: 'Como eu sei o que Deus quer de mim?',
    curta: 'Quase nunca é por uma voz do céu. Comece pela amizade com Jesus e pelo que já é seu para fazer hoje.',
    resposta: [
      'Jesus está vivo, e o papa Francisco escreveu o que Ele quer de cada jovem: "antes de tudo, a sua amizade". Vem antes de profissão, de namoro, de qualquer plano. Amizade cresce com conversa: na oração você fala com Ele, no Evangelho, a parte da Bíblia que conta a vida de Jesus, você escuta. Um minuto já serve.',
      'Depois, olhe para hoje. O Catecismo, o livro que resume a fé da Igreja, diz que toda a vontade de Deus cabe num mandamento: amar uns aos outros como Jesus amou. Então uma parte você já sabe: escutar um amigo, pedir desculpa, dar conta do estudo ou do trabalho, cuidar de quem está por perto. O resto costuma clarear no caminho.',
      'Para uma escolha grande, o papa Francisco sugeria perguntas. O que alegra ou entristece o meu coração? Como posso servir melhor? Para quem sou eu? Leve uma delas para a oração, em silêncio e sem pressa. Casar é um chamado. Ser padre, freira ou frade também. Não descarte nada logo de cara.',
      'Converse com alguém que reza e em quem você confia: uma pessoa da família, um padre, uma catequista, um casal da paróquia. Quem acompanha escuta e ajuda a pensar. A decisão continua sendo sua. Desconfie de quem diz saber, no seu lugar, o que Deus quer de você, e de quem pede segredo. Deus nunca manda ninguém fazer o mal.',
    ],
    honesto:
      'Muita coisa Deus deixa para você escolher, com a cabeça e o coração. Não precisa procurar sinal na hora repetida do relógio.',
    veja: { rotulo: 'Nunca rezei. Como começo?', leva: { tipo: 'caminho', id: 'comecar-a-rezar' } },
    perto: ['vida-normal', 'rezo-e-nada-acontece'],
    fontes: [
      'Papa Francisco, Christus vivit (2019), nn. 1 (Ele vive), 250 (a amizade), 256 (nem tudo Ele indica), 259 a 261 e 276 (casar ou se consagrar a Deus), 283 a 286 (as perguntas e a decisão) e 291 (quem pode acompanhar) (vatican.va).',
      'Catecismo da Igreja Católica, nn. 2653 (a oração e o Evangelho), 2822 e 2826 (a vontade de Deus), 2115 e 2116 (não procurar sinais e adivinhação) (vatican.va).',
      'Bíblia: Eclo 15,21, Deus não manda ninguém fazer o mal, na tradução lida nas Missas no Brasil (Vatican News, Palavra do dia de 15 de fevereiro de 2026).',
    ],
  },
  {
    id: 'vida-normal',
    grupo: 'vida',
    pergunta: 'Dá para ser católico e ter vida normal?',
    curta: 'Dá. Tem santo que jogava bola, santo que subia montanha e santo que ainda tinha prova para fazer.',
    resposta: [
      'Carlo Acutis, italiano nascido em 1991, jogava futebol, entendia de computador e tinha muitos amigos. Uns cem anos atrás, Pier Giorgio Frassati subia montanhas com a turma, ia ao teatro e estudava engenharia. Gianna Beretta Molla era médica, esquiava e formou uma família. Os três são santos, reconhecidos pela Igreja.',
      'A fé aparecia no meio disso tudo, e se alimentava na Missa: Carlo e Frassati iam todos os dias. Frassati andava por Turim com carrinhos cheios de ajuda para os pobres, e os amigos o chamavam de "Empresa de Transportes Frassati". Carlo usava o computador para falar de Jesus. Gianna cuidava com atenção especial de mães, crianças, idosos e pobres.',
      'O papa Francisco chamava isso de santidade "ao pé da porta": a de quem mora perto da gente, cria os filhos com amor, trabalha para levar o pão para casa. A sua pode começar na escola, no trabalho, no treino, na banda, no almoço de família.',
      'Algumas escolhas vão ser diferentes: a Missa no Domingo, uma piada que você não repassa, um não que custa dizer. Nada disso é para diminuir a sua alegria. Aos jovens, o papa escreveu: "O verdadeiro Deus, Aquele que te ama, quer-te feliz."',
    ],
    honesto:
      'Às vezes você vai se sentir diferente. Carlo tinha muitos amigos e, pelo que a mãe conta, também se sentia só, porque eles não entendiam a fé dele. Ajuda ter por perto gente que também reza.',
    veja: { rotulo: 'Conheça Pier Giorgio Frassati', leva: { tipo: 'pagina', page: { kind: 'santo', id: 'sao-pier-giorgio-frassati' } } },
    perto: ['esperar-no-namoro', 'o-que-deus-quer'],
    fontes: [
      'Papa Francisco, Gaudete et exsultate (2018), nn. 7 (a santidade ao pé da porta), 14 e 32, e Christus vivit (2019), nn. 60 e 104 a 106 (Frassati e Acutis) e 145 (Deus nos quer felizes) (vatican.va).',
      'Leão XIV, homilia da canonização de Pier Giorgio Frassati e Carlo Acutis, 7 de setembro de 2025 (vatican.va).',
      'Dicastério para as Causas dos Santos, páginas de Carlo Acutis e de Pier Giorgio Frassati, em italiano (causesanti.va).',
      'Biografia de Gianna Beretta Molla para a canonização, 16 de maio de 2004 (vatican.va).',
      'Avvenire, entrevista com Antonia Salzano, mãe de Carlo Acutis, 12 de abril de 2025 (avvenire.it).',
    ],
  },
  {
    id: 'esperar-no-namoro',
    grupo: 'vida',
    pergunta: 'Por que a Igreja fala em esperar no namoro?',
    curta: 'Porque o corpo também promete. A Igreja pede que o sexo venha com o casamento, quando os dois já prometeram a vida um ao outro.',
    resposta: [
      'O corpo fala. Um abraço diz uma coisa, andar de mãos dadas diz outra. A entrega do corpo diz a maior de todas: eu me dou por inteiro e para sempre. Por isso a Igreja ensina que o lugar dela é o casamento: é ali que os dois prometem isso em voz alta, diante de Deus.',
      'Isso não vem de medo do corpo. O papa Francisco escreveu aos jovens que "a sexualidade, o sexo são um dom de Deus". A palavra que a Igreja usa é castidade: ser uma pessoa inteira, em que sentir, dizer e fazer apontam para o mesmo lado. Vale também para quem já casou, e se aprende aos poucos, a vida toda.',
      'Namoro é tempo de conhecer: conversar, discordar, fazer as pazes, ver como a pessoa trata a mãe e o garçom. Quem ama não pressiona nem cobra foto, e você pode dizer não mesmo que já tenha dito sim. Se você já viveu diferente, dá para recomeçar. Jesus recebe quem volta, e a Confissão existe para isso. A Igreja sabe que esse caminho tem quedas.',
      'Se alguém forçou você ou se aproveitou de você, seja quem for, isso não é pecado seu. A culpa é toda de quem fez. Você não prometeu nada e, diante de Deus, não perdeu nada. Conte a um adulto em quem você confia: alguém da família, da escola ou da paróquia. Se a pessoa não acreditar, conte a outra. O Disque 100 atende de graça, dia e noite.',
    ],
    honesto:
      'Esperar custa, ainda mais quando parece que ninguém em volta espera. Muitos jovens ouviram falar disso só como bronca. O papa Francisco reconheceu essa queixa.',
    veja: { rotulo: 'Telefones de ajuda', leva: { tipo: 'pagina', page: { kind: 'ajuda' } } },
    perto: ['caio-sempre', 'vida-normal'],
    fontes: [
      'Catecismo da Igreja Católica, nn. 2337 a 2345, 2348 a 2350, 2353 e 2391 (castidade e namoro), 1446 (recomeçar pela Confissão), 2356 e 2389 (violência e abuso) (vatican.va).',
      'São João Paulo II, Familiaris consortio (1981), n. 11: a entrega do corpo como sinal da entrega da pessoa (vatican.va).',
      'Papa Francisco, Christus vivit (2019), nn. 81 (a queixa dos jovens) e 261 (dom de Deus), e Amoris laetitia (2016), nn. 283 e 284 (vatican.va).',
      'Dicastério para a Doutrina da Fé, Dignitas infinita (2024), nn. 7 e 43: a dignidade que ninguém perde e a ferida do abuso (vatican.va).',
      'Ministério dos Direitos Humanos e da Cidadania, Disque 100: ligação gratuita, 24 horas, todos os dias (gov.br).',
    ],
  },
  {
    id: 'ninguem-em-casa-tem-fe',
    grupo: 'vida',
    pergunta: 'O que eu faço quando ninguém em casa tem fé?',
    curta: 'Viva a sua com alegria, sem brigar por causa dela. Reze por eles e procure companhia na paróquia.',
    resposta: [
      'A mãe de São Carlo Acutis conta que a primeira Missa da vida dela foi a Primeira Comunhão, a segunda foi a Crisma e a terceira foi o próprio casamento. Carlo, aos três anos, passava na frente de uma Igreja e já queria entrar para cumprimentar Jesus. Ela diz que aprendeu a fé com o filho.',
      'Discussão quase nunca ajuda. Ajuda lavar a louça, cumprir o que combinou, sentar à mesa com eles, contar com calma aonde você vai no Domingo. Se perguntarem da sua fé, responda como pede São Pedro, "com mansidão e respeito" (1Pd 3,16). Se fizerem piada, não precisa devolver.',
      'Reze por eles, sem precisar avisar. Às vezes é a mãe quem espera o filho, como na casa de dois santos: Mônica rezou mais de quinze anos por Agostinho. Por quem você reza? Procure também companhia. Na casa de Pier Giorgio Frassati se vivia pouco a fé, e ele a encontrou na escola e nos grupos da Igreja. Um grupo de jovens ou a catequese já ajuda.',
      'Se você é menor de idade e não deixam você ir à Missa, não precisa mentir nem ir escondido. Reze em casa: quem é impedido não peca por faltar. Respeitar não é aguentar violência. Se há agressão ou ameaça, conte a um adulto em quem você confia: alguém da família, da escola ou da paróquia. O Disque 100 atende de graça, dia e noite. Em perigo, ligue 190.',
    ],
    honesto:
      'Pode levar anos, e talvez você não veja mudança nenhuma. Cada pessoa é livre para responder a Deus. Continue rezando e querendo bem.',
    veja: { rotulo: 'Por quem você reza?', leva: { tipo: 'pagina', page: { kind: 'pessoas' } } },
    perto: ['familia-evangelica', 'missa-ou-rezar-em-casa'],
    fontes: [
      'Aleteia, entrevista com Antonia Salzano, mãe de Carlo Acutis, 12 de outubro de 2022, em inglês (aleteia.org).',
      'Avvenire, entrevista com Antonia Salzano, 12 de abril de 2025, em italiano (avvenire.it).',
      'Leão XIV, homilia da canonização de Pier Giorgio Frassati e Carlo Acutis, 7 de setembro de 2025 (vatican.va).',
      'Dicastério para as Causas dos Santos, página de Pier Giorgio Frassati, em italiano (causesanti.va).',
      'Bento XVI, Angelus de 27 de agosto de 2006, sobre Santa Mônica e Santo Agostinho (vatican.va).',
      'Santo Agostinho, Confissões, livros II, III e IX, na tradução inglesa: a mãe aflita desde a adolescência do filho e as orações por ele, ano após ano (newadvent.org).',
      'Bento XVI, audiência geral de 9 de janeiro de 2008: Agostinho nasceu em 354 e recebeu o Batismo em 387 (vatican.va).',
      'Bíblia: 1Pd 3,15-16, na tradução lida nas Missas no Brasil (Vatican News, Palavra do dia de 10 de maio de 2026).',
      'Catecismo da Igreja Católica, nn. 2181, 2183 e 2217: a Missa de Domingo, o motivo sério para faltar e o respeito aos pais (vatican.va).',
      'Ministério dos Direitos Humanos e da Cidadania, Disque 100: ligação gratuita, 24 horas, todos os dias (gov.br).',
      'Childhood Brasil, canais de denúncia: a polícia, no 190, também de graça e 24 horas (childhood.org.br).',
    ],
  },
]

export default LIFE_QUESTIONS
