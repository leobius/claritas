import { NOVENA_ART } from '../art'
import type { Novena, NovenaDay } from '../types'

const DAYS: readonly NovenaDay[] = [
  {
    titulo: 'Preservada da culpa original',
    texto: [
      'Eis-me aqui aos vossos santíssimos pés, ó Virgem Imaculada; convosco me alegro vivamente, porque desde a eternidade fostes eleita Mãe do Verbo eterno e preservada da culpa original. Eu bendigo e dou graças à Santíssima Trindade, que vos enriqueceu com estes privilégios em vossa Conceição; e humildemente vos suplico que me alcanceis a graça de vencer os tristes efeitos que em mim produziu o pecado original. Ah, Senhora! fazei que eu os vença, e jamais deixe de amar ao meu Deus.',
    ],
  },
  {
    titulo: 'Lírio imaculado',
    texto: [
      'Virgem puríssima, Lírio imaculado de pureza, eu me congratulo convosco que desde o primeiro instante da vossa Conceição fostes cheia de graça, e que além disto vos foi conferido o perfeito uso da razão. Dou graças e adoro a Santíssima Trindade que vos concedeu tão sublimes dons; e me confundo totalmente na vossa presença ao ver-me tão pobre de graça. Vós que da graça celestial fostes tão copiosamente enriquecida, reparti com a minha alma e fazei-me participante dos tesouros que começastes a possuir em vossa Imaculada Conceição.',
    ],
  },
  {
    titulo: 'Mística Rosa',
    texto: [
      'Imaculada Senhora, Mística Rosa de pureza, eu me alegro convosco que gloriosamente triunfastes na vossa Imaculada Conceição da infernal serpente, sendo concebida sem mácula de pecado original. Dou graças e louvo a Santíssima Trindade que tal privilégio vos concedeu; e vos suplico que me alcanceis valor, para superar todas as traições do comum inimigo, e não manchar minha alma com pecado. Ah, Senhora! ajudai-me sempre, e fazei que com a vossa proteção sempre triunfe de todos os inimigos da nossa eterna salvação.',
    ],
  },
  {
    titulo: 'Espelho de pureza',
    texto: [
      'Ó Espelho de pureza, Imaculada Virgem Maria, eu me encho de sumo gozo ao ver que, desde a vossa Conceição, foram em vós infundidas as mais sublimes e perfeitas virtudes, e ao mesmo tempo todos os dons do Espírito Santo. Dou graças e louvo a Santíssima Trindade que com estes privilégios vos favoreceu; e suplico-vos, Mãe benigníssima, que me alcanceis a prática das virtudes, e me façais também digno de receber os dons e graças do Espírito Santo.',
    ],
  },
  {
    titulo: 'Lua de pureza',
    texto: [
      'Ó Maria, refulgente Lua de pureza, eu me congratulo convosco, porque o mistério de vossa Imaculada Conceição foi princípio da salvação de todo o mundo. Dou graças e bendigo a Santíssima Trindade que assim magnificou vossa pessoa, e vos suplico me alcanceis a graça de saber aproveitar-me da Paixão e Morte de vosso Jesus, e de que não seja para mim inútil o seu Sangue derramado na Cruz, mas que eu viva santamente e salve a minha alma.',
    ],
  },
  {
    titulo: 'Estrela de pureza',
    texto: [
      'Ó Estrela refulgente de pureza, Imaculada Maria, eu me alegro convosco de que a vossa Imaculada Conceição causasse um grandíssimo gosto a todos os Anjos do Paraíso. Dou graças e bendigo a Santíssima Trindade que vos enriqueceu com tão belo privilégio. Ah, Senhora! fazei que eu algum dia tenha parte nesta alegria, e que possa, em companhia dos Anjos, louvar-vos eternamente.',
    ],
  },
  {
    titulo: 'Aurora nascente',
    texto: [
      'Ó Aurora nascente de pureza, Imaculada Maria, eu me alegro convosco e admiro que, no mesmo instante de vossa Conceição, fostes confirmada em graças e tornada impecável. Dou graças e exalto a Santíssima Trindade que somente a vós vos distinguiu com este especial privilégio. Ah, Virgem Santa, alcançai-me um total e contínuo aborrecimento da culpa sobre todos os outros males, e que eu antes morra que torne a cometê-la.',
    ],
  },
  {
    titulo: 'Sol sem mácula',
    texto: [
      'Ó Sol sem mácula, Virgem Maria, eu me congratulo convosco de que em vossa Conceição vos fosse conferida por Deus uma graça maior e mais copiosa, do que tiveram todos os Anjos, e todos os Santos no cúmulo de seus merecimentos. Dou graças e admiro a suma beneficência da Santíssima Trindade que vos enriqueceu com tal privilégio. Ah, Senhora! fazei que eu corresponda à graça divina, e não torne a abusar dela; mudai-me o coração, e fazei que desde agora comece o meu arrependimento.',
    ],
  },
  {
    titulo: 'Viva luz de santidade',
    texto: [
      'Ó viva luz de santidade, exemplo de pureza, Virgem e Mãe, Maria Santíssima, que apenas concebida, adorastes profundamente a Deus e lhe destes graças porque por vosso meio, levantada a antiga maldição, descia sobre os filhos de Adão uma bênção salutar. Fazei, Senhora, que esta bênção acenda no meu coração um grande amor para com Deus; inflamai-o, para que constantemente ame o mesmo Senhor e depois o goze eternamente no Paraíso, onde possa dar-lhe as mais vivas graças pelos singulares privilégios a Vós concedidos, e possa também ver-vos coroada de tamanha glória.',
    ],
  },
]

export const NOVENA_IMACULADA: Novena = {
  id: 'novena-imaculada',
  titulo: 'Novena da Imaculada Conceição',
  santos: ['imaculada-conceicao'],
  dias: 9,
  cor: '#2f5f9e',
  simbolo: 'lua',
  gancho: 'Cada dia traz uma imagem de Maria: o lírio, a rosa, a lua, a estrela, a aurora.',
  resumo: 'Nove dias em honra de Maria concebida sem pecado, de 29 de novembro a 7 de dezembro, já no Advento.',
  epoca: { tipo: 'fixa', inicio: '11-29', festa: '12-08' },
  quando: 'De 29 de novembro a 7 de dezembro, véspera da festa. Quem quiser pode rezar em outra época do ano.',
  motivo: 'Costume tradicional: a novena antes da Imaculada Conceição, que a Santa Sé chama de expressão principal da piedade do povo nesta festa (Diretório sobre a piedade popular e a liturgia, n. 102).',
  historia: [
    { quando: 'Século XVIII', texto: 'Em Minas Gerais já se cantava a novena da Conceição, com vozes e violinos. A partitura, sem nome de autor, está no Museu da Música de Mariana.' },
    { quando: '1808', texto: 'Em Roma, o Papa Pio VII concede indulgência a quem se prepara com esta novena para a festa da Imaculada.' },
    { quando: '1854', texto: 'Em 8 de dezembro, Pio IX define como verdade de fé: Maria foi preservada do pecado original desde o primeiro instante.' },
    { quando: '1934', texto: 'O devocionário popular Chave do Céu, de Porto Alegre, traz estas orações em português, na sétima edição, com licença da Igreja.' },
    { quando: '2001', texto: 'A Santa Sé diz que a novena é a expressão principal da piedade do povo nesta festa.' },
  ],
  sinal: {
    titulo: 'A lua e as estrelas',
    texto: '"Apareceu em seguida um grande sinal no céu: uma Mulher revestida do sol, a lua debaixo dos seus pés e na cabeça uma coroa de doze estrelas" (Ap 12,1). Foi assim que os pintores escolheram mostrar a Imaculada.',
  },
  imagens: NOVENA_ART['novena-imaculada'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    { tipo: 'oracao', titulo: 'Oração preparatória', texto: [
      'Abri, Senhor, a minha boca para louvar o vosso santo Nome; purificai meu coração de todos os pensamentos vãos, perversos e alheios; iluminai meu entendimento, inflamai a minha vontade, para que portando-me digna, atenta e devotamente possa fazer esta Novena em honra da Conceição Imaculada de Maria Santíssima e merecer ser atendido e bem despachado no augusto trono de Vossa Majestade. Por Jesus Cristo Nosso Senhor. Amém.',
    ] },
    {
      tipo: 'oracao',
      titulo: 'Ao Espírito Santo',
      texto: [
        'Vinde, ó Deus, em meu auxílio. Socorrei-me sem demora.',
        'Glória ao Pai, ao Filho e ao Espírito Santo. Assim como era no princípio, agora e sempre, por todos os séculos dos séculos. Amém.',
        'Vinde, Espírito Divino,\nInflamai meu coração!\nFuja para longe dele\nO que não for retidão!\nPara que possa celebrar\nDe Maria a Conceição.',
        'Mandai o vosso Espírito e tudo será criado. E renovareis a face da terra.',
        'Oremos: Deus, que ilustrastes os corações dos fiéis com a luz do Espírito Santo, concedei-nos que pelo mesmo Espírito saibamos tudo que é reto e nos alegremos sempre com sua consolação. Por Cristo Nosso Senhor. Amém.',
      ],
    },
    { tipo: 'oracao', titulo: 'Oração para todos os dias', texto: [
      'Virgem puríssima, concebida sem pecado, e desde aquele primeiro instante toda bela e sem mácula, gloriosa Maria, cheia de graça e Mãe do meu Deus, Rainha dos Anjos e dos homens: eu vos saúdo humildemente como Mãe do meu Salvador que, ainda que era Deus, me ensinou com aquela estima, respeito e submissão com que vos tratava, quais sejam as honras e a veneração que eu deva prestar-vos; dignai-vos, eu vo-lo rogo, de receber aquelas que nesta Novena vos consagro.',
      'Vós sois o seguro asilo dos pecadores penitentes, e assim tenho razão para recorrer a vós; sois Mãe de Misericórdia, e por este título não podeis deixar de enternecer-vos à vista das minhas misérias; sois depois de Jesus Cristo toda a minha esperança, e por esta causa não podereis deixar de acolher benignamente a terna confiança que tenho em vós; fazei-me digno de chamar-me vosso filho, para que possa confiadamente dizer-vos: "Monstra te esse Matrem", mostrai que sois nossa Mãe.',
    ], arte: 'cena' },
    { tipo: 'conhecida', oracao: 'ave-maria', seguidas: ['gloria-ao-pai'], vezes: 3, arte: 'cena' },
    { tipo: 'do-dia', arte: 'simbolo' },
    { tipo: 'conhecida', oracao: 'ladainha-de-nossa-senhora' },
    {
      tipo: 'oracao',
      titulo: 'Toda sois formosa',
      texto: [
        'Toda sois formosa, ó Maria. Toda sois formosa, ó Maria.',
        'E mácula original não há em vós. E mácula original não há em vós.',
        'Vós sois a glória de Jerusalém. Vós a alegria de Israel.',
        'Vós a honra de nosso povo. Vós a advogada dos pecadores.',
        'Ó Maria. Ó Maria.',
        'Virgem prudentíssima. Mãe clementíssima.',
        'Rogai por nós. Intercedei por nós a Nosso Senhor Jesus Cristo.',
        'Vós fostes, ó Virgem, Imaculada na vossa Conceição. Rogai por nós ao Pai, cujo Filho destes à luz.',
        'Oremos: Ó Deus, que pela Imaculada Conceição da Virgem preparastes a vosso Filho uma digna morada; nós vos rogamos que, como a preservastes de toda a mancha pela previsão da morte do mesmo vosso Filho, nos concedais pela sua intercessão chegarmos até vós também purificados de todo o pecado. Pelo mesmo Cristo Nosso Senhor. Amém.',
      ],
    },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  porDia: DAYS,
  fontes: [
    'Novena italiana antiga, da Raccolta di orazioni e pie opere (Roma, 1844), em português no devocionário Chave do Céu, do Pe. Antonio Weber, S.J., 7ª edição, Porto Alegre, 1934, p. 126 a 135.',
    'Só a grafia foi atualizada. A abertura, em latim no livro, está aqui em português. Onde o livro imprimiu "segundo asilo", vale o original italiano, "seguro asilo". Os títulos dos dias foram tirados das próprias orações.',
  ],
}
