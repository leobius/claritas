import type { CardContent, PrayerSuggestion } from '../types'

// Domingos do Advento. Os Evangelhos mudam com o ciclo A, B ou C, mas o tema de
// cada domingo é o mesmo nos três anos: vigilância, João Batista, alegria, Maria.
export const ADVENT_SUNDAYS: Readonly<Record<number, CardContent>> = {
  1: {
    titulo: 'Vigiai',
    texto:
      'Começa hoje o ano litúrgico. O Evangelho deste domingo, nos três ciclos, pede uma só coisa: vigiar, porque o Senhor vem na hora que não se espera. O Advento olha para dois lados: para o Natal, quando Ele veio pequeno, e para o fim dos tempos, quando há de voltar na glória.',
    paraViverHoje: 'Acender a primeira vela da coroa do Advento e rezar juntos antes da refeição.',
    oracao: 'Vinde, Senhor Jesus.',
    ilustracao: 'coroa-do-advento',
  },
  2: {
    titulo: 'Preparai o caminho',
    texto:
      'João Batista aparece no deserto pregando a conversão: "Preparai o caminho do Senhor, endireitai as suas veredas". É a voz que Isaías anunciou (Is 40,3). O Advento não é só esperar o Natal chegar; é aplainar dentro de si o que impede Cristo de entrar.',
    paraViverHoje: 'Acender a segunda vela da coroa e marcar a data de uma boa confissão antes do Natal.',
    ilustracao: 'coroa-do-advento',
  },
  3: {
    titulo: 'Gaudete',
    texto:
      'Este é o domingo Gaudete, nome tirado da primeira palavra da antífona de entrada: "Alegrai-vos sempre no Senhor; de novo eu vos digo, alegrai-vos. O Senhor está perto" (Fl 4,4-5). O roxo pode dar lugar ao rosa, sinal de que a espera já está no meio do caminho.',
    paraViverHoje: 'Acender a vela rosa da coroa e fazer algo que alegre alguém que anda triste.',
    oracao: 'Alegrai-vos sempre no Senhor. O Senhor está perto.',
    ilustracao: 'coroa-do-advento',
  },
  4: {
    titulo: 'A Virgem que espera',
    texto:
      'No último domingo do Advento a Igreja olha para Maria. Nos três ciclos o Evangelho fala dela: o sonho de José, a Anunciação ou a Visitação. Ninguém esperou o Natal como ela, que o trazia no seio. Com ela se aprende a esperar em silêncio e com fé.',
    paraViverHoje: 'Acender a quarta vela da coroa e rezar o Angelus em família.',
    oracoes: [{ prayerId: 'angelus', motivo: 'A oração que recorda a Anunciação, Evangelho de um dos ciclos deste domingo.' }],
    ilustracao: 'lirio',
  },
}

// Dias de semana das três primeiras semanas. As leituras do Advento em dia de
// semana são as mesmas todos os anos. Chave: semana-diaDaSemana (1 = segunda).
export const ADVENT_WEEKDAYS: Readonly<Record<string, CardContent>> = {
  '1-1': {
    titulo: 'Eu não sou digno',
    texto:
      'No Evangelho de hoje (Mt 8,5-11), um centurião romano pede a cura do seu servo e diz: "Senhor, eu não sou digno de que entres em minha casa; dize uma só palavra". A Igreja guardou essas palavras e as repete em toda Missa, antes da comunhão.',
    paraViverHoje: 'Na próxima Missa, dizer devagar o "Senhor, eu não sou digno", lembrando o centurião.',
  },
  '1-2': {
    titulo: 'O rebento de Jessé',
    texto:
      'Isaías anuncia: "Um ramo sairá do tronco de Jessé" (Is 11,1). Jessé era o pai do rei Davi; do tronco que parecia morto nascerá o Messias, sobre quem repousa o Espírito do Senhor. É daí que vem a árvore de Jessé, tão pintada nos vitrais das catedrais.',
    paraViverHoje: 'Ler devagar Is 11,1-10 e reparar nos dons do Espírito ali enumerados.',
    ilustracao: 'ramo',
  },
  '1-3': {
    titulo: 'O banquete no monte',
    texto:
      'Isaías fala de um banquete preparado pelo Senhor no monte, em que Ele enxugará as lágrimas de todos os rostos (Is 25,6-8). No Evangelho (Mt 15,29-37), Jesus cura os doentes e multiplica os pães. O banquete prometido começa no altar.',
    paraViverHoje: 'Levar algo de comer a quem passa necessidade, ou ajudar uma obra que alimenta os pobres.',
    ilustracao: 'calice',
  },
  '1-4': {
    titulo: 'A casa sobre a rocha',
    texto:
      'Jesus compara quem ouve a sua palavra e a põe em prática a um homem que construiu a casa sobre a rocha: vem a chuva, sopram os ventos, e a casa não cai (Mt 7,24-27). Não basta dizer "Senhor, Senhor"; é preciso fazer a vontade do Pai.',
    paraViverHoje: 'Escolher uma coisa concreta, ouvida no Evangelho desta semana, e pô-la em prática hoje.',
  },
  '1-5': {
    titulo: 'Os dois cegos',
    texto:
      'Dois cegos seguem Jesus gritando: "Filho de Davi, tem piedade de nós". Ele pergunta: "Credes que eu posso fazer isto?" (Mt 9,27-31). O Advento é tempo de pedir a Deus que abra os olhos da alma para ver o que ainda não se vê.',
    paraViverHoje: 'Repetir durante o dia a oração dos cegos: Filho de Davi, tem piedade de mim.',
  },
  '1-6': {
    titulo: 'A messe é grande',
    texto:
      'Jesus vê as multidões cansadas, como ovelhas sem pastor, e diz: "A messe é grande, mas os operários são poucos; pedi ao Senhor da messe que envie operários" (Mt 9,37-38). Os sábados são dedicados a Nossa Senhora, que foi a primeira a levar Cristo aos outros.',
    paraViverHoje: 'Rezar uma dezena do terço pelas vocações sacerdotais e religiosas.',
  },
  '2-1': {
    titulo: 'Pelo telhado',
    texto:
      'Os amigos de um paralítico não conseguem chegar até Jesus por causa da multidão; sobem ao telhado e descem o doente pelas telhas (Lc 5,17-26). Jesus vê a fé deles e começa perdoando os pecados do homem, antes de curá-lo.',
    paraViverHoje: 'Levar até Deus, numa oração, alguém que não consegue ou não quer rezar.',
  },
  '2-2': {
    titulo: 'Consolai o meu povo',
    texto:
      '"Consolai, consolai o meu povo" (Is 40,1): assim começa a segunda parte do livro de Isaías, chamada Livro da Consolação. No Evangelho (Mt 18,12-14), o pastor deixa as noventa e nove ovelhas para procurar a que se perdeu. Ninguém está longe demais.',
    paraViverHoje: 'Procurar alguém que se afastou, da família ou da Igreja, com uma mensagem simples de carinho.',
  },
  '2-3': {
    titulo: 'Vinde a mim',
    texto:
      '"Vinde a mim, todos vós que estais cansados e fatigados, e eu vos darei descanso" (Mt 11,28). Isaías diz o mesmo: os que esperam no Senhor renovam as forças, voam como águias, correm e não se cansam (Is 40,31).',
    paraViverHoje: 'Entregar a Deus, numa visita ao Santíssimo ou em silêncio em casa, o cansaço que pesa mais.',
  },
  '2-4': {
    titulo: 'O maior dos nascidos de mulher',
    texto:
      'Jesus diz de João Batista: "Entre os nascidos de mulher, não surgiu ninguém maior". E acrescenta que ele é o Elias que havia de vir (Mt 11,11-15). João é o último profeta do Antigo Testamento e o que aponta o Cordeiro com o dedo.',
    paraViverHoje: 'Ler Lc 1,5-25, a história do anúncio do nascimento de João.',
  },
  '2-5': {
    titulo: 'Tocamos flauta',
    texto:
      'Jesus compara a sua geração a crianças que reclamam de tudo: João jejuava e diziam que tinha demônio; o Filho do Homem come e bebe e o chamam de comilão (Mt 11,16-19). É fácil achar desculpa para não se converter.',
    paraViverHoje: 'Fazer um pequeno jejum hoje, por amor, sem contar a ninguém.',
  },
  '2-6': {
    titulo: 'Elias já veio',
    texto:
      'O Eclesiástico canta o profeta Elias, levado num carro de fogo (Eclo 48,1-4.9-11). Os discípulos perguntam a Jesus por que Elias deve vir antes do Messias, e Ele responde que Elias já veio e não o reconheceram: falava de João Batista (Mt 17,10-13).',
    paraViverHoje: 'Rezar a Ave-Maria devagar, pedindo a Nossa Senhora um coração atento aos sinais de Deus.',
  },
  '3-1': {
    titulo: 'A estrela de Jacó',
    texto:
      'O vidente Balaão, chamado para amaldiçoar Israel, acaba abençoando e profetiza: "Uma estrela sai de Jacó, um cetro se levanta de Israel" (Nm 24,17). Os Padres da Igreja viram aí o anúncio do Messias e da estrela que guiaria os Magos.',
    paraViverHoje: 'Colocar a estrela no presépio de casa, se ainda não estiver lá.',
    ilustracao: 'estrela',
  },
  '3-2': {
    titulo: 'Os dois filhos',
    texto:
      'Um pai pede a dois filhos que trabalhem na vinha. O primeiro diz que não vai, depois se arrepende e vai; o segundo diz que vai e não vai (Mt 21,28-32). Deus olha menos para as promessas e mais para a conversão de verdade.',
    paraViverHoje: 'Fazer hoje aquilo que foi prometido e adiado.',
  },
  '3-3': {
    titulo: 'Rorate caeli',
    texto:
      '"Céus, deixai cair o orvalho, e as nuvens chovam o Justo" (Is 45,8). Em latim, Rorate caeli desuper: as palavras deram nome a um dos cantos mais conhecidos do Advento. Os discípulos de João perguntam a Jesus se Ele é quem havia de vir, e Ele responde com as obras: os cegos veem, os pobres são evangelizados (Lc 7,19-23).',
    paraViverHoje: 'Repetir durante o dia, devagar: "Céus, deixai cair o orvalho, e as nuvens chovam o Justo".',
  },
  '3-4': {
    titulo: 'Amor eterno',
    texto:
      '"Ainda que os montes mudem de lugar, o meu amor não se afastará de ti" (Is 54,10). Deus fala a Israel como um esposo fiel à esposa que o abandonou. No Evangelho (Lc 7,24-30), Jesus lembra que João preparou o caminho e que os pecadores o ouviram.',
    paraViverHoje: 'Agradecer a Deus, por escrito, três vezes em que Ele foi fiel na sua vida.',
  },
  '3-5': {
    titulo: 'A lâmpada que arde',
    texto:
      'Jesus diz que João Batista era "a lâmpada que arde e ilumina" (Jo 5,35), mas que o testemunho maior são as obras que o Pai lhe deu. Isaías anuncia que a casa de Deus será chamada casa de oração para todos os povos (Is 56,7).',
    paraViverHoje: 'Acender uma vela diante de uma imagem e rezar pelos que ainda não conhecem Cristo.',
    ilustracao: 'vela',
  },
}

const NOVENA: readonly PrayerSuggestion[] = [
  { prayerId: 'novena-de-natal', motivo: 'A novena reza a antífona do Ó de cada dia.' },
]

// De 17 a 24 de dezembro a liturgia muda de tom: o Evangelho conta, dia após dia,
// o que antecedeu o nascimento, e a antífona do Magnificat é uma das antífonas do Ó.
export const ADVENT_FINAL_DAYS: Readonly<Record<string, CardContent>> = {
  '12-17': {
    titulo: 'Ó Sabedoria',
    texto:
      'Hoje começam as antífonas do Ó, cantadas nas Vésperas até o dia 23; a primeira é O Sapientia: "Ó Sabedoria, que saístes da boca do Altíssimo". O Evangelho é a genealogia de Jesus (Mt 1,1-17): Deus entrou numa família humana real, com santos e pecadores.',
    paraViverHoje: 'Começar hoje a novena de Natal, se ainda não começou.',
    oracoes: NOVENA,
    ilustracao: 'vela',
  },
  '12-18': {
    titulo: 'Ó Adonai',
    texto:
      'A antífona de hoje chama o Senhor de Adonai, o nome com que Israel se dirigia a Deus, e lembra a sarça ardente e a Lei dada no Sinai. No Evangelho (Mt 1,18-24), José recebe em sonho o anúncio do anjo e acolhe Maria em sua casa.',
    paraViverHoje: 'Pedir a São José que guarde a família durante estes dias de festa.',
    oracoes: NOVENA,
    ilustracao: 'vela',
  },
  '12-19': {
    titulo: 'Ó Raiz de Jessé',
    texto:
      'O Radix Iesse: Cristo é a raiz de Jessé, erguida como sinal para os povos. No Evangelho (Lc 1,5-25), o anjo Gabriel anuncia a Zacarias, no Templo, o nascimento de João Batista; ele duvida e fica mudo até o filho nascer.',
    paraViverHoje: 'Guardar alguns minutos de silêncio, como Zacarias, antes de dormir.',
    oracoes: NOVENA,
    ilustracao: 'ramo',
  },
  '12-20': {
    titulo: 'Ó Chave de Davi',
    texto:
      'O Clavis David: Cristo é a chave que abre e ninguém fecha, que tira da prisão os que estão nas trevas. No Evangelho (Lc 1,26-38), a Anunciação: Maria diz sim, e o Verbo se faz carne no seu seio.',
    paraViverHoje: 'Rezar o Angelus ao meio-dia, que repete as palavras do Evangelho de hoje.',
    oracoes: [{ prayerId: 'angelus', motivo: 'Recorda a Anunciação, Evangelho de hoje.' }, ...NOVENA],
    ilustracao: 'lirio',
  },
  '12-21': {
    titulo: 'Ó Oriente',
    texto:
      'O Oriens: Cristo é o sol que nasce, esplendor da luz eterna. No hemisfério norte esta é a noite mais longa do ano, e a antífona pede que a luz venha iluminar os que jazem nas trevas. No Evangelho (Lc 1,39-45), Maria visita Isabel e João salta de alegria no seio da mãe.',
    paraViverHoje: 'Visitar ou telefonar para alguém que vai passar o Natal sozinho.',
    oracoes: NOVENA,
    ilustracao: 'estrela',
  },
  '12-22': {
    titulo: 'Ó Rei das nações',
    texto:
      'O Rex Gentium: Cristo é o rei desejado por todos os povos, a pedra angular que une os dois lados. No Evangelho (Lc 1,46-56), Maria canta o Magnificat, o cântico que a Igreja reza todas as tardes nas Vésperas.',
    paraViverHoje: 'Rezar o Magnificat (Lc 1,46-55) em família.',
    oracoes: NOVENA,
    ilustracao: 'coroa',
  },
  '12-23': {
    titulo: 'Ó Emanuel',
    texto:
      'Última antífona do Ó, O Emmanuel: Deus conosco. Lidas de trás para frente, as iniciais latinas das sete antífonas (Emmanuel, Rex, Oriens, Clavis, Radix, Adonai, Sapientia) formam ERO CRAS, "estarei aí amanhã". No Evangelho (Lc 1,57-66), nasce João Batista.',
    paraViverHoje: 'Preparar o presépio para receber o Menino amanhã à noite.',
    oracoes: NOVENA,
    ilustracao: 'vela',
  },
  '12-24': {
    titulo: 'Vigília do Natal',
    texto:
      '"Hoje sabereis que o Senhor vem, e amanhã vereis a sua glória": é a antífona de entrada da Missa da manhã deste dia. No Evangelho (Lc 1,67-79), Zacarias, que tinha ficado mudo, canta o Benedictus. À noite, a Missa da noite de Natal abre a festa.',
    paraViverHoje: 'Ir à Missa da noite de Natal e colocar o Menino no presépio antes da ceia.',
    oracao: 'Vinde, Senhor Jesus, não tardeis.',
    ilustracao: 'estrela',
  },
}
