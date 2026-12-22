import type { CardContent } from '../types'

export const EASTER_OCTAVE: Readonly<Record<number, CardContent>> = {
  1: {
    titulo: 'Não tenhais medo',
    texto:
      'As mulheres correm do túmulo com medo e grande alegria, e Jesus vem ao encontro delas: "Não tenhais medo" (Mt 28,8-15). Estamos na Oitava da Páscoa, oito dias celebrados como um só, todos com grau de solenidade. Por isso o Glória é cantado cada dia, e a despedida da Missa leva um duplo Aleluia, que o povo repete na resposta.',
    paraViverHoje: 'Telefonar a quem não foi visto no domingo e desejar-lhe feliz Páscoa: a festa ainda é hoje.',
  },
  2: {
    titulo: 'Chamada pelo nome',
    texto:
      'Maria Madalena chora junto ao túmulo e toma Jesus pelo jardineiro, até que Ele a chama: "Maria!" (Jo 20,11-18). Enviada a dar a notícia, ficou conhecida como apóstola dos apóstolos. A sequência Victimae paschali, canto antigo que pode ser entoado antes do Evangelho durante a Oitava, pergunta a ela: "Dize-nos, Maria, o que viste no caminho?".',
    paraViverHoje: 'Escutar o canto Victimae paschali laudes acompanhando a tradução.',
  },
  3: {
    titulo: 'No caminho de Emaús',
    texto:
      'Dois discípulos voltam tristes para Emaús. Um desconhecido caminha com eles, explica as Escrituras e, à mesa, parte o pão: então o reconhecem (Lc 24,13-35). A Missa tem esse mesmo desenho: a mesa da Palavra e a mesa da Eucaristia. "Fração do pão" é um dos nomes mais antigos que os cristãos deram a ela.',
    paraViverHoje: 'Contar a Jesus, como os dois do caminho, aquilo que anda pesando, e depois ouvir o Evangelho.',
    ilustracao: 'calice',
  },
  4: {
    titulo: 'A paz esteja convosco',
    texto:
      'Jesus aparece no meio dos discípulos, saúda-os com a paz, mostra as mãos e os pés e come peixe assado diante deles, que mal acreditam de tanta alegria (Lc 24,35-48). O Regina Caeli leva essa alegria à Mãe: "Rainha do céu, alegrai-vos, aleluia". Reza-se de pé, no lugar do Angelus, até Pentecostes, como Bento XIV prescreveu em 1742.',
    paraViverHoje: 'Rezar o Regina Caeli ao meio-dia, de pé, com quem estiver por perto.',
  },
  5: {
    titulo: 'É o Senhor!',
    texto:
      'Depois de uma noite sem pescar nada, os discípulos lançam a rede à palavra de um homem na praia e a tiram cheia: 153 peixes. "É o Senhor!", diz o discípulo amado, e na margem já há brasas, peixe e pão (Jo 21,1-14). Como os dias da Oitava têm grau de solenidade, nesta sexta-feira não se pede abstinência: é dia de mesa posta.',
    paraViverHoje: 'Preparar uma refeição para alguém, como Jesus preparou na praia.',
  },
  6: {
    titulo: 'Ide pelo mundo inteiro',
    texto:
      'Os onze custam a acreditar em quem viu Jesus vivo; Ele os repreende e, mesmo assim, os envia ao mundo inteiro (Mc 16,9-15). Na Igreja antiga, quem tinha sido batizado na Vigília usava a veste branca durante toda esta semana e a depunha hoje. Eram os neófitos, palavra grega que quer dizer recém-plantados.',
    paraViverHoje: 'Procurar a veste, a vela ou uma foto do próprio Batismo e agradecer por esse dia.',
  },
}

export const EASTER_SUNDAYS: Readonly<Record<number, CardContent>> = {
  3: {
    titulo: 'À mesa com o Ressuscitado',
    texto:
      'Neste domingo o Ressuscitado aparece sempre à mesa: parte o pão em Emaús, come peixe diante dos apóstolos ou prepara a refeição à beira do lago, conforme o ano. Os discípulos comeram e beberam com Ele, vivo de verdade. Domingo vem do latim e quer dizer dia do Senhor: por isso é nesse dia que a comunidade se reúne em volta do altar.',
    paraViverHoje: 'Fazer do almoço uma refeição sem telas, começada com uma oração.',
    ilustracao: 'calice',
  },
  4: {
    titulo: 'O Bom Pastor',
    texto:
      'Nos três ciclos o Evangelho vem do capítulo 10 de São João: Jesus é o pastor que conhece as ovelhas e dá a vida por elas. Nas catacumbas de Roma, os cristãos dos primeiros séculos já pintavam um pastor com a ovelha aos ombros. Desde 1964, o domingo do Bom Pastor é também o Dia Mundial de Oração pelas Vocações.',
    paraViverHoje: 'Rezar pelo padre da paróquia, dizendo o nome dele, e por um jovem que pense na vocação.',
  },
  5: {
    titulo: 'Palavras de despedida',
    texto:
      'Hoje o Evangelho vem do discurso de Jesus na última ceia: o caminho, a verdade e a vida; a videira e os ramos; ou o mandamento novo, conforme o ano. São palavras da véspera da Paixão, que a Igreja relê à luz da Ressurreição enquanto se aproxima o dia da Ascensão. Quem as ouviu com medo passa a entendê-las com alegria.',
    paraViverHoje: 'Começar em São João, no capítulo 13, e ler um por dia: na quinta-feira se chega ao 17.',
  },
  6: {
    titulo: 'Guardar a sua palavra',
    texto:
      'Quem ama Jesus guarda o que Ele mandou: a frase, com pequenas diferenças, está no Evangelho dos três ciclos, tirado da última ceia. Nos anos A e C, Ele promete ainda o Espírito Santo, o Defensor. O Batismo já dá esse Espírito; a Crisma, com a unção do óleo perfumado, aumenta em nós os seus dons e prolonga a graça de Pentecostes.',
    paraViverHoje: 'Perguntar na paróquia sobre a Crisma, se ainda não a recebeu, ou rezar por quem vai recebê-la.',
    ilustracao: 'pomba',
  },
}

export const EASTER_WEEKDAYS: Readonly<Record<string, CardContent>> = {
  '2-1': {
    titulo: 'Nascer do alto',
    texto:
      'Nicodemos procura Jesus de noite e ouve que é preciso nascer "da água e do Espírito" (Jo 3,1-8). A Igreja sempre leu aí o Batismo. Aos domingos, sobretudo no Tempo Pascal, o ato penitencial pode dar lugar à aspersão do povo com água benta, que lembra esse nascimento. O Batismo se recebe uma só vez, e a graça dele se renova.',
    paraViverHoje: 'Descobrir a data do próprio Batismo e anotá-la para festejá-la todos os anos.',
  },
  '2-2': {
    titulo: 'O vento sopra',
    texto:
      'O vento sopra onde quer, diz Jesus a Nicodemos, e assim é quem nasce do Espírito (Jo 3,7-15). Esse sopro move os Atos dos Apóstolos, que em todo o Tempo Pascal ocupam a primeira leitura, no lugar do Antigo Testamento. O trecho de hoje mostra a primeira comunidade, que tinha um só coração e punha os bens em comum (At 4,32-37).',
    paraViverHoje: 'Começar a leitura dos Atos dos Apóstolos, um capítulo por dia: são vinte e oito.',
  },
  '2-3': {
    titulo: 'Deus amou o mundo',
    texto:
      'Deus amou tanto o mundo que deu o seu Filho único; com Ele, a luz veio ao mundo (Jo 3,16-21). O círio pascal, aceso nas celebrações até Pentecostes, é sinal dessa luz. Costuma trazer uma cruz, as letras alfa e ômega, primeira e última do alfabeto grego, os algarismos do ano e cinco grãos de incenso, que lembram as chagas de Cristo.',
    paraViverHoje: 'Observar de perto o círio da paróquia, na próxima Missa, e encontrar nele esses sinais.',
    ilustracao: 'vela',
  },
  '2-4': {
    titulo: 'Aquele que vem do alto',
    texto:
      'Quem aceita o testemunho daquele que vem do céu atesta que Deus é verdadeiro (Jo 3,31-36). Fazemos isso com uma palavra pequena: amém. Em hebraico, ela tem a mesma raiz de crer e indica o que é firme, digno de confiança. Ao dizê-la no fim das orações da Missa, a assembleia faz sua a prece que o sacerdote rezou em nome de todos.',
    paraViverHoje: 'Dizer cada amém de hoje com atenção, como quem assina o próprio nome.',
  },
  '2-5': {
    titulo: 'Cinco pães de cevada',
    texto:
      'Um menino tem cinco pães de cevada e dois peixes; com isso Jesus alimenta a multidão e manda recolher as sobras, "para que nada se perca" (Jo 6,1-15). A Igreja tem o mesmo cuidado com a Eucaristia: depois da comunhão, as hóstias consagradas que restam são guardadas no sacrário, e a patena e o cálice são purificados com atenção.',
    paraViverHoje: 'Aproveitar o que sobrou na geladeira em vez de jogar fora, e repartir o que for demais.',
  },
  '2-6': {
    titulo: 'Sou eu, não temais',
    texto:
      'De noite, com vento forte e mar agitado, os discípulos veem Jesus caminhar sobre as águas: "Sou eu, não temais" (Jo 6,16-21). Os cristãos cedo viram no barco dos apóstolos uma imagem da Igreja. A parte do templo onde o povo fica durante a Missa se chama até hoje nave, do latim navis, que quer dizer navio.',
    paraViverHoje: 'Dizer a Jesus, com todas as letras, um medo de agora, e repetir a resposta dele.',
  },
  '3-1': {
    titulo: 'O alimento que permanece',
    texto:
      'A multidão que comeu os pães procura Jesus, e Ele a convida a buscar o alimento que permanece para a vida eterna (Jo 6,22-29). Começa aqui o discurso do Pão da Vida, lido até sábado. É boa ocasião para lembrar o jejum eucarístico: antes de comungar, passa-se ao menos uma hora sem comer nem beber, exceto água e remédios.',
    paraViverHoje: 'Guardar a hora de jejum antes da próxima comunhão, pensando em quem se vai receber.',
  },
  '3-2': {
    titulo: 'O pão da vida',
    texto:
      'Pedem a Jesus um sinal como o maná que os antepassados comeram no deserto, e Ele responde: "Eu sou o pão da vida" (Jo 6,30-35). No rito romano, o pão da Missa é feito só de trigo e água, sem fermento, como o da Páscoa judaica. A palavra hóstia vem do latim e designava a vítima oferecida em sacrifício.',
    paraViverHoje: 'Agradecer o pão na mesa do café e pedir por quem hoje não o tem.',
    ilustracao: 'calice',
  },
  '3-3': {
    titulo: 'Que nenhum se perca',
    texto:
      'Jesus promete não rejeitar quem vem a Ele e não perder nenhum dos que o Pai lhe deu, mas ressuscitá-los no último dia (Jo 6,35-40). Confiada nessa promessa, a Igreja reza pelos falecidos em toda Missa, dentro da Oração Eucarística. Também se pode pedir na paróquia que uma Missa seja oferecida por alguém que morreu.',
    paraViverHoje: 'Rezar por um falecido da família, dizendo o nome dele, e pedir uma Missa por ele.',
  },
  '3-4': {
    titulo: 'O pão vivo',
    texto:
      '"O pão que eu darei é a minha carne para a vida do mundo" (Jo 6,44-51). Na comunhão, o ministro apresenta a hóstia e diz "O Corpo de Cristo"; a resposta, amém, é um ato de fé nessa palavra. No Brasil, pode-se comungar na boca ou na mão. Quem recebe na mão comunga ali mesmo, diante do ministro, antes de voltar ao lugar.',
    paraViverHoje: 'Fazer uma comunhão espiritual: dizer a Jesus, com palavras simples, o desejo de recebê-lo.',
    ilustracao: 'calice',
  },
  '3-5': {
    titulo: 'Verdadeira comida',
    texto:
      'Os ouvintes discutem: como pode Ele dar a sua carne a comer? Jesus não suaviza a frase: a sua carne é verdadeira comida, e o seu sangue, verdadeira bebida (Jo 6,52-59). A Igreja crê que Ele está realmente presente na Eucaristia, também na que se guarda no sacrário. Uma lâmpada acesa indica essa presença, e quem chega ali se ajoelha.',
    paraViverHoje: 'Fazer a genuflexão diante do sacrário sem pressa, com o joelho direito até o chão.',
    ilustracao: 'vela',
  },
  '3-6': {
    titulo: 'A quem iremos?',
    texto:
      'Muitos discípulos acham dura a palavra sobre o Pão da Vida e vão embora. Jesus pergunta aos Doze se também querem partir, e Pedro responde: "Senhor, a quem iremos? Tu tens palavras de vida eterna" (Jo 6,60-69). Quando respondemos "Glória a vós, Senhor" ao fim do Evangelho, fazemos nossa a confiança de Pedro, mesmo sem entender tudo.',
    paraViverHoje: 'Escrever uma dúvida de fé e levá-la ao padre ou ao catequista, sem vergonha.',
  },
  '4-1': {
    titulo: 'A porta das ovelhas',
    texto:
      '"Eu sou a porta", diz Jesus: quem entra por Ele encontra pastagem e vida em abundância (Jo 10,1-10). No ano A, quando esse trecho já foi lido no domingo, lê-se a continuação, sobre o pastor que dá a vida (Jo 10,11-18). A porta santa das basílicas de Roma, aberta nos jubileus, vem dessa imagem: atravessá-la é querer passar por Cristo.',
    paraViverHoje: 'Parar um instante à porta da Igreja, na próxima Missa, e entrar como quem entra por Cristo.',
  },
  '4-2': {
    titulo: 'Ninguém as arrebatará',
    texto:
      'No templo, Jesus diz que as suas ovelhas ouvem a sua voz e que ninguém as arrebatará da sua mão (Jo 10,22-30). Em Antioquia, conta a primeira leitura, os discípulos receberam pela primeira vez o nome de cristãos (At 11,19-26). Cristo quer dizer ungido, e no Batismo das crianças há uma unção com o crisma no alto da cabeça.',
    paraViverHoje: 'Fazer o sinal da cruz antes de comer, com calma, também fora de casa.',
  },
  '4-3': {
    titulo: 'Eu vim como luz',
    texto:
      'Jesus diz que veio ao mundo como luz, para que quem crê nele não fique nas trevas (Jo 12,44-50). No Batismo, uma vela é acesa no círio pascal e entregue ao batizado, ou aos pais e padrinhos, para que a fé se conserve viva. Nas exéquias, o círio pode arder junto ao corpo: a mesma luz acompanha o cristão do começo ao fim.',
    paraViverHoje: 'Acender uma vela em casa esta noite e rezar pelos padrinhos e pelos afilhados.',
    ilustracao: 'vela',
  },
  '4-4': {
    titulo: 'Quem recebe o enviado',
    texto:
      'Depois de lavar os pés dos discípulos, Jesus lembra que o servo não é maior que o seu senhor e que receber o seu enviado é receber a Ele mesmo (Jo 13,16-20). Apóstolo quer dizer enviado. Os bispos são os sucessores dos apóstolos; por isso, em toda Missa, a Oração Eucarística diz o nome do Papa e o do bispo do lugar.',
    paraViverHoje: 'Aprender o nome do bispo da diocese, se ainda não o souber, e rezar por ele.',
  },
  '4-5': {
    titulo: 'Muitas moradas',
    texto:
      'Na casa do Pai há muitas moradas, diz Jesus, e a Tomé, que não sabe como chegar, responde: "Eu sou o Caminho, a Verdade e a Vida" (Jo 14,1-6). Nos Atos, a fé dos primeiros cristãos é chamada simplesmente de Caminho (At 9,2). A comunhão dada a quem está para morrer tem nome de viagem: viático, a provisão para a estrada.',
    paraViverHoje: 'Consolar alguém de luto, com uma visita ou uma carta curta.',
  },
  '4-6': {
    titulo: 'Quem me viu',
    texto:
      'Filipe pede para ver o Pai, e Jesus responde: "Quem me viu, viu o Pai". Promete ainda atender o que for pedido em seu nome (Jo 14,7-14). No fim da Oração Eucarística, o sacerdote ergue a hóstia e o cálice e reza "Por Cristo, com Cristo, e em Cristo". O amém do povo nessa hora costuma ser chamado de grande amém.',
    paraViverHoje: 'Terminar os pedidos de hoje com as palavras "por Cristo, nosso Senhor".',
  },
  '5-1': {
    titulo: 'Faremos nele morada',
    texto:
      'Quem ama Jesus guarda a sua palavra, e o Pai e o Filho vêm morar nele; o Espírito Santo ensinará tudo e recordará o que Ele disse (Jo 14,21-26). Muitos santos fizeram dessa promessa um modo simples de rezar: recolher-se por um instante, em qualquer lugar, lembrando que Deus habita na alma de quem vive na sua graça.',
    paraViverHoje: 'Parar três vezes durante o dia, por alguns segundos, para lembrar que Deus está presente.',
  },
  '5-2': {
    titulo: 'A minha paz vos dou',
    texto:
      '"Deixo-vos a paz, a minha paz vos dou" (Jo 14,27-31). Na Missa, depois do Pai-Nosso, o sacerdote repete essas palavras numa oração dirigida ao próprio Jesus, e pede que Ele olhe a fé da sua Igreja, e não os nossos pecados. Quem as disse pela primeira vez estava na véspera da Cruz: a paz de Cristo cabe também nos dias difíceis.',
    paraViverHoje: 'Levar paz a uma conversa tensa: baixar a voz, ouvir até o fim, não revidar.',
  },
  '5-3': {
    titulo: 'A videira e os ramos',
    texto:
      '"Eu sou a videira, vós sois os ramos; sem mim nada podeis fazer" (Jo 15,1-8). O ramo vive da seiva que vem do tronco, e o agricultor o poda para que dê mais fruto. A Igreja chama de graça essa vida de Deus em nós: recebida no Batismo, alimentada na Eucaristia e devolvida na confissão a quem a perdeu.',
    paraViverHoje: 'Oferecer a Deus o trabalho antes de começá-lo, com uma frase curta.',
    oracoes: [{ prayerId: 'oferecimento-do-dia', motivo: 'Sugestão: unir a Cristo, a videira, tudo o que o dia trouxer.' }],
    ilustracao: 'ramo',
  },
  '5-4': {
    titulo: 'A alegria completa',
    texto:
      'Jesus pede aos seus que permaneçam no seu amor, para que tenham a alegria completa (Jo 15,9-11). Na primeira leitura, os apóstolos se reúnem em Jerusalém para decidir se os pagãos convertidos devem seguir a Lei de Moisés (At 15,7-21). Os concílios da Igreja seguem esse exemplo; o mais recente é o Vaticano II, de 1962 a 1965.',
    paraViverHoje: 'Contar a alguém uma alegria recebida de Deus nesta semana.',
  },
  '5-5': {
    titulo: 'Eu vos chamo amigos',
    texto:
      'Jesus já não chama os discípulos de servos, mas de amigos, e lembra que foi Ele quem os escolheu primeiro (Jo 15,12-17). Santa Teresa de Jesus explicava a oração com essa palavra: tratar de amizade com Aquele que sabemos que nos ama. Como em toda amizade, a eloquência conta pouco, e o tempo passado junto conta muito.',
    paraViverHoje: 'Conversar com Jesus por cinco minutos, como se fala com um amigo.',
  },
  '5-6': {
    titulo: 'Escolhidos do mundo',
    texto:
      'Jesus avisa os discípulos: se o perseguiram, também os perseguirão (Jo 15,18-21). A Igreja guardou com carinho a memória dos que passaram por isso. Vem dos primeiros séculos o costume de celebrar a Eucaristia junto aos túmulos dos mártires, e ainda hoje se podem pôr relíquias de santos sob o altar quando ele é dedicado.',
    paraViverHoje: 'Rezar pelos cristãos que hoje correm perigo por ir à Missa.',
    ilustracao: 'palma',
  },
  '6-1': {
    titulo: 'Vós dareis testemunho',
    texto:
      'O Espírito da verdade dará testemunho de Jesus, e os discípulos também, mesmo expulsos e ameaçados (Jo 15,26-16,4). Mártir, em grego, quer dizer testemunha. Quase sempre o testemunho é discreto: na primeira leitura, Lídia, vendedora de púrpura, ouve Paulo, é batizada com a família e hospeda os missionários (At 16,11-15).',
    paraViverHoje: 'Abrir a casa a alguém, como Lídia: um café, uma conversa, um lugar à mesa.',
  },
  '6-2': {
    titulo: 'O Defensor virá',
    texto:
      'Os discípulos estão tristes com a partida, e Jesus diz que é melhor assim: se Ele não for, o Paráclito não virá (Jo 16,5-11). A palavra é grega e indica quem é chamado para ficar ao lado de alguém, como um advogado no tribunal; por isso se traduz por Defensor ou Consolador. É um dos nomes do Espírito Santo no hino Veni Creator.',
    paraViverHoje: 'Ficar ao lado de alguém que atravessa um problema, mesmo sem ter a solução.',
    ilustracao: 'pomba',
  },
  '6-3': {
    titulo: 'A verdade plena',
    texto:
      'Jesus ainda tem muito a dizer, mas os discípulos não podem suportar agora; o Espírito os conduzirá à verdade plena (Jo 16,12-15). O Catecismo da Igreja Católica, promulgado em 1992 por São João Paulo II, reúne a fé recebida dos apóstolos em quatro partes: o que se crê, o que se celebra, como se vive e como se reza.',
    paraViverHoje: 'Procurar no Catecismo um assunto que desperte curiosidade e ler um só parágrafo.',
  },
  '6-4': {
    titulo: 'Um pouco de tempo',
    texto:
      '"Um pouco de tempo, e não me vereis; outro pouco, e me vereis de novo" (Jo 16,16-20). Hoje é o quadragésimo dia da Páscoa, a data em que, segundo os Atos, o Senhor subiu ao céu (At 1,3-11). Em alguns países a Ascensão é celebrada nesta quinta-feira; no Brasil, passa para o próximo domingo, para que mais fiéis possam participar.',
    paraViverHoje: 'Olhar para o céu por um momento, ao entardecer, e pedir: ficai conosco, Senhor.',
  },
  '6-5': {
    titulo: 'A tristeza em alegria',
    texto:
      'A mulher que dá à luz sofre, mas depois se esquece da dor pela alegria do filho; assim será com os discípulos (Jo 16,20-23). Aleluia vem do hebraico e quer dizer "louvai o Senhor". Calada na Quaresma, a palavra voltou na Vigília e agora se repete. Santo Agostinho aconselhava cantá-la como fazem os viajantes: "Canta e caminha".',
    paraViverHoje: 'Começar a novena ao Espírito Santo: de hoje à véspera de Pentecostes são nove dias.',
  },
  '6-6': {
    titulo: 'Pedi em meu nome',
    texto:
      'Até agora os discípulos nada pediram em nome de Jesus; Ele os anima a pedir, para que a alegria deles seja completa (Jo 16,23-28). Na Missa, quando o sacerdote diz "Oremos", há um breve silêncio: é a hora de cada um apresentar o seu pedido. A oração que vem depois se chama coleta, porque recolhe todos eles e os leva ao Pai.',
    paraViverHoje: 'Escolher já a intenção da Missa de amanhã, para apresentá-la no silêncio do "Oremos".',
  },
  '7-1': {
    titulo: 'Eu venci o mundo',
    texto:
      '"No mundo tereis aflições, mas coragem: eu venci o mundo" (Jo 16,29-33). Depois da Ascensão, os apóstolos ficaram reunidos em oração com Maria, a Mãe de Jesus, à espera do Espírito Santo (At 1,14). A Igreja vive estes dias do mesmo modo, até domingo. Dessa espera no Cenáculo nasceu a novena de Pentecostes.',
    paraViverHoje: 'Rezar com Maria uma dezena do terço, pedindo o Espírito Santo para a própria família.',
    ilustracao: 'pomba',
  },
  '7-2': {
    titulo: 'Pai, chegou a hora',
    texto:
      'Jesus ergue os olhos ao céu e reza: "Pai, chegou a hora" (Jo 17,1-11). O capítulo inteiro é chamado de oração sacerdotal, porque Ele intercede pelos seus antes de se oferecer. Quando o sacerdote reza na Missa com os braços abertos e as mãos erguidas, repete um gesto muito antigo, que aparece já nas pinturas das catacumbas.',
    paraViverHoje: 'Ler em voz alta o capítulo 17 de São João, pondo-se entre aqueles por quem Jesus reza.',
  },
  '7-3': {
    titulo: 'Guarda-os em teu nome',
    texto:
      'Jesus pede ao Pai que guarde os discípulos do mal e os consagre na verdade, sem tirá-los do mundo (Jo 17,11-19). Para viver assim, o Espírito Santo concede sete dons: sabedoria, entendimento, conselho, fortaleza, ciência, piedade e temor de Deus. A lista vem de Isaías (Is 11,2-3), e a Igreja os pede para cada crismando.',
    paraViverHoje: 'Escolher o dom que mais faz falta agora e pedi-lo cada dia até Pentecostes.',
    ilustracao: 'pomba',
  },
  '7-4': {
    titulo: 'Que todos sejam um',
    texto:
      '"Que todos sejam um", pede Jesus, e reza também por aqueles que haveriam de crer pela palavra dos apóstolos, ou seja, por nós (Jo 17,20-26). No Brasil, a Semana de Oração pela Unidade dos Cristãos é celebrada nestes dias, entre a Ascensão e Pentecostes. No hemisfério norte, ela costuma ser em janeiro.',
    paraViverHoje: 'Rezar um Pai-Nosso pela unidade, lembrando um parente ou amigo de outra comunidade cristã.',
  },
  '7-5': {
    titulo: 'Tu me amas?',
    texto:
      'Pedro tinha negado três vezes; três vezes Jesus lhe pergunta se o ama e lhe confia as ovelhas (Jo 21,15-19). Depois anuncia com que morte ele daria glória a Deus. Segundo a tradição, Pedro foi crucificado em Roma, e a Basílica de São Pedro se ergue sobre o lugar venerado como o seu túmulo. O Papa é o seu sucessor.',
    paraViverHoje: 'Responder a Jesus com as palavras de Pedro: Senhor, tu sabes que eu te amo.',
  },
  '7-6': {
    titulo: 'O discípulo amado',
    texto:
      'São João encerra o Evangelho dizendo que não caberiam no mundo os livros sobre tudo o que Jesus fez (Jo 21,20-25). Termina hoje também a leitura dos Atos, com Paulo pregando em Roma. Ao entardecer começa Pentecostes, que tem Missa de vigília própria. Depois do domingo, o círio pascal é guardado junto à pia batismal.',
    paraViverHoje: 'Participar da vigília de Pentecostes ou, em casa, terminar a novena ao Espírito Santo.',
    oracoes: [
      { prayerId: 'novena-espirito-santo', motivo: 'Hoje é o último dia da novena.' },
      { prayerId: 'vinde-espirito-santo', motivo: 'Para rezar em casa na véspera de Pentecostes.' },
    ],
    ilustracao: 'pomba',
  },
}
