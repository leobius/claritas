import { NOVENA_ART } from '../art'
import type { Novena, NovenaDay } from '../types'

const DAYS: readonly NovenaDay[] = [
  {
    titulo: 'Eis-me aqui',
    texto: [
      'Eis-me aqui aos vossos santíssimos pés, ó Virgem Imaculada; convosco me alegro vivamente, porque desde a eternidade fostes eleita Mãe do Verbo eterno e preservada da culpa original.',
      'Eu bendigo e dou graças à Santíssima Trindade, que vos enriqueceu com estes privilégios em vossa Conceição; e humildemente vos suplico que me alcanceis a graça de vencer os tristes efeitos que em mim produziu o pecado original. Ah, Senhora! fazei que eu os vença, e jamais deixe de amar ao meu Deus.',
    ],
  },
  {
    titulo: 'Lírio de pureza',
    texto: [
      'Virgem puríssima, Lírio imaculado de pureza, eu me congratulo convosco que desde o primeiro instante da vossa Conceição fostes cheia de graça, e que além disto vos foi conferido o perfeito uso da razão.',
      'Dou graças e adoro a Santíssima Trindade que vos concedeu tão sublimes dons; e me confundo totalmente na vossa presença ao ver-me tão pobre de graça. Vós que da graça celestial fostes tão copiosamente enriquecida, reparti com a minha alma e fazei-me participante dos tesouros que começastes a possuir em vossa Imaculada Conceição.',
    ],
  },
  {
    titulo: 'Mística Rosa',
    texto: [
      'Imaculada Senhora, Mística Rosa de pureza, eu me alegro convosco que gloriosamente triunfastes na vossa Imaculada Conceição da infernal serpente, sendo concebida sem mácula de pecado original.',
      'Dou graças e louvo a Santíssima Trindade que tal privilégio vos concedeu; e vos suplico que me alcanceis valor, para superar todas as traições do comum inimigo, e não manchar minha alma com pecado. Ah, Senhora! ajudai-me sempre, e fazei que com a vossa proteção sempre triunfe de todos os inimigos da nossa eterna salvação.',
    ],
  },
  {
    titulo: 'Espelho de pureza',
    texto: [
      'Ó Espelho de pureza, Imaculada Virgem Maria, eu me encho de sumo gozo ao ver que, desde a vossa Conceição, foram em vós infundidas as mais sublimes e perfeitas virtudes, e ao mesmo tempo todos os dons do Espírito Santo.',
      'Dou graças e louvo a Santíssima Trindade que com estes privilégios vos favoreceu; e suplico-vos, Mãe benigníssima, que me alcanceis a prática das virtudes, e me façais também digno de receber os dons e graças do Espírito Santo.',
    ],
  },
  {
    titulo: 'Lua de pureza',
    texto: [
      'Ó Maria, refulgente Lua de pureza, eu me congratulo convosco, porque o mistério de vossa Imaculada Conceição foi princípio da salvação de todo o mundo.',
      'Dou graças e bendigo a Santíssima Trindade que assim magnificou vossa pessoa, e vos suplico me alcanceis a graça de saber aproveitar-me da Paixão e Morte de vosso Jesus, e de que não seja para mim inútil o seu Sangue derramado na Cruz, mas que eu viva santamente e salve a minha alma.',
    ],
  },
  {
    titulo: 'Estrela de pureza',
    texto: [
      'Ó Estrela refulgente de pureza, Imaculada Maria, eu me alegro convosco de que a vossa Imaculada Conceição causasse um grandíssimo gosto a todos os Anjos do Paraíso.',
      'Dou graças e bendigo a Santíssima Trindade que vos enriqueceu com tão belo privilégio. Ah, Senhora! fazei que eu algum dia tenha parte nesta alegria, e que possa, em companhia dos Anjos, louvar-vos eternamente.',
    ],
  },
  {
    titulo: 'Aurora de pureza',
    texto: [
      'Ó Aurora nascente de pureza, Imaculada Maria, eu me alegro convosco e admiro que, no mesmo instante de vossa Conceição, fostes confirmada em graças e tornada impecável.',
      'Dou graças e exalto a Santíssima Trindade que somente a vós vos distinguiu com este especial privilégio. Ah, Virgem Santa, alcançai-me um total e contínuo aborrecimento da culpa sobre todos os outros males, e que eu antes morra que torne a cometê-la.',
    ],
  },
  {
    titulo: 'Sol sem mácula',
    texto: [
      'Ó Sol sem mácula, Virgem Maria, eu me congratulo convosco de que em vossa Conceição vos fosse conferida por Deus uma graça maior e mais copiosa, do que tiveram todos os Anjos, e todos os Santos no cúmulo de seus merecimentos.',
      'Dou graças e admiro a suma beneficência da Santíssima Trindade que vos enriqueceu com tal privilégio. Ah, Senhora! fazei que eu corresponda à graça divina, e não torne a abusar dela; mudai-me o coração, e fazei que desde agora comece o meu arrependimento.',
    ],
  },
  {
    titulo: 'Viva luz de santidade',
    texto: [
      'Ó viva luz de santidade, exemplo de pureza, Virgem e Mãe, Maria Santíssima, que apenas concebida, adorastes profundamente a Deus e lhe destes graças porque por vosso meio, levantada a antiga maldição, descia sobre os filhos de Adão uma bênção salutar.',
      'Fazei, Senhora, que esta bênção acenda no meu coração um grande amor para com Deus; inflamai-o, para que constantemente ame o mesmo Senhor e depois o goze eternamente no Paraíso, onde possa dar-lhe as mais vivas graças pelos singulares privilégios a Vós concedidos, e possa também ver-vos coroada de tamanha glória.',
    ],
  },
]

export const NOVENA_APARECIDA: Novena = {
  id: 'novena-aparecida',
  titulo: 'Novena de Nossa Senhora Aparecida',
  santos: ['nossa-senhora-aparecida'],
  dias: 9,
  cor: '#23539b',
  simbolo: 'manto',
  gancho: 'Uma rede vazia, três pescadores e uma imagem quebrada no fundo do rio.',
  resumo: 'Nove dias com a Padroeira do Brasil, de 3 a 11 de outubro, véspera da festa.',
  epoca: { tipo: 'fixa', inicio: '10-03', festa: '10-12' },
  quando: 'De 3 a 11 de outubro, véspera da festa da Padroeira. Quem quiser pode rezar em outra época do ano.',
  motivo: 'Costume do povo brasileiro: os nove dias antes de 12 de outubro, quando o Santuário Nacional também reza a novena.',
  historia: [
    { quando: '1717', texto: 'Em outubro, três pescadores lançam a rede no rio Paraíba do Sul e não pegam nada. Então sobe o corpo de uma imagem de Maria e, depois, a cabeça.' },
    { quando: '1745', texto: 'A imagem, que ficava em casa de família, ganha uma capela no alto do Morro dos Coqueiros. Em volta dela nasce a cidade de Aparecida.' },
    { quando: '1808', texto: 'O Papa Pio VII concede indulgência à novena da Imaculada Conceição. É dela que vêm as orações de cada dia: a imagem do rio é da Conceição.' },
    { quando: '1930', texto: 'Coroada em 1904, Nossa Senhora Aparecida é declarada Padroeira do Brasil.' },
    { quando: '1953', texto: 'Os bispos do Brasil marcam a festa para 12 de outubro, lembrando o achado no rio. Por isso a novena vai do dia 3 ao dia 11.' },
  ],
  sinal: {
    titulo: 'O manto azul e a coroa',
    texto: 'A imagem saiu do rio quebrada e escura, com cerca de 36 centímetros. A coroa diz que ela é Rainha. O manto azul a acompanha desde o século XIX.',
  },
  imagens: NOVENA_ART['novena-aparecida'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    {
      tipo: 'oracao',
      titulo: 'Abertura',
      texto: [
        'Meu Deus, vinde em meu auxílio.',
        'Senhor, apressai-vos em me socorrer.',
      ],
    },
    {
      tipo: 'oracao',
      titulo: 'Oração para todos os dias',
      texto: [
        'Virgem puríssima, concebida sem pecado, e desde aquele primeiro instante toda bela e sem mácula, gloriosa Maria, cheia de graça e Mãe do meu Deus, Rainha dos Anjos e dos homens: eu vos saúdo humildemente como Mãe do meu Salvador que, ainda que era Deus, me ensinou com aquela estima, respeito e submissão com que vos tratava, quais sejam as honras e a veneração que eu deva prestar-vos; dignai-vos, eu vo-lo rogo, de receber aquelas que nesta Novena vos consagro.',
        'Vós sois o seguro asilo dos pecadores penitentes, e assim tenho razão para recorrer a vós; sois Mãe de Misericórdia, e por este título não podeis deixar de enternecer-vos à vista das minhas misérias; sois depois de Jesus Cristo toda a minha esperança, e por esta causa não podereis deixar de acolher benignamente a terna confiança que tenho em vós; fazei-me digno de chamar-me vosso filho, para que possa confiadamente dizer-vos: Mostrai que sois nossa Mãe.',
      ],
    },
    { tipo: 'do-dia', arte: 'simbolo' },
    {
      tipo: 'oracao',
      titulo: 'À Senhora Aparecida',
      texto: [
        'Senhora Aparecida, milagrosa Padroeira, sede nossa guia nesta mortal carreira! Ó Virgem Aparecida, sacrário do Redentor, dai à alma desfalecida vosso poder e valor. Ó Virgem Aparecida, fiel e seguro norte, alcançai-nos graças na vida, favorecei-nos na morte!',
      ],
      arte: 'cena',
    },
    { tipo: 'conhecida', oracao: 'pai-nosso', arte: 'cena' },
    { tipo: 'conhecida', oracao: 'ave-maria', arte: 'cena' },
    { tipo: 'conhecida', oracao: 'gloria-ao-pai', arte: 'cena' },
    {
      tipo: 'oracao',
      titulo: 'Consagração a Nossa Senhora Aparecida',
      texto: [
        'Ó Maria Santíssima, pelos méritos de Nosso Senhor Jesus Cristo, em vossa querida imagem de Aparecida, espalhais inúmeros benefícios sobre todo o Brasil.',
        'Eu, embora indigno de pertencer ao número de vossos filhos e filhas, mas cheio do desejo de participar dos benefícios de vossa misericórdia, prostrado a vossos pés, consagro-vos o meu entendimento, para que sempre pense no amor que mereceis; consagro-vos a minha língua para que sempre vos louve e propague a vossa devoção; consagro-vos o meu coração, para que, depois de Deus, vos ame sobre todas as coisas.',
        'Recebei-me, ó Rainha incomparável, vós que o Cristo crucificado nos deu por Mãe, no ditoso número de vossos filhos e filhas; acolhei-me debaixo de vossa proteção; socorrei-me em todas as minhas necessidades, espirituais e temporais, sobretudo na hora de minha morte.',
        'Abençoai-me, ó celestial cooperadora, e com vossa poderosa intercessão, fortalecei-me em minha fraqueza, a fim de que, servindo-vos fielmente nesta vida, possa louvar-vos, amar-vos e dar-vos graças no céu, por toda eternidade. Assim seja!',
      ],
    },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  porDia: DAYS,
  fontes: [
    'Orações de cada dia: Chave do Céu, do Pe. Antonio Weber, S.J., 7ª edição, Porto Alegre, 1934, p. 126 a 135 (archive.org/details/chave-do-ceu). São as da novena da Imaculada Conceição. Só a grafia foi atualizada, e "segundo asilo", erro de impressão, voltou a ser "seguro asilo".',
    'Ordem do dia, abertura e oração à Senhora Aparecida: Canção Nova (formacao.cancaonova.com/novena/novena-a-nossa-senhora-aparecida).',
    'Consagração: do Pe. Vítor Coelho de Almeida, redentorista, no texto publicado pela Santa Sé em 24 de julho de 2013 (vatican.va).',
  ],
}
