import { NOVENA_ART } from '../art'
import type { Novena, NovenaDay } from '../types'

const DAYS: readonly NovenaDay[] = [
  {
    titulo: 'Espelho de santidade',
    texto: [
      'Eis-nos aqui, ó Santa Rita, aos vossos pés para vos dedicar a mais profunda veneração, aprender de vós o caminho da virtude e obter de Deus a graça de amá-lo e servi-lo, à imitação vossa. Iniciando esta novena em vossa honra, fazei, ó grande Santa, que possamos colher proveitosos ensinamentos para a nossa vida. Astro refulgente da Igreja, pérola preciosa da Ordem Agostiniana, gloriosa Santa Rita de Cássia, cujo nascimento foi presságio da futura santidade, celebrada pelos anjos ao anunciarem a vossos piedosos pais a boa nova de que Deus lhes daria uma filha. Compadecei-vos de vossos devotos, e concedei-nos, pelo intenso amor que vos dedicamos, a graça de corresponder com fidelidade às divinas inspirações, para alcançarmos a glória eterna. Amém.',
    ],
  },
  {
    titulo: 'Intercessora de nossas famílias',
    texto: [
      'Salve modelo de perfeita obediência, heroína do desprendimento e da paciência; Salve espelho de jovens puras, de esposas e mães amorosas; Salve, Santa Rita, mulher forte, que, compreendendo ser melhor a obediência do que o sacrifício, renunciastes ao voto da virgindade, para aceitar o matrimônio, com todas as consequências de um marido cruel, dominado pelos vícios, a quem, como outra Mônica, conseguistes converter com a eloquência de vossas lágrimas e a eficácia de vossas orações. Tende piedade, ó incomparável Santa Rita, intercedei por nossa juventude, aliviai o peso esmagador de nossas tribulações, de tanto desengano e de tantas amarguras que cercam o nosso coração. Alcançai-nos de Deus, a paciência nos trabalhos e a fortaleza nas adversidades. Amém.',
    ],
  },
  {
    titulo: 'Caminho para a caridade e conversão',
    texto: [
      'Ó insigne Santa Rita, exemplar perfeito de virtudes cristãs que, tendo-vos sido arrebatado violentamente o vosso marido quando ainda começáveis a experimentar os frutos da conversão operada em sua alma, à custa de vossas constantes lágrimas, sacrifícios e orações, não só soubestes suportar a dolorosa perda, mas advogastes em favor dos transgressores, chegando até ao heroísmo de conseguir do céu a misericórdia divina para vossos filhos, temendo que se vingassem e manchassem a alma. Alcançai-nos a mesma generosidade de perdoar nossos inimigos e a todos os que nos têm ofendido, para que o Senhor perdoe os nossos pecados. Amém.',
    ],
  },
  {
    titulo: 'Guia na busca vocacional',
    texto: [
      'Ó prodígio de santidade, ilustre Santa Rita, donzela puríssima, esposa incomparável, mãe excelente e viúva modelar. Para enaltecer e santificar com vossas virtudes todos os estados da vida da mulher, faltava realizar o sonho dourado de vossa infância: vestir o hábito religioso. Que importam os obstáculos e dificuldades que surgem no caminho, se as vossas súplicas e lágrimas vencem todas? E quando elas não são suficientes, Deus, que vos ama como filha predileta, enviará do céu a ajuda necessária: São João Batista, Santo Agostinho e São Nicolau de Tolentino, os quais vos introduziram na morada do Senhor, pela qual tanto suspiráveis; onde com os braços abertos e com louvores e graças ao Altíssimo, fostes recebida pelas filhas de Santo Agostinho. Alcançai-nos o dom da perseverança em nossos bons propósitos, ainda que sejamos atacados por graves tentações e dificuldades, até ao fim, na Glória Eterna. Amém.',
    ],
  },
  {
    titulo: 'Exemplo de espiritualidade',
    texto: [
      'Excelsa filha de Santo Agostinho, que tendo conseguido de Deus vosso desejo de vestir o hábito agostiniano e cingir a milagrosa correia, consagrando-vos totalmente a Deus pelos votos religiosos, vos dedicastes a aperfeiçoar vossas virtudes como religiosa e em prêmio de vossa obediência, aceitastes as duras penitências sob a constante meditação das dores do Redentor, e por meio delas alcançastes grandes favores, como o de fazer brotar fragrantes rosas e saborosos frutos na estação do inverno e, sobretudo, a de sentir pregado em vossa fronte um dos espinhos desprendidos da coroa do Salvador, conquistai-nos uma obediência perfeita aos divinos preceitos, e a graça de saber orar e meditar a Cruz e os padecimentos de Jesus Cristo, nosso Senhor. Amém.',
    ],
  },
  {
    titulo: 'Alívio no peso da Cruz',
    texto: [
      'Pelas dores agudas e pelo rigoroso isolamento que vos ocasionou a ferida sempre aberta em vossa fronte pelo glorioso estigma da Cruz, consegui-nos, ó serafim de Cássia, que saibamos suportar com fé cristã o peso de nossas cruzes, e que, como vós, aprendamos, através de nossos sofrimentos, o verdadeiro significado de sermos crucificados com Jesus Cristo. Amém.',
    ],
  },
  {
    titulo: 'Testemunha de fé',
    texto: [
      'Ó milagrosa Santa Rita, que no prolongado martírio de vossa vida recebestes, junto com o fel de tantas dores e amarguras, o bálsamo de consolações que arrebatam a alma, acendendo nela maiores desejos de padecer por Jesus, para regozijar-se e reinar depois com Ele, fazei que, em nossas desolações e friezas de espírito, desça sobre nossas almas o orvalho dos divinos consolos, para perseverarmos em nossas orações, no exercício de nossas práticas piedosas, e no santo serviço a Deus. Amém.',
    ],
  },
  {
    titulo: 'Modelo de entrega e doação',
    texto: [
      'Ó gloriosa Santa Rita, cuja morte, semelhante em tudo à vossa vida, foi o espetáculo mais terno e comovedor que se pôde ver nos claustros. Que despedida a vossa daquelas irmãs de hábito que, ouvindo os vossos conselhos tão carinhosos e edificantes, choravam pelo sentimento de perder uma irmã santa. Que fragrância tão suave despedia a chaga de vossa fronte. Que olhar tão doce aquele de vossos olhos. Que suspiros tão ternos e que abraço tão celestial coroaram a vossa santa vida. Por todas estas maravilhas, vos suplicamos, alcançai-nos a graça da perseverança final e uma morte preciosa aos olhos do Senhor. Amém.',
    ],
  },
  {
    titulo: 'Nossa Advogada',
    texto: [
      'Ó incomparável Santa Rita, que depois de haver enaltecido e santificado com vossas heroicas virtudes todos os estados de vida da mulher: jovem, mãe, viúva e religiosa, deixando em todos eles exemplos admiráveis a serem imitados, merecestes, após vosso encontro com o Redentor, o título de Advogada dos Impossíveis, por não haver negócio, nem conflito e nem dificuldade, por mais desesperada que pareça, que não tenha solução ao recorrer a vós. Alcançai-nos, Santa bendita, em troca do amor que vos devotamos, das simpatias que por vós sentimos e da fé e entusiasmo com que vos oferecemos o humilde favor desta Novena, a graça de cumprir fielmente os deveres de nossa vocação cristã e de santificar nossas almas pelos méritos de Nosso Senhor Jesus Cristo. Amém.',
    ],
  },
]

export const NOVENA_SANTA_RITA: Novena = {
  id: 'novena-santa-rita',
  titulo: 'Novena de Santa Rita de Cássia',
  santos: ['santa-rita-de-cassia'],
  dias: 9,
  cor: '#a8283c',
  simbolo: 'rosa',
  gancho: 'Ela pediu uma rosa em pleno inverno. Conta-se que a rosa estava lá, no meio da neve.',
  resumo: 'A novena dos agostinianos à santa das causas impossíveis, que foi esposa, mãe, viúva e religiosa. Cada dia lembra um passo da vida dela.',
  epoca: { tipo: 'fixa', inicio: '05-13', festa: '05-22' },
  quando: 'De 13 a 21 de maio, véspera da festa. Também pode ser rezada em qualquer época.',
  motivo: 'Costume tradicional: a novena rezada pelos agostinianos, a família religiosa de Santa Rita, antes de 22 de maio.',
  historia: [
    { quando: '22 de maio de 1457', texto: 'Rita morre no mosteiro agostiniano de Cássia, na Itália. Foi esposa, mãe, viúva e religiosa. Há 15 anos levava na testa a ferida de um espinho.' },
    { quando: '1697', texto: 'Um casal vindo de Portugal traz um quadro dela para o Rio de Janeiro. A casa deles vira centro de devoção e, em 1721, começa a Igreja de Santa Rita.' },
    { quando: 'Século XVIII', texto: 'Em Sevilha, na Espanha, já se imprime uma novena à "advogada dos impossíveis". É outro texto, mas também lembra os 15 anos do espinho.' },
    { quando: 'Março de 1899', texto: 'Um jornal em espanhol copia versos de um velho livrinho da novena, os mesmos que ainda rezamos: "que entre espinhos de dor nasceu, vaso e rosa de Cristo".' },
    { quando: '24 de maio de 1900', texto: 'O Papa Leão XIII a declara santa. Os agostinianos, a família religiosa dela, rezam esta novena no Brasil até hoje.' },
  ],
  sinal: {
    titulo: 'A rosa e o espinho',
    texto: 'O espinho lembra a ferida na testa, sinal da coroa de Jesus, que ela levou por 15 anos. A rosa vem do último inverno: conta-se que, doente, ela pediu uma rosa do jardim da casa dos pais, em pleno janeiro, e a rosa estava lá.',
  },
  imagens: NOVENA_ART['novena-santa-rita'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    { tipo: 'oracao', titulo: 'Oração inicial', texto: [
      'Deus e Senhor nosso, que dispondo com admirável providência, colocastes em vossa Igreja os Santos para que fossem um modelo constante de todas as virtudes, e que chamando-os ao vosso Reino, fizestes deles nossos protetores e advogados: ouvi, propício, os rogos de vossa serva Santa Rita de Cássia, a qual nos destes como exemplo nos mais diferentes estados de nossa vida e concedei-nos que tudo aquilo que nossa fraqueza não pode por si mesma obter, o consigamos mediante sua poderosa intercessão. Amém.',
    ] },
    { tipo: 'do-dia', arte: 'cena' },
    { tipo: 'oracao', titulo: 'Oferecimento', texto: [
      'Ofereçamos a Deus um Pai-Nosso e quatro Ave-Marias, dando-lhe graças pelas virtudes com que adornou a Santa Rita nos quatro estados de sua vida (jovem, mãe, viúva e religiosa) para que se digne conceder-nos as virtudes que mais precisamos.',
    ] },
    { tipo: 'conhecida', oracao: 'pai-nosso' },
    { tipo: 'conhecida', oracao: 'ave-maria', vezes: 4, arte: 'simbolo' },
    { tipo: 'pedido', texto: 'Diga aqui a graça que você pede.', arte: 'simbolo' },
    { tipo: 'oracao', titulo: 'Oração final', texto: [
      'Senhor Jesus, que para maior tormento de vosso corpo santo, ferido por nossas culpas, quisestes ser coroado de espinhos, e vos dignastes presentear um deles à vossa esposa predileta, Santa Rita, marcando-a com este sinal, concedei-nos, que por sua intercessão, e pelo sangue que os espinhos fizeram brotar e correr por vossa sagrada face que, lavando nossa alma, sejamos limpos e purificados dos espinhos de nossos pecados e que se façam copiosos frutos de boas obras, para alcançarmos a perseverança final, na vossa promessa de vida eterna, onde na companhia de vossa coroada esposa, Santa Rita, nossa protetora e advogada, vos louvaremos e bendiremos por toda a eternidade. Amém.',
    ] },
    { tipo: 'oracao', titulo: 'Saudação', texto: [
      'Salve Santa Rita, esposa que dentre espinhos de dor nasceu, vaso e rosa de Cristo, divino amor.',
      'Marcastes, Senhor, a vossa serva Santa Rita. Com o sinal de vossa caridade e paixão.',
    ], arte: 'simbolo' },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  porDia: DAYS,
  fontes: [
    'Província Agostiniana Nossa Senhora da Consolação do Brasil (agostinianos.org.br), tradução da novena tradicional em espanhol, cujos versos já estavam impressos em 1899.',
    'Foram corrigidos erros de digitação e de concordância da página, pelo original em espanhol. O silêncio para pedir a graça é deste app.',
  ],
}
