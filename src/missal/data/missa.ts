import type { MassPart } from '../types'

const INICIAIS = 'Ritos iniciais'
const PALAVRA = 'Liturgia da Palavra'
const EUCARISTICA = 'Liturgia Eucarística'
const COMUNHAO = 'Rito da Comunhão'
const FINAIS = 'Ritos finais'

export const MASS_PARTS: readonly MassPart[] = [
  {
    id: 'entrada',
    rito: INICIAIS,
    nome: 'Procissão de entrada',
    postura: 'de pé',
    oQueAcontece:
      'Todos se levantam quando o sacerdote e os ministros entram, enquanto se canta o canto de entrada ou se recita a antífona de entrada. Ao chegar, o sacerdote faz reverência ao altar e o beija, porque o altar representa o próprio Cristo. Antes de começar, chegue cedo, faça a genuflexão voltado para o sacrário ao entrar no banco e reze em silêncio.',
  },
  {
    id: 'sinal-da-cruz-e-saudacao',
    rito: INICIAIS,
    nome: 'Sinal da cruz e saudação',
    postura: 'de pé',
    oQueAcontece:
      'Toda a Missa começa em nome da Santíssima Trindade, com o sinal da cruz. Em seguida o sacerdote saúda o povo com palavras tiradas de São Paulo ou com "O Senhor esteja convosco". No Brasil respondemos "Ele está no meio de nós"; em latim se diz "Et cum spiritu tuo", "e com o teu espírito", que reconhece o Espírito que ele recebeu na ordenação. É um diálogo antigo, presente na liturgia desde os primeiros séculos.',
    resposta: 'Amém. — Ele está no meio de nós (Et cum spiritu tuo).',
  },
  {
    id: 'ato-penitencial',
    rito: INICIAIS,
    nome: 'Ato penitencial',
    postura: 'de pé',
    oQueAcontece:
      'Antes de ouvir a Palavra e oferecer o sacrifício, todos se reconhecem pecadores. Uma das formas é a confissão geral chamada Confiteor ("Confesso a Deus todo-poderoso"), em que se bate no peito ao dizer "minha culpa"; o gesto vem do publicano do Evangelho (Lc 18,13). Este rito não substitui a confissão sacramental dos pecados graves. No fim, o sacerdote pede a misericórdia de Deus para todos.',
    resposta: 'Amém.',
  },
  {
    id: 'kyrie',
    rito: INICIAIS,
    nome: 'Kyrie (Senhor, tende piedade)',
    postura: 'de pé',
    oQueAcontece:
      'É uma súplica a Cristo, muitas vezes conservada em grego mesmo nas Missas em português, lembrança das ladainhas orientais que a liturgia de Roma acolheu por volta do século V. Cada invocação é dita pelo sacerdote ou pelo cantor e repetida pelo povo.',
    resposta: 'Kyrie, eleison. Christe, eleison. Kyrie, eleison. (Senhor, tende piedade de nós. Cristo, tende piedade de nós.)',
  },
  {
    id: 'gloria',
    rito: INICIAIS,
    nome: 'Glória',
    postura: 'de pé',
    oQueAcontece:
      'Hino antiquíssimo que começa com o canto dos anjos em Belém, "Glória a Deus nas alturas" (Lc 2,14), e continua louvando o Pai e o Cristo. É cantado ou recitado por todos aos domingos fora do Advento e da Quaresma, nas solenidades e nas festas. Você encontra o texto completo na seção de orações e no folheto da Missa.',
  },
  {
    id: 'coleta',
    rito: INICIAIS,
    nome: 'Oração do dia (Coleta)',
    postura: 'de pé',
    oQueAcontece:
      'O sacerdote diz "Oremos", e todos rezam um instante em silêncio. Depois ele recolhe, colige, as intenções de todos numa oração própria do dia, por isso o nome Coleta. Muitas dessas orações são antiquíssimas, vindas dos sacramentários romanos, e terminam dirigidas ao Pai, por Cristo, no Espírito Santo.',
    resposta: 'Amém.',
  },
  {
    id: 'primeira-leitura',
    rito: PALAVRA,
    nome: 'Primeira leitura',
    postura: 'sentado',
    oQueAcontece:
      'Todos se sentam para ouvir. Aos domingos a primeira leitura vem quase sempre do Antigo Testamento e foi escolhida para preparar o Evangelho; no Tempo Pascal, vem dos Atos dos Apóstolos. Quando Deus fala na liturgia, a Igreja ensina que é o próprio Deus quem fala ao seu povo.',
    resposta: 'Graças a Deus (Deo gratias).',
  },
  {
    id: 'salmo',
    rito: PALAVRA,
    nome: 'Salmo responsorial',
    postura: 'sentado',
    oQueAcontece:
      'Um salmo, de preferência cantado, responde à leitura que acabou de ser ouvida. O salmista canta as estrofes, e o povo repete um refrão curto. São as mesmas orações que Jesus rezava, e que a Igreja reza todos os dias.',
    resposta: 'O refrão do dia, repetido depois de cada estrofe.',
  },
  {
    id: 'segunda-leitura',
    rito: PALAVRA,
    nome: 'Segunda leitura',
    postura: 'sentado',
    oQueAcontece:
      'Aos domingos e solenidades há uma segunda leitura, tirada das cartas dos apóstolos ou do Apocalipse. No Tempo Comum ela segue de forma contínua uma carta, sem relação direta com o Evangelho. Nos dias de semana, normalmente não há segunda leitura.',
    resposta: 'Graças a Deus (Deo gratias).',
  },
  {
    id: 'aclamacao',
    rito: PALAVRA,
    nome: 'Aclamação ao Evangelho',
    postura: 'de pé',
    oQueAcontece:
      'Todos se levantam para acolher o Senhor que vai falar no Evangelho, cantando o Aleluia, palavra hebraica que quer dizer "louvai o Senhor". Na Quaresma o Aleluia se cala e é substituído por outra aclamação de louvor a Cristo. Em certas solenidades, como Páscoa e Pentecostes, antes da aclamação se canta uma sequência.',
    resposta: 'Aleluia (ou, na Quaresma, outra aclamação a Cristo).',
  },
  {
    id: 'evangelho',
    rito: PALAVRA,
    nome: 'Evangelho',
    postura: 'de pé',
    oQueAcontece:
      'É o ponto alto da Liturgia da Palavra: o próprio Cristo fala. Só o diácono ou o sacerdote o proclama, muitas vezes com velas e incenso. Ao anúncio do Evangelho, todos fazem com o polegar três pequenas cruzes, na testa, nos lábios e no peito, pedindo que a Palavra esteja na mente, na boca e no coração.',
    resposta:
      'Ele está no meio de nós. — Glória a vós, Senhor. No fim, depois de "Palavra da Salvação": Glória a vós, Senhor (em latim, Laus tibi, Christe).',
  },
  {
    id: 'homilia',
    rito: PALAVRA,
    nome: 'Homilia',
    postura: 'sentado',
    oQueAcontece:
      'O sacerdote ou o diácono explica as leituras e as aplica à vida de quem está ali. A homilia é obrigatória aos domingos e dias santos e faz parte da própria liturgia, não é um intervalo. Depois dela, convém um breve silêncio para guardar o que se ouviu.',
  },
  {
    id: 'credo',
    rito: PALAVRA,
    nome: 'Profissão de fé (Credo)',
    postura: 'de pé',
    oQueAcontece:
      'Aos domingos e solenidades, todos professam a fé com o Símbolo Niceno-Constantinopolitano ou com o Símbolo dos Apóstolos, chamado Creio. Às palavras sobre a Encarnação ("e se encarnou pelo Espírito Santo, no seio da Virgem Maria, e se fez homem"), todos se inclinam profundamente; no Natal e na Anunciação, ajoelham-se. O texto completo está na seção de orações.',
    resposta: 'Rezado por todos, terminando com "Amém".',
  },
  {
    id: 'oracao-dos-fieis',
    rito: PALAVRA,
    nome: 'Oração dos fiéis',
    postura: 'de pé',
    oQueAcontece:
      'O povo, exercendo o sacerdócio recebido no batismo, reza pela Igreja, pelos governantes, pelos que sofrem e pela comunidade local. Um leitor propõe as intenções, e todos respondem com uma invocação curta. O sacerdote conclui com uma oração.',
    resposta: 'Uma invocação como "Senhor, escutai a nossa prece"; no fim, "Amém".',
  },
  {
    id: 'apresentacao-das-oferendas',
    rito: EUCARISTICA,
    nome: 'Apresentação das oferendas',
    postura: 'sentado',
    oQueAcontece:
      'O altar é preparado, e o pão e o vinho são trazidos, às vezes em procissão pelos fiéis; também se recolhe a coleta para a Igreja e os pobres. O sacerdote eleva o pão e depois o cálice, mistura um pouco de água no vinho, sinal da união de Cristo com a nossa humanidade, e lava as mãos pedindo pureza. Em seguida diz "Orai, irmãos", e todos se levantam para responder.',
    resposta: 'Bendito seja Deus para sempre (Benedictus Deus in saecula). Ao "Orai, irmãos", todos se levantam e respondem com a oração própria do Missal, que pede ao Senhor que aceite o sacrifício.',
  },
  {
    id: 'oracao-sobre-as-oferendas',
    rito: EUCARISTICA,
    nome: 'Oração sobre as oferendas',
    postura: 'de pé',
    oQueAcontece:
      'O sacerdote reza sobre o pão e o vinho que serão consagrados, pedindo que Deus aceite o sacrifício. É uma oração própria de cada dia, como a Coleta. Ela conclui a preparação e abre a grande oração da Missa.',
    resposta: 'Amém.',
  },
  {
    id: 'prefacio',
    rito: EUCARISTICA,
    nome: 'Prefácio',
    postura: 'de pé',
    oQueAcontece:
      'Começa com um diálogo antiquíssimo, já registrado no século III: "Corações ao alto". O sacerdote então dá graças ao Pai por um motivo próprio do dia ou do tempo, e o Missal tem dezenas de prefácios diferentes. É o começo da Oração Eucarística.',
    resposta: 'Ele está no meio de nós. — O nosso coração está em Deus. — É nosso dever e nossa salvação. (Et cum spiritu tuo. — Habemus ad Dominum. — Dignum et iustum est.)',
  },
  {
    id: 'santo',
    rito: EUCARISTICA,
    nome: 'Santo (Sanctus)',
    postura: 'de pé',
    oQueAcontece:
      'O povo une a sua voz ao canto dos anjos que Isaías ouviu no Templo (Is 6,3) e à aclamação das multidões no Domingo de Ramos (Mt 21,9). É o canto do céu e da terra juntos, cantado por todos.',
    resposta: 'Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth. Pleni sunt caeli et terra gloria tua. Hosanna in excelsis. Benedictus qui venit in nomine Domini. Hosanna in excelsis.',
  },
  {
    id: 'oracao-eucaristica',
    rito: EUCARISTICA,
    nome: 'Oração Eucarística e epiclese',
    postura: 'de joelhos',
    oQueAcontece:
      'Depois do Santo, o sacerdote continua sozinho a grande oração da Missa; o Missal tem várias, e a mais antiga é o Cânon Romano. Na epiclese, ele estende as mãos sobre o pão e o vinho e invoca o Espírito Santo para que se tornem o Corpo e o Sangue de Cristo. No Brasil, o costume é ajoelhar-se a partir da epiclese, ou já logo depois do Santo; quem não pode ajoelhar-se fica de pé e se inclina profundamente.',
  },
  {
    id: 'consagracao',
    rito: EUCARISTICA,
    nome: 'Consagração',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote repete as palavras de Jesus na Última Ceia sobre o pão e sobre o cálice, e eles se tornam verdadeiramente o Corpo e o Sangue de Cristo: a Igreja chama essa mudança de transubstanciação (Catecismo, 1376). A hóstia e o cálice são elevados para a adoração, e muitas vezes se toca a sineta. É costume antigo olhar para a hóstia e dizer em silêncio as palavras de São Tomé: "Meu Senhor e meu Deus" (Jo 20,28).',
    resposta: 'Silêncio e adoração. Em seguida, à aclamação "Mistério da fé", o povo responde, por exemplo: Mortem tuam annuntiamus, Domine, et tuam resurrectionem confitemur, donec venias.',
  },
  {
    id: 'doxologia',
    rito: EUCARISTICA,
    nome: 'Doxologia final',
    postura: 'de pé',
    oQueAcontece:
      'Depois da aclamação do Mistério da fé, todos se levantam. A Oração Eucarística continua com a memória da Páscoa, a oferta do sacrifício e as intercessões pelos vivos e pelos mortos. No fim, o sacerdote eleva a hóstia e o cálice e canta "Por Cristo, com Cristo e em Cristo...", e o povo responde com o Grande Amém, o mais solene da Missa.',
    resposta: 'Amém.',
  },
  {
    id: 'pai-nosso',
    rito: COMUNHAO,
    nome: 'Pai-Nosso',
    postura: 'de pé',
    oQueAcontece:
      'Todos rezam juntos a oração que o próprio Senhor ensinou, pedindo o pão de cada dia e o perdão. O sacerdote continua com uma oração pela paz e pela libertação do mal, e o povo conclui com uma antiga aclamação de louvor. A oração completa está na seção de orações.',
    resposta: 'Quia tuum est regnum, et potestas, et gloria in saecula. (Vosso é o reino, o poder e a glória para sempre.)',
  },
  {
    id: 'paz',
    rito: COMUNHAO,
    nome: 'Rito da paz',
    postura: 'de pé',
    oQueAcontece:
      'O sacerdote pede a paz que Cristo deixou aos apóstolos e a deseja a todos. Pode-se trocar um sinal de paz sóbrio com quem está ao lado, sem sair do lugar; não é um momento de cumprimentos, mas de reconciliação antes da comunhão.',
    resposta: 'Amém. — O amor de Cristo nos uniu (Et cum spiritu tuo).',
  },
  {
    id: 'cordeiro-de-deus',
    rito: COMUNHAO,
    nome: 'Cordeiro de Deus (Agnus Dei)',
    postura: 'de pé',
    oQueAcontece:
      'Enquanto o sacerdote parte a hóstia, como Jesus partiu o pão, canta-se o Cordeiro de Deus, retomando as palavras de João Batista (Jo 1,29). Ele coloca no cálice um pequeno fragmento da hóstia, sinal da unidade do Corpo e do Sangue do Senhor. A Instrução Geral do Missal prevê que os fiéis se ajoelhem depois deste canto, e em muitas Igrejas é o que se faz.',
    resposta: 'Agnus Dei, qui tollis peccata mundi: miserere nobis (duas vezes); Agnus Dei, qui tollis peccata mundi: dona nobis pacem.',
  },
  {
    id: 'eis-o-cordeiro',
    rito: COMUNHAO,
    nome: 'Eis o Cordeiro de Deus',
    postura: 'de joelhos',
    oQueAcontece:
      'O sacerdote mostra a hóstia ao povo e diz: "Felizes os convidados para a Ceia do Senhor". Todos respondem com as palavras do centurião romano que pediu a Jesus a cura do seu servo (Mt 8,8). É um ato de humildade e de fé antes de receber o Senhor. Na maioria das Igrejas, como prevê a Instrução Geral, fica-se de joelhos desde o fim do Cordeiro de Deus; onde o costume é ficar de pé, acompanhe a comunidade.',
    resposta: 'Domine, non sum dignus, ut intres sub tectum meum: sed tantum dic verbo, et sanabitur anima mea. (Senhor, não sou digno de que entreis sob o meu teto, mas dizei uma só palavra e a minha alma será curada.)',
  },
  {
    id: 'comunhao',
    rito: COMUNHAO,
    nome: 'Comunhão',
    postura: 'de joelhos',
    oQueAcontece:
      'Pode comungar o católico em estado de graça, isto é, sem pecado grave não confessado, que guardou o jejum eucarístico de uma hora antes da comunhão (água e remédios não quebram o jejum). O ideal é comungar de joelhos e na língua, a forma tradicional, que exprime com o corpo a adoração a Cristo presente na hóstia; ninguém pode ser impedido de comungar de joelhos (Redemptionis Sacramentum, n. 91). Também é permitido comungar de pé: nesse caso, faça uma inclinação ou genuflexão antes de receber. O ministro diz "O Corpo de Cristo", você responde "Amém" e recebe na língua ou, se for o caso, na mão, pondo a mão esquerda sobre a direita e levando a hóstia à boca ali mesmo, diante do ministro. Quem não pode comungar permanece no banco e faz a comunhão espiritual, pedindo a Jesus que venha ao coração.',
    resposta: 'Amém.',
  },
  {
    id: 'acao-de-gracas',
    rito: COMUNHAO,
    nome: 'Ação de graças em silêncio',
    postura: 'de joelhos',
    oQueAcontece:
      'Depois de comungar, volte ao lugar e fique alguns minutos em silêncio com o Senhor que acabou de receber; pode ajoelhar-se ou sentar-se. Os santos diziam que são os momentos mais preciosos do dia. Pode-se também cantar um hino ou salmo de louvor.',
  },
  {
    id: 'oracao-depois-da-comunhao',
    rito: COMUNHAO,
    nome: 'Oração depois da comunhão',
    postura: 'de pé',
    oQueAcontece:
      'O sacerdote diz "Oremos" e reza a oração própria do dia, pedindo que o sacramento recebido dê frutos na vida. Com ela termina o Rito da Comunhão. Os avisos da comunidade, se houver, vêm depois dela.',
    resposta: 'Amém.',
  },
  {
    id: 'bencao',
    rito: FINAIS,
    nome: 'Bênção',
    postura: 'de pé',
    oQueAcontece:
      'O sacerdote saúda mais uma vez o povo e o abençoa em nome da Trindade, e todos fazem o sinal da cruz. Em dias solenes, a bênção pode ser mais longa, com três invocações, ou ser precedida de uma oração sobre o povo, com a cabeça inclinada.',
    resposta: 'Ele está no meio de nós. — Amém.',
  },
  {
    id: 'despedida',
    rito: FINAIS,
    nome: 'Despedida',
    postura: 'de pé',
    oQueAcontece:
      'O diácono ou o sacerdote despede o povo, e é dessa despedida, Ite, Missa est, que vem o nome "Missa": somos enviados a viver o que celebramos. Na Oitava da Páscoa e em Pentecostes acrescenta-se o duplo aleluia. Espere o sacerdote sair, faça a genuflexão ao sacrário e, se puder, fique um pouco em oração antes de ir embora.',
    resposta: 'Graças a Deus (Deo gratias).',
  },
]
