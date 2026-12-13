import type { MassPart } from '../missal/types'

// Ordinário da Missa no Missal Romano de 1962. As posturas seguem o costume mais
// comum na Missa rezada; a tela avisa que elas variam e que se segue a comunidade.

const PE_DO_ALTAR = 'Orações ao pé do altar'
const CATECUMENOS = 'Missa dos catecúmenos'
const OFERTORIO = 'Ofertório'
const CANON = 'Cânon'
const COMUNHAO = 'Comunhão'
const FINAIS = 'Ritos finais'

export const TRIDENTINE_PARTS: readonly MassPart[] = [
  {
    id: 'tr-entrada',
    rito: PE_DO_ALTAR,
    nome: 'Entrada do sacerdote',
    postura: 'de pé',
    oQueAcontece:
      'Todos se levantam quando o sacerdote entra, de casula e com o cálice coberto nas mãos, precedido do coroinha. Ele sobe ao altar, prepara o cálice e o missal, desce os degraus, faz a genuflexão e se volta para o altar. Daí em diante celebra voltado para o oriente, isto é, para o mesmo lado que o povo: todos olham juntos para Deus. Quando ele começa as orações, todos se ajoelham.',
  },
  {
    id: 'tr-iudica',
    rito: PE_DO_ALTAR,
    nome: 'Salmo 42 (Iudica me)',
    postura: 'de joelhos',
    oQueAcontece:
      'Ao pé do altar, o sacerdote faz o sinal da cruz e reza, alternando com o coroinha, o Salmo 42: "Fazei-me justiça, ó Deus". A antífona repetida, "Subirei ao altar de Deus", lembra que ele vai subir ao Calvário. O salmo é omitido no Tempo da Paixão e nas Missas de defuntos.',
    resposta: 'Introibo ad altare Dei. — Ad Deum qui laetificat iuventutem meam. (Subirei ao altar de Deus. — Ao Deus que alegra a minha juventude.)',
  },
  {
    id: 'tr-confiteor',
    rito: PE_DO_ALTAR,
    nome: 'Confiteor',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote, profundamente inclinado, confessa-se pecador diante de Deus, da Virgem Maria, dos santos e dos fiéis, batendo três vezes no peito. Depois o coroinha, em nome de todos, faz a mesma confissão, e o sacerdote pede o perdão para todos. É o primeiro grande gesto de humildade da Missa.',
    resposta: 'Misereatur tui omnipotens Deus, et dimissis peccatis tuis, perducat te ad vitam aeternam. — Amen. (Deus todo-poderoso tenha misericórdia de ti, perdoe os teus pecados e te conduza à vida eterna. — Amém.)',
  },
  {
    id: 'tr-aufer',
    rito: PE_DO_ALTAR,
    nome: 'Subida ao altar (Aufer a nobis)',
    postura: 'de joelhos',
    oQueAcontece:
      'Rezando em voz baixa que Deus tire os pecados para que possa entrar no Santo dos Santos com a alma pura, o sacerdote sobe os degraus e beija o altar, no lugar onde estão as relíquias dos mártires.',
    resposta: 'Dominus vobiscum. — Et cum spiritu tuo. (O Senhor esteja convosco. — E com o teu espírito.)',
  },
  {
    id: 'tr-introito',
    rito: CATECUMENOS,
    nome: 'Intróito',
    postura: 'de joelhos',
    oQueAcontece:
      'No lado direito do altar, chamado lado da Epístola, o sacerdote lê a antífona de entrada do dia, com um versículo de salmo e o Glória ao Pai. Muitos domingos tomam o nome da primeira palavra do Intróito, como Gaudete e Laetare. A parte da Missa até o Credo se chamava Missa dos catecúmenos, porque os que se preparavam para o batismo podiam assisti-la.',
  },
  {
    id: 'tr-kyrie',
    rito: CATECUMENOS,
    nome: 'Kyrie',
    postura: 'de joelhos',
    oQueAcontece:
      'Nove invocações, três ao Pai, três ao Filho e três ao Espírito Santo, ditas alternadamente pelo sacerdote e pelo coroinha, ou cantadas pelo coro. O grego foi conservado desde os primeiros séculos.',
    resposta: 'Kyrie, eleison (três vezes). Christe, eleison (três vezes). Kyrie, eleison (três vezes).',
  },
  {
    id: 'tr-gloria',
    rito: CATECUMENOS,
    nome: 'Gloria in excelsis',
    postura: 'de joelhos',
    oQueAcontece:
      'O hino dos anjos em Belém, rezado nos domingos e festas fora do Advento e da Septuagésima até a Páscoa. O sacerdote inclina a cabeça para a cruz ao dizer o nome de Jesus. Na Missa cantada, o povo fica sentado enquanto o coro canta.',
  },
  {
    id: 'tr-coleta',
    rito: CATECUMENOS,
    nome: 'Coleta',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote saúda o povo, volta-se ao missal e reza a oração do dia, às vezes seguida de outras orações de comemoração. Termina pedindo tudo por Nosso Senhor Jesus Cristo.',
    resposta: 'Et cum spiritu tuo. — Amen.',
  },
  {
    id: 'tr-epistola',
    rito: CATECUMENOS,
    nome: 'Epístola',
    postura: 'sentado',
    oQueAcontece:
      'O sacerdote lê a primeira leitura, quase sempre de uma carta dos Apóstolos, em latim e voltado para o altar. Muitas comunidades repetem a leitura em português antes do sermão. Acompanhe no missal bilíngue ou no folheto.',
    resposta: 'Deo gratias. (Graças a Deus.)',
  },
  {
    id: 'tr-gradual',
    rito: CATECUMENOS,
    nome: 'Gradual e Aleluia',
    postura: 'sentado',
    oQueAcontece:
      'Versículos de salmo entre as leituras, cantados antigamente nos degraus (gradus) do ambão, daí o nome. Da Septuagésima até a Páscoa, o Aleluia dá lugar ao Trato, um canto mais longo e penitente.',
  },
  {
    id: 'tr-evangelho',
    rito: CATECUMENOS,
    nome: 'Evangelho',
    postura: 'de pé',
    oQueAcontece:
      'O coroinha leva o missal para o lado esquerdo do altar. O sacerdote reza inclinado o Munda cor meum, pedindo que Deus purifique os seus lábios como fez com o profeta Isaías, e lê o Evangelho. Todos se levantam e fazem com o polegar o pequeno sinal da cruz na testa, na boca e no peito.',
    resposta: 'Et cum spiritu tuo. — Gloria tibi, Domine. No fim: Laus tibi, Christe. (Glória a vós, Senhor. — Louvor a vós, ó Cristo.)',
  },
  {
    id: 'tr-sermao',
    rito: CATECUMENOS,
    nome: 'Sermão',
    postura: 'sentado',
    oQueAcontece:
      'Aos domingos o sacerdote vai ao púlpito, costuma ler a Epístola e o Evangelho em português e prega sobre eles. O sermão não faz parte do rito em si; é uma pausa na Missa para ensinar.',
  },
  {
    id: 'tr-credo',
    rito: CATECUMENOS,
    nome: 'Credo',
    postura: 'de pé',
    oQueAcontece:
      'O Símbolo Niceno-Constantinopolitano, rezado nos domingos e nas festas maiores. Nas palavras "Et incarnatus est de Spiritu Sancto ex Maria Virgine, et homo factus est" todos fazem a genuflexão: é o momento em que se adora o mistério da Encarnação. Na Missa cantada, o povo se ajoelha nesse versículo.',
  },
  {
    id: 'tr-ofertorio',
    rito: OFERTORIO,
    nome: 'Ofertório',
    postura: 'sentado',
    oQueAcontece:
      'Começa a Missa dos fiéis. O sacerdote lê a antífona do ofertório e oferece a hóstia na patena com a oração Suscipe, sancte Pater, "por meus inúmeros pecados, ofensas e negligências, e por todos os presentes". Põe vinho e uma gota de água no cálice, sinal da união de Cristo com a humanidade, e o oferece. Na Missa solene, o altar, o sacerdote e o povo são incensados.',
  },
  {
    id: 'tr-lavabo',
    rito: OFERTORIO,
    nome: 'Lavabo',
    postura: 'sentado',
    oQueAcontece:
      'O sacerdote lava as pontas dos dedos rezando o Salmo 25: "Lavarei as mãos entre os inocentes e andarei ao redor do vosso altar". O gesto pede a pureza com que se vai tocar o Corpo do Senhor.',
  },
  {
    id: 'tr-orate',
    rito: OFERTORIO,
    nome: 'Orate, fratres e Secreta',
    postura: 'sentado',
    oQueAcontece:
      'O sacerdote se volta para o povo: "Orai, irmãos, para que o meu e o vosso sacrifício seja aceito por Deus Pai todo-poderoso". Depois reza em silêncio a Secreta, oração própria do dia sobre as oferendas, e diz em voz alta só a conclusão. Em muitos lugares o povo já se ajoelha aqui.',
    resposta: 'Suscipiat Dominus sacrificium de manibus tuis, ad laudem et gloriam nominis sui, ad utilitatem quoque nostram, totiusque Ecclesiae suae sanctae. (Receba o Senhor de tuas mãos este sacrifício, para louvor e glória do seu nome, para nosso bem e de toda a sua santa Igreja.) — Per omnia saecula saeculorum. Amen.',
  },
  {
    id: 'tr-prefacio',
    rito: CANON,
    nome: 'Prefácio',
    postura: 'de joelhos',
    oQueAcontece:
      'Um diálogo antiquíssimo abre a grande oração de ação de graças. O prefácio muda conforme o tempo ou a festa e termina unindo a Igreja ao canto dos anjos.',
    resposta: 'Dominus vobiscum. — Et cum spiritu tuo. Sursum corda. — Habemus ad Dominum. Gratias agamus Domino Deo nostro. — Dignum et iustum est. (Corações ao alto. — O nosso coração está em Deus. Demos graças ao Senhor nosso Deus. — É digno e justo.)',
  },
  {
    id: 'tr-sanctus',
    rito: CANON,
    nome: 'Sanctus',
    postura: 'de joelhos',
    oQueAcontece:
      'O coroinha toca a sineta. "Santo, Santo, Santo é o Senhor Deus dos exércitos", o canto dos serafins que Isaías ouviu (Is 6,3), e o "Bendito o que vem em nome do Senhor" com que Jesus foi recebido em Jerusalém.',
  },
  {
    id: 'tr-canon',
    rito: CANON,
    nome: 'Cânon Romano em silêncio',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote reza o Cânon em voz baixa: Te igitur, a oração pela Igreja, pelo papa e pelo bispo; a lembrança dos vivos; a comunhão com a Virgem Maria, os Apóstolos e os mártires de Roma. O silêncio não exclui o povo: é a hora de unir-se, rezando, ao sacrifício que se oferece. No Hanc igitur, o sacerdote estende as mãos sobre as oferendas e toca-se a sineta.',
  },
  {
    id: 'tr-consagracao',
    rito: CANON,
    nome: 'Consagração',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote diz as palavras de Cristo, "Hoc est enim Corpus meum" e "Hic est enim calix Sanguinis mei", faz a genuflexão e eleva a Hóstia e depois o Cálice para serem adorados, enquanto a sineta toca. É costume olhar para a Hóstia elevada e dizer em silêncio "Meu Senhor e meu Deus" (Jo 20,28), prática recomendada por São Pio X. Depois, curvar a cabeça em adoração.',
  },
  {
    id: 'tr-depois-consagracao',
    rito: CANON,
    nome: 'Fim do Cânon',
    postura: 'de joelhos',
    oQueAcontece:
      'Seguem as orações que oferecem a Deus a Vítima pura e santa, a lembrança dos mortos e o Nobis quoque peccatoribus, "também a nós, pecadores", única frase que o sacerdote diz em voz um pouco mais alta, batendo no peito. O Cânon termina com a doxologia, quando ele ergue levemente a Hóstia sobre o Cálice.',
    resposta: 'Per omnia saecula saeculorum. — Amen.',
  },
  {
    id: 'tr-pater',
    rito: COMUNHAO,
    nome: 'Pater noster',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote reza sozinho, em voz alta, o Pai-Nosso, e o povo responde a última petição. Em seguida ele parte a Hóstia e deixa cair uma pequena parte no Cálice, sinal da Ressurreição.',
    resposta: 'Et ne nos inducas in tentationem. — Sed libera nos a malo. (E não nos deixeis cair em tentação. — Mas livrai-nos do mal.) Pax Domini sit semper vobiscum. — Et cum spiritu tuo.',
  },
  {
    id: 'tr-agnus',
    rito: COMUNHAO,
    nome: 'Agnus Dei e orações do sacerdote',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote bate três vezes no peito dizendo o Agnus Dei e reza em silêncio as três orações antes da comunhão. Depois toma a Hóstia e diz três vezes, batendo no peito: "Domine, non sum dignus", as palavras do centurião (Mt 8,8). Comunga o Corpo e o Sangue do Senhor.',
  },
  {
    id: 'tr-comunhao',
    rito: COMUNHAO,
    nome: 'Comunhão dos fiéis',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote mostra a Hóstia: "Ecce Agnus Dei", e o povo diz três vezes o "Senhor, eu não sou digno", batendo no peito. Quem vai comungar se ajoelha na mesa de comunhão e recebe a Hóstia na língua, com o coroinha segurando a patena. O sacerdote diz a fórmula inteira e ele mesmo termina com Amém; quem comunga não responde nada. Quem não vai comungar fica rezando no banco, sem constrangimento.',
    resposta: 'Domine, non sum dignus, ut intres sub tectum meum: sed tantum dic verbo, et sanabitur anima mea. (Senhor, eu não sou digno de que entreis em minha morada, mas dizei uma só palavra e a minha alma será salva.)',
  },
  {
    id: 'tr-pos-comunhao',
    rito: COMUNHAO,
    nome: 'Abluções e Pós-comunhão',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote purifica o cálice e os dedos com vinho e água, para que nenhum fragmento se perca. Lê a antífona da Comunhão, saúda o povo e reza a Pós-comunhão. É um bom tempo para a ação de graças pessoal.',
    resposta: 'Et cum spiritu tuo. — Amen.',
  },
  {
    id: 'tr-ite',
    rito: FINAIS,
    nome: 'Ite, missa est e bênção',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote despede o povo: "Ide, a Missa terminou". Nos dias sem Glória diz "Benedicamus Domino". Reza inclinado o Placeat tibi e dá a bênção; todos fazem o sinal da cruz.',
    resposta: 'Deo gratias. — Amen.',
  },
  {
    id: 'tr-ultimo-evangelho',
    rito: FINAIS,
    nome: 'Último Evangelho',
    postura: 'de pé',
    oQueAcontece:
      'No lado esquerdo do altar, o sacerdote lê o início do Evangelho de São João, "In principio erat Verbum" (Jo 1,1-14). Em "Et Verbum caro factum est", "e o Verbo se fez carne", todos fazem a genuflexão.',
    resposta: 'Gloria tibi, Domine. No fim: Deo gratias.',
  },
  {
    id: 'tr-leoninas',
    rito: FINAIS,
    nome: 'Orações depois da Missa rezada',
    postura: 'de joelhos',
    oQueAcontece:
      'Depois da Missa rezada, o sacerdote ajoelha ao pé do altar e reza com o povo três Ave-Marias, a Salve-Rainha, uma oração pela Igreja e a oração a São Miguel, terminando com "Sacratíssimo Coração de Jesus, tende piedade de nós" três vezes. Leão XIII as prescreveu no fim do século XIX, e São Pio X acrescentou a invocação ao Sagrado Coração. Muitas comunidades as conservam, em latim ou em português.',
  },
]
