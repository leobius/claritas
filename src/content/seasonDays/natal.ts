import type { CardContent } from '../types'

// Dias da Oitava do Natal sem festa própria. A Oitava é celebrada como um só grande
// dia: a memória de um santo que caia nela é só comemoração.
export const CHRISTMAS_OCTAVE: Readonly<Record<string, CardContent>> = {
  '12-29': {
    titulo: 'O velho Simeão',
    texto:
      'Quarenta dias depois do nascimento, Maria e José levam o Menino ao Templo. O velho Simeão o toma nos braços e canta: "Agora, Senhor, podeis deixar o vosso servo ir em paz" (Lc 2,22-35). A Igreja reza esse cântico, o Nunc dimittis, todas as noites nas Completas.',
    paraViverHoje: 'Rezar antes de dormir o cântico de Simeão (Lc 2,29-32).',
    ilustracao: 'vela',
  },
  '12-30': {
    titulo: 'A profetisa Ana',
    texto:
      'Ana, uma viúva de oitenta e quatro anos, não se afastava do Templo e servia a Deus noite e dia com jejuns e orações. Ao ver o Menino, louvava a Deus e falava dele a todos os que esperavam a redenção (Lc 2,36-40). A espera paciente dos idosos também é obra de Deus.',
    paraViverHoje: 'Visitar ou ligar para uma pessoa idosa da família ou da paróquia.',
    ilustracao: 'estrela',
  },
  '12-31': {
    titulo: 'O Verbo se fez carne',
    texto:
      'No último dia do ano, o Evangelho é o prólogo de São João: "No princípio era o Verbo, e o Verbo estava junto de Deus, e o Verbo era Deus... E o Verbo se fez carne e habitou entre nós" (Jo 1,1-14). A Igreja encerra o ano agradecendo com o Te Deum.',
    paraViverHoje: 'Rezar ou cantar o Te Deum em ação de graças pelo ano que termina.',
    oracoes: [{ prayerId: 'te-deum', motivo: 'O hino de ação de graças do último dia do ano.' }],
    ilustracao: 'estrela',
  },
}

// Dias de semana entre 2 de janeiro e a Epifania. No Brasil a Epifania vai para o
// domingo entre 2 e 8 de janeiro, e as leituras destes dias seguem a data.
export const BEFORE_EPIPHANY: Readonly<Record<string, CardContent>> = {
  '01-02': {
    titulo: 'Quem és tu?',
    texto:
      'Sacerdotes e levitas perguntam a João Batista quem ele é. Ele responde: "Eu sou a voz que clama no deserto" e "no meio de vós está quem não conheceis" (Jo 1,19-28). João não ocupa o lugar de Cristo; aponta para Ele.',
    paraViverHoje: 'Falar de Deus a alguém hoje, sem pregar: com um gesto de bondade.',
  },
  '01-03': {
    titulo: 'Eis o Cordeiro de Deus',
    texto:
      'Vendo Jesus vir ao seu encontro, João diz: "Eis o Cordeiro de Deus, que tira o pecado do mundo" (Jo 1,29). Na Missa, o sacerdote repete essas palavras ao mostrar a Hóstia antes da comunhão.',
    paraViverHoje: 'Na próxima Missa, olhar para a Hóstia quando o sacerdote disser "Eis o Cordeiro de Deus".',
    ilustracao: 'calice',
  },
  '01-04': {
    titulo: 'Vinde e vede',
    texto:
      'Dois discípulos de João seguem Jesus, e Ele pergunta: "Que procurais?". Respondem: "Mestre, onde moras?". E Ele: "Vinde e vede" (Jo 1,35-42). André vai logo chamar o irmão, Simão, que Jesus chama de Pedro.',
    paraViverHoje: 'Convidar alguém para ir à Missa com você no domingo.',
  },
  '01-05': {
    titulo: 'Debaixo da figueira',
    texto:
      'Filipe leva Natanael até Jesus, e este se espanta: "Antes que Filipe te chamasse, eu te vi debaixo da figueira" (Jo 1,43-51). Deus conhece cada um antes de ser procurado por ele.',
    paraViverHoje: 'Agradecer a Deus por alguém que um dia levou você até Ele.',
  },
  '01-06': {
    titulo: 'Dia de Reis',
    texto:
      'O dia 6 de janeiro é a data antiga da Epifania, ainda chamada no Brasil de Dia de Reis; aqui a solenidade é celebrada no domingo entre 2 e 8 de janeiro. O Evangelho de hoje é o batismo de Jesus no Jordão (Mc 1,7-11), outra manifestação de quem Ele é.',
    paraViverHoje: 'Rezar diante do presépio, já com os Reis Magos perto do Menino.',
    ilustracao: 'estrela',
  },
  '01-07': {
    titulo: 'As bodas de Caná',
    texto:
      'Em Caná da Galileia, falta vinho numa festa de casamento. Maria diz aos servos: "Fazei tudo o que ele vos disser", e Jesus transforma a água em vinho (Jo 2,1-11). Foi o primeiro dos seus sinais, e os discípulos creram nele.',
    paraViverHoje: 'Rezar pelos casais da família, pedindo a Maria que interceda por eles.',
    ilustracao: 'calice',
  },
}

// Dias de semana depois da Epifania até o Batismo do Senhor. Chave: dia da semana
// (1 = segunda). As leituras seguem a primeira carta de São João.
export const AFTER_EPIPHANY: Readonly<Record<number, CardContent>> = {
  1: {
    titulo: 'A luz na Galileia',
    texto:
      'Jesus começa a pregar na Galileia, e cumpre-se a profecia de Isaías: "O povo que jazia nas trevas viu uma grande luz" (Mt 4,12-17). A sua primeira palavra é: "Convertei-vos, porque o Reino dos Céus está próximo".',
    paraViverHoje: 'Escolher um propósito para o ano novo que seja de conversão, e não só de organização.',
    ilustracao: 'estrela',
  },
  2: {
    titulo: 'Dai-lhes vós mesmos de comer',
    texto:
      'Jesus vê a multidão como ovelhas sem pastor e multiplica cinco pães e dois peixes (Mc 6,34-44). São João escreve na primeira leitura: "Deus é amor" (1Jo 4,8). O amor de Deus se mostra em gestos concretos.',
    paraViverHoje: 'Partilhar uma refeição com alguém que precisa.',
    ilustracao: 'calice',
  },
  3: {
    titulo: 'Coragem, sou eu',
    texto:
      'Os discípulos remam contra o vento no meio da noite, e Jesus vem até eles andando sobre o mar: "Coragem, sou eu, não tenhais medo" (Mc 6,45-52). "No amor não há temor", diz São João (1Jo 4,18).',
    paraViverHoje: 'Entregar a Deus um medo concreto e repetir: Coragem, sou eu.',
  },
  4: {
    titulo: 'Hoje se cumpriu',
    texto:
      'Na sinagoga de Nazaré, Jesus lê Isaías: "O Espírito do Senhor está sobre mim; ele me ungiu para anunciar a boa-nova aos pobres". E diz: "Hoje se cumpriu esta passagem da Escritura" (Lc 4,14-22).',
    paraViverHoje: 'Ler o Evangelho do dia antes de começar o trabalho.',
  },
  5: {
    titulo: 'Se queres, podes',
    texto:
      'Um leproso se prostra diante de Jesus: "Senhor, se queres, podes purificar-me". Jesus estende a mão, toca nele e diz: "Eu quero, fica purificado" (Lc 5,12-16). Tocar um leproso era impensável; Cristo não teme a nossa miséria.',
    paraViverHoje: 'Marcar uma confissão e levar a Deus o que mais envergonha.',
  },
  6: {
    titulo: 'É preciso que ele cresça',
    texto:
      'Os discípulos de João se incomodam porque todos vão a Jesus. João responde: "É preciso que ele cresça e eu diminua" (Jo 3,30). É a frase de quem entendeu a sua missão.',
    paraViverHoje: 'Fazer um bem escondido, sem esperar reconhecimento.',
  },
}
