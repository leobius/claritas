import type { CardContent } from '../types'

export const ORDINARY_SUNDAYS_A: Readonly<Record<number, CardContent>> = {
  2: {
    titulo: 'O Cordeiro de Deus',
    texto:
      'João Batista vê Jesus se aproximar e o chama de Cordeiro, nome que fazia lembrar a Páscoa e os sacrifícios do Templo (Jo 1,29-34). A Missa recolhe esse título em três momentos: no Glória, no canto que acompanha a fração da hóstia e no convite à comunhão. Quem conhece a origem passa a ouvir a voz do Batista por trás dessas palavras.',
    paraViverHoje: 'Reparar, na próxima Missa, em cada vez que Jesus é chamado de Cordeiro de Deus.',
    ilustracao: 'calice',
  },
  3: {
    titulo: 'Pescadores de homens',
    texto:
      'Jesus deixa Nazaré e vai morar em Cafarnaum, à beira do lago, onde encontra quatro pescadores no meio do serviço (Mt 4,12-23). O peixe se tornou um dos primeiros sinais dos cristãos: em grego, as letras de ichthys, peixe, são as iniciais de "Jesus Cristo, Filho de Deus, Salvador". Quem o desenhava num túmulo dizia, sem mais palavras, em quem acreditava.',
    paraViverHoje: 'Contar a alguém, em poucas palavras, como começou a própria caminhada de fé.',
  },
  4: {
    titulo: 'As bem-aventuranças',
    texto:
      'Jesus senta-se no alto do monte, como os mestres faziam para ensinar, e diz quem é feliz aos olhos de Deus (Mt 5,1-12a). A Igreja lê este mesmo Evangelho na solenidade de Todos os Santos, porque os santos são os que viveram assim. As bem-aventuranças retratam primeiro o próprio Cristo, pobre, manso e misericordioso (Catecismo, 1717). Olhar para Ele vem antes de medir a si mesmo.',
    paraViverHoje: 'Escolher uma das bem-aventuranças e procurar vivê-la até o próximo domingo.',
  },
  5: {
    titulo: 'Sal e luz',
    texto:
      'No tempo de Jesus o sal temperava e também conservava os alimentos, e uma só lamparina clareava a casa (Mt 5,13-16). As duas imagens entraram no Batismo: no rito antigo punha-se um pouco de sal na língua de quem ia ser batizado; no atual, uma vela é acesa no círio pascal e entregue à família ou ao próprio batizado. O sal some na comida e a vela se gasta: os dois existem para os outros.',
    paraViverHoje: 'Fazer um favor que melhore o dia de alguém e deixar que Deus receba o agradecimento.',
    ilustracao: 'vela',
  },
  6: {
    titulo: 'Eu, porém, vos digo',
    texto:
      'Jesus vai além do "não matarás" e chega à raiva e ao insulto; quem está diante do altar e lembra que um irmão tem algo contra ele deve primeiro fazer as pazes (Mt 5,17-37). Essa ordem ajuda a entender o rito da paz, que vem pouco antes da comunhão. O sinal dado a quem está perto vale também pelos ausentes, a começar por aquele com quem é mais difícil falar.',
    paraViverHoje: 'Dar o primeiro passo para fazer as pazes com alguém, nem que seja uma mensagem curta.',
  },
  7: {
    titulo: 'Amai os vossos inimigos',
    texto:
      'Oferecer a outra face, andar a segunda milha, rezar por quem persegue: o Sermão da Montanha chega aqui ao seu trecho mais difícil (Mt 5,38-48). O último versículo, sobre a perfeição do Pai, é citado pelo Concílio Vaticano II quando ensina que todos os batizados são chamados à santidade, e não só padres e religiosas (Catecismo, 2013). A medida dela é o amor, também por quem não o merece.',
    paraViverHoje: 'Rezar um Pai-Nosso inteiro por alguém que causou mágoa, dizendo a Deus o nome da pessoa.',
  },
  8: {
    titulo: 'Os lírios do campo',
    texto:
      'Os pássaros não têm celeiro e as flores não fiam, e mesmo assim Deus cuida deles, diz Jesus a quem perde o sono pelo dia de amanhã (Mt 6,24-34). A Igreja chama esse cuidado de Providência. Um modo simples de lembrá-la é a oração antes das refeições: quem agradece o prato à sua frente reconhece que ele veio da terra, do trabalho de muitos e, antes de tudo, de Deus.',
    paraViverHoje: 'Rezar antes de comer em todas as refeições desta semana, mesmo sozinho ou fora de casa.',
    oracoes: [{ prayerId: 'refeicoes', motivo: 'Agradece a Deus o alimento de cada dia.' }],
    ilustracao: 'lirio',
  },
  9: {
    titulo: 'Sobre a rocha',
    texto:
      'Duas casas recebem a mesma chuva e o mesmo vento, e só uma fica de pé (Mt 7,21-27). Há uma palavra da Missa que fala de firmeza sem que se perceba: amém. Em hebraico ela vem de uma raiz que indica solidez, algo seguro em que alguém pode se apoiar (Catecismo, 1062). Dizer amém no fim de uma oração é pôr o peso da vida sobre o que se acabou de rezar.',
    paraViverHoje: 'Terminar as orações desta semana com um amém dito com atenção, sem engolir a palavra.',
  },
  10: {
    titulo: 'Misericórdia eu quero',
    texto:
      'Quando criticam as companhias de Jesus à mesa de Mateus, Ele responde que o médico existe para os doentes (Mt 9,9-13). A Missa começa por aí. Antes das leituras e da mesa da Eucaristia, todos, inclusive o padre, param um instante em silêncio e se reconhecem pecadores. Ninguém precisa fingir que está bem para entrar; basta querer ser curado.',
    paraViverHoje: 'Lembrar, no ato penitencial da próxima Missa, uma falta concreta da semana.',
  },
  11: {
    titulo: 'De graça recebestes',
    texto:
      'São Mateus dá os nomes dos Doze, de Pedro a Judas, quando conta que Jesus os enviou (Mt 9,36–10,8). Apóstolo, em grego, quer dizer enviado. O nome da Missa lembra a mesma ideia: vem da despedida em latim, Ite, Missa est, e a Igreja ouve nele o envio dos fiéis, a missão (Catecismo, 1332). O que se recebeu de graça no altar sai pela porta com cada um.',
    paraViverHoje: 'Fazer um serviço sem cobrar nem lembrar depois, como quem passa adiante o que recebeu.',
  },
  12: {
    titulo: 'Não tenhais medo',
    texto:
      'Três vezes, em poucos versículos, Jesus diz aos discípulos que não tenham medo (Mt 10,26-33). Em 22 de outubro de 1978, São João Paulo II repetiu essas palavras na Missa que abriu o seu pontificado, e elas ficaram ligadas ao seu nome. A coragem pedida aqui é declarar-se por Cristo diante dos outros. Às vezes ela cabe num gesto pequeno, feito com naturalidade.',
    paraViverHoje: 'Fazer o sinal da cruz ao passar diante de uma Igreja, com calma e sem exibição.',
  },
  13: {
    titulo: 'Quem vos recebe',
    texto:
      'Receber um discípulo é receber o próprio Jesus, e o menor gesto de acolhida conta diante de Deus (Mt 10,37-42). São Bento, no século VI, pôs essa ideia na sua Regra: todo hóspede que chega ao mosteiro deve ser acolhido como Cristo. O mesmo vale para a pessoa que entra na Igreja pela primeira vez, não sabe onde sentar e olha em volta para ver o que os outros fazem.',
    paraViverHoje: 'Acolher, na próxima Missa, alguém que pareça novo: um lugar no banco, o folheto, um sorriso.',
  },
  14: {
    titulo: 'Um jugo suave',
    texto:
      'Jugo é a peça de madeira que une dois bois no trabalho; Jesus oferece o seu a quem está cansado (Mt 11,25-30). Uma oração antiga, que muitos padres ainda rezam ao vestir a casula, lembra esta passagem e pede a graça de carregar bem o jugo do Senhor. A casula é a veste larga que cobre as outras na Missa, e a tradição vê nela um sinal da caridade.',
    paraViverHoje: 'Rezar em silêncio pelo padre quando ele entrar para celebrar a próxima Missa.',
  },
  15: {
    titulo: 'O semeador',
    texto:
      'A mesma semente cai no caminho, nas pedras, nos espinhos e na terra boa, e o resultado depende de quem a recebe (Mt 13,1-23). Quando o Evangelho é anunciado na Missa, todos traçam com o polegar três cruzes pequenas, na testa, nos lábios e no peito. É um pedido para que a palavra entre no pensamento, passe pela boca e crie raiz no coração antes que os pássaros a levem.',
    paraViverHoje: 'Guardar uma frase do Evangelho deste domingo e contá-la a alguém até quarta-feira.',
    ilustracao: 'ramo',
  },
  16: {
    titulo: 'O trigo e o joio',
    texto:
      'Os empregados querem arrancar logo o joio, e o dono manda esperar, para não perder o trigo junto (Mt 13,24-43). Santo Agostinho recorria a esta parábola contra os que queriam uma Igreja só de puros. A Igreja é santa por causa de Cristo e traz pecadores no seu seio até o fim (Catecismo, 827). Saber disso ajuda quem chega e se decepciona com algum católico, ou consigo mesmo.',
    paraViverHoje: 'Segurar hoje um julgamento sobre alguém e, no lugar dele, rezar por essa pessoa.',
  },
  17: {
    titulo: 'O tesouro e a pérola',
    texto:
      'O homem que acha um tesouro no campo se desfaz do que tem cheio de alegria, sem lamentar o preço (Mt 13,44-52). Por volta do ano 270, no Egito, Santo Antão entrou na Igreja quando se lia outra passagem de São Mateus, o convite ao jovem rico. Deu os seus bens e foi viver para Deus, conta Santo Atanásio, e é lembrado como pai dos monges. Quem encontra algo maior solta o menor sem drama.',
    paraViverHoje: 'Escrever as três coisas que mais ocupam a semana e ver em que lugar Deus está.',
  },
  18: {
    titulo: 'Partiu os pães',
    texto:
      'Jesus toma os pães, ergue os olhos ao céu, abençoa, parte e entrega aos discípulos (Mt 14,13-21). São os gestos da Última Ceia, e são os da Missa: o pão é levado ao altar, abençoado na Oração Eucarística, partido e distribuído. "Fração do pão" foi um dos primeiros nomes da Eucaristia (At 2,42). E tudo começou com o pouco que os discípulos tinham à mão.',
    paraViverHoje: 'Olhar, na próxima Missa, para o momento em que o sacerdote parte a hóstia.',
    ilustracao: 'calice',
  },
  19: {
    titulo: 'Senhor, salva-me',
    texto:
      'Pedro repara no vento, tem medo, começa a afundar e só tem tempo de gritar "Senhor, salva-me!" (Mt 14,22-33). Orações assim, de uma frase só, chamam-se jaculatórias, do latim iaculum, dardo: são lançadas depressa e chegam longe. Santo Agostinho conta que os monges do Egito rezavam desse modo muitas vezes por dia. Jesus não esperou explicações; estendeu logo a mão.',
    paraViverHoje: 'Escolher uma jaculatória e dizê-la toda vez que vier uma preocupação.',
    oracao: 'Senhor, salvai-me!',
  },
  20: {
    titulo: 'Grande é a tua fé',
    texto:
      'Uma mãe estrangeira vai atrás de Jesus aos gritos: "Senhor, tem piedade de mim!" (Mt 15,21-28). Em grego, o pedido dela usa as mesmas palavras do Kyrie eleison, que a Missa canta sem traduzir ou diz em português, "Senhor, tende piedade de nós". Jesus parece recusar, ela insiste, e a filha fica curada. No começo de cada Missa a Igreja toma emprestada a voz dessa mulher.',
    paraViverHoje: 'Dizer o "Senhor, tende piedade" da próxima Missa por uma pessoa que precisa de ajuda.',
  },
  21: {
    titulo: 'Tu és Pedro',
    texto:
      'Simão recebe de Jesus um nome novo, que em aramaico era Cefas, rocha, e com ele a missão de ser alicerce da Igreja (Mt 16,13-20). O Papa, bispo de Roma, é o seu sucessor. Por isso, em toda Missa, durante a Oração Eucarística, o sacerdote diz o nome do Papa e o do bispo do lugar. É sinal de que aquela comunidade, por menor que seja, reza unida à Igreja inteira.',
    paraViverHoje: 'Prestar atenção ao nome do Papa e ao do bispo na próxima Missa e rezar por eles naquele instante.',
  },
  22: {
    titulo: 'Tome a sua cruz',
    texto:
      'Pedro tenta desviar Jesus da Paixão e ouve uma repreensão dura, ele que acabara de ser chamado de rocha (Mt 16,21-27). O caminho do Senhor passa pela cruz, e ela nos marca desde o começo: no Batismo das crianças, antes da água, o celebrante traça a cruz na testa delas e convida os pais e padrinhos a fazer o mesmo. Cada sinal da cruz lembra esse primeiro.',
    paraViverHoje: 'Traçar uma cruz na testa de um filho, neto ou afilhado, ou fazer bem devagar o próprio sinal da cruz.',
    ilustracao: 'cruz',
  },
  23: {
    titulo: 'Onde dois ou três',
    texto:
      'Antes de levar a público o erro de um irmão, Jesus manda procurá-lo em particular; e logo promete estar com os que rezam juntos, mesmo que sejam só dois (Mt 18,15-20). No Brasil, o povo confessa essa presença quando o padre diz "O Senhor esteja convosco" e todos respondem: "Ele está no meio de nós". O diálogo volta várias vezes na Missa, e vale pensar em quem está nos bancos ao redor.',
    paraViverHoje: 'Rezar com outra pessoa nesta semana, ainda que seja só um Pai-Nosso.',
  },
  24: {
    titulo: 'Setenta vezes sete',
    texto:
      'Um empregado é perdoado de uma dívida que nem em muitas vidas pagaria, e logo agarra pelo pescoço quem lhe devia uns cem dias de salário (Mt 18,21-35). No Pai-Nosso, rezado pouco antes da comunhão, há um pedido que nos compromete: sermos perdoados assim como perdoamos. Deixar de sentir a ofensa nem sempre depende de nós. Entregá-la a Deus e não cobrar mais, sim.',
    paraViverHoje: 'Perdoar uma dívida pequena: uma resposta atravessada, um atraso, um esquecimento.',
  },
  25: {
    titulo: 'A última hora',
    texto:
      'O patrão contrata gente ao amanhecer, ao meio-dia e ainda às cinco da tarde, e paga a todos a mesma diária (Mt 20,1-16a). Quem chegou tarde à fé costuma se reconhecer nos últimos. Uma homilia atribuída a São João Crisóstomo, lida na Páscoa pelas Igrejas de rito bizantino, diz a eles que entrem sem medo: o Senhor acolhe o último como o primeiro.',
    paraViverHoje: 'Agradecer a Deus o dia em que foi chamado, sem se comparar com quem começou antes.',
  },
  26: {
    titulo: 'Hoje, na vinha',
    texto:
      'Um filho recusa e acaba indo trabalhar; o outro promete e não aparece (Mt 21,28-32). A segunda leitura, na forma completa, mostra um terceiro Filho: Cristo, que se humilhou e foi obediente até a morte de cruz (Fl 2,6-11). Nesse hino se lê que todo joelho se dobre diante do nome de Jesus. A genuflexão, feita com calma, é um sim dito com o corpo.',
    paraViverHoje: 'Atender hoje, logo e sem resmungar, o primeiro pedido que fizerem em casa.',
  },
  27: {
    titulo: 'A pedra angular',
    texto:
      'Os vinhateiros matam o filho do dono, e Jesus completa com um salmo sobre a pedra jogada fora que acaba sustentando a construção (Mt 21,33-43). Na Igreja, essa pedra tem um sinal visível, o altar, que representa Cristo (Catecismo, 1383). Por isso o sacerdote o beija ao chegar e antes de sair, pode incensá-lo, e quem passa diante dele se inclina.',
    paraViverHoje: 'Fazer uma inclinação atenta ao passar diante do altar, lembrando quem ele representa.',
  },
  28: {
    titulo: 'A veste nupcial',
    texto:
      'O rei manda chamar quem estiver nas encruzilhadas, e a sala se enche, mas um convidado entrou sem o traje da festa (Mt 22,1-14). No Batismo se recebe uma veste branca, sinal de que a pessoa se revestiu de Cristo (Catecismo, 1243). A mesma cor volta na alva, a túnica que o padre usa por baixo da casula. O convite é para todos, e pede que se chegue disposto a mudar.',
    paraViverHoje: 'Separar de véspera uma roupa digna para o domingo, como quem vai a uma festa.',
  },
  29: {
    titulo: 'A imagem na moeda',
    texto:
      'Na moeda do imposto está o rosto do imperador, e Jesus pergunta de quem é a imagem (Mt 22,15-21). Escritores cristãos antigos, como Tertuliano, completaram o raciocínio: a moeda traz a imagem de César, e a pessoa traz a de Deus. O cristão paga impostos, vota, cumpre as leis justas e reza pelos governantes, intenção que costuma aparecer na oração dos fiéis.',
    paraViverHoje: 'Rezar por um governante de quem se discorda, dizendo a Deus o nome dele.',
  },
  30: {
    titulo: 'O maior mandamento',
    texto:
      'Perguntam a Jesus por um mandamento, e Ele responde com dois, que não se separam (Mt 22,34-40). Os Dez Mandamentos cabem inteiros nessa resposta: os três primeiros se referem mais ao amor de Deus, e os outros sete, ao amor do próximo (Catecismo, 2067). Quem se perde na lista pode voltar sempre a duas perguntas: amei a Deus? Amei quem estava perto de mim?',
    paraViverHoje: 'Recitar de cor os Dez Mandamentos e, se faltar algum, aprendê-lo de novo.',
  },
  31: {
    titulo: 'Um só é o Mestre',
    texto:
      'Jesus critica quem busca títulos e lugares de honra, e chega a dizer que a ninguém se chame pai sobre a terra (Mt 23,1-12). Mesmo assim dizemos padre, palavra que significa pai, e São Paulo já falava desse modo: pelo Evangelho, tinha gerado os coríntios na fé (1Cor 4,15). O alvo de Jesus é a vaidade, porque toda paternidade, na família e na Igreja, vem do Pai do céu.',
    paraViverHoje: 'Agradecer a alguém que foi pai ou mãe na fé: um padre, uma catequista, uma avó.',
  },
  32: {
    titulo: 'As virgens prudentes',
    texto:
      'À meia-noite ouve-se o grito de que o noivo chegou, e só cinco das dez jovens têm óleo para a lâmpada (Mt 25,1-13). No Batismo, ao entregar a vela acesa, a Igreja reza para que o batizado persevere na fé e possa ir ao encontro do Senhor quando Ele vier, com todos os santos. Esse óleo se junta aos poucos, em cada dia de oração, e ninguém consegue emprestá-lo na última hora.',
    paraViverHoje: 'Acender uma vela em casa ao anoitecer e rezar um minuto à luz dela.',
    ilustracao: 'vela',
  },
  33: {
    titulo: 'Os talentos',
    texto:
      'Talento era uma medida de peso, e um só talento de prata valia muitos anos de salário de um trabalhador (Mt 25,14-30). Foi por causa desta parábola que a palavra passou a significar dom, capacidade. Mesmo o servo que recebeu um único talento recebeu muito, e o enterrou por medo do patrão. Quem conhece a bondade de Deus arrisca mais.',
    paraViverHoje: 'Oferecer à paróquia uma habilidade própria: cantar, cozinhar, consertar, ensinar.',
  },
}
