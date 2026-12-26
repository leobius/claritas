import { NOVENA_ART } from '../art'
import type { Novena, NovenaDay } from '../types'

const FROM_THE_DIARY = 'Palavras de Jesus que Santa Faustina anotou:'

const intentionOf = (titulo: string, jesus: string, toJesus: string, toFather: string): NovenaDay => ({ titulo, texto: [FROM_THE_DIARY, jesus, toJesus, toFather] })

const DAYS: readonly NovenaDay[] = [
  intentionOf(
    'A humanidade inteira',
    'Traz-me hoje a humanidade inteira, e de modo especial todos os pecadores, e mergulha-os no mar da minha misericórdia. Assim me consolarás na tristeza amarga em que me deixa a perda das almas.',
    'Jesus misericordiosíssimo, é próprio de vós ter compaixão de nós e nos perdoar. Não olheis para os nossos pecados, mas para a confiança que temos na vossa bondade infinita. Recebei-nos todos na morada do vosso Coração cheio de compaixão, e não nos deixeis sair dele por toda a eternidade. Nós vos suplicamos pelo amor que vos une ao Pai e ao Espírito Santo.',
    'Pai Eterno, olhai com misericórdia para a humanidade inteira, e de modo especial para os pobres pecadores. Ela está guardada no Coração compassivo de Jesus. Pela sua dolorosa Paixão, mostrai-nos a vossa misericórdia, para que louvemos a onipotência dela pelos séculos dos séculos. Amém.',
  ),
  intentionOf(
    'Os sacerdotes e os religiosos',
    'Traz-me hoje as almas dos sacerdotes e dos religiosos, e mergulha-as na minha misericórdia insondável. Elas me deram força para suportar a amarga Paixão. Por elas, como por canais, a minha misericórdia corre sobre a humanidade.',
    'Jesus misericordiosíssimo, de quem vem tudo o que é bom, aumentai em nós a graça, para que façamos obras dignas de misericórdia, e os que olham para nós louvem o Pai da misericórdia, que está no céu.',
    'Pai Eterno, olhai com misericórdia para o grupo dos escolhidos da vossa vinha, as almas dos sacerdotes e dos religiosos, e dai-lhes a força da vossa bênção. Pelos sentimentos do Coração do vosso Filho, no qual essas almas estão guardadas, concedei-lhes a vossa força e a vossa luz, para que possam guiar os outros nos caminhos da salvação e cantar com eles a glória da vossa misericórdia insondável, por toda a eternidade. Amém.',
  ),
  intentionOf(
    'As almas piedosas e fiéis',
    'Traz-me hoje todas as almas piedosas e fiéis, e mergulha-as no mar da minha misericórdia. Elas me consolaram no caminho da cruz: foram uma gota de consolo no meio de um mar de amargura.',
    'Jesus misericordiosíssimo, que do tesouro da vossa misericórdia dais a todos as vossas graças com tanta fartura, recebei-nos na morada do vosso Coração cheio de compaixão, e não nos deixeis sair dele por toda a eternidade. Nós vos suplicamos pelo amor inconcebível em que arde o vosso Coração pelo Pai do céu.',
    'Pai Eterno, olhai com misericórdia para as almas fiéis, herança do vosso Filho. Pela sua dolorosa Paixão, concedei-lhes a vossa bênção e cercai-as com o vosso cuidado constante, para que não percam o amor e o tesouro da santa fé, mas louvem com toda a multidão dos anjos e dos santos a vossa misericórdia sem medida, por toda a eternidade. Amém.',
  ),
  intentionOf(
    'Os que ainda não conhecem Jesus',
    'Traz-me hoje os pagãos e os que ainda não me conhecem. Também neles pensei na minha amarga Paixão, e o zelo que um dia terão consolou o meu Coração. Mergulha-os no mar da minha misericórdia.',
    'Jesus compassivíssimo, que sois a luz do mundo inteiro, recebei na morada do vosso Coração cheio de compaixão as almas dos pagãos que ainda não vos conhecem. Que os raios da vossa graça os iluminem, para que também eles louvem conosco as maravilhas da vossa misericórdia, e não os deixeis sair da morada do vosso Coração.',
    'Pai Eterno, olhai com misericórdia para as almas dos pagãos e dos que ainda não vos conhecem, e que estão guardadas no Coração compassivo de Jesus. Atraí-as à luz do Evangelho. Elas não sabem que grande felicidade é amar-vos. Fazei que também elas louvem a generosidade da vossa misericórdia, por toda a eternidade. Amém.',
  ),
  intentionOf(
    'Os irmãos separados',
    'Traz-me hoje as almas dos irmãos separados, e mergulha-as no mar da minha misericórdia. Na amarga Paixão, eles rasgavam o meu corpo e o meu Coração, isto é, a minha Igreja. Quando voltam à unidade com a Igreja, as minhas chagas se fecham, e assim eles aliviam a minha Paixão.',
    'Jesus misericordiosíssimo, que sois a própria bondade, vós não negais a luz a quem vos pede. Recebei na morada do vosso Coração cheio de compaixão as almas dos nossos irmãos separados, e atraí-os com a vossa luz à unidade da Igreja. Não os deixeis sair da morada do vosso Coração, mas fazei que também eles adorem a generosidade da vossa misericórdia.',
    'Pai Eterno, olhai com misericórdia para as almas dos nossos irmãos separados, sobretudo dos que desperdiçaram os vossos bens e abusaram das vossas graças, teimando nos seus erros. Não olheis para os seus erros, mas para o amor do vosso Filho e para a sua amarga Paixão, que ele sofreu por eles, pois também eles estão guardados no Coração compassivo de Jesus. Fazei que também eles louvem a vossa grande misericórdia, por toda a eternidade. Amém.',
  ),
  intentionOf(
    'Os humildes e as crianças pequenas',
    'Traz-me hoje as almas mansas e humildes, e as almas das crianças pequenas, e mergulha-as na minha misericórdia. São as mais parecidas com o meu Coração, e me fortaleceram na amargura da agonia. Eu as via como anjos da terra, que velariam junto dos meus altares. Sobre elas derramo rios de graças. Só a alma humilde é capaz de receber a minha graça; às almas humildes eu dou a minha confiança.',
    'Jesus misericordiosíssimo, vós mesmo dissestes: "Aprendei de mim, que sou manso e humilde de coração". Recebei na morada do vosso Coração cheio de compaixão as almas mansas e humildes, e as almas das crianças pequenas. Elas encantam o céu inteiro e são a alegria especial do Pai do céu. São um ramalhete perfumado diante do trono de Deus, e o próprio Deus se alegra com o seu perfume. Elas têm morada para sempre no vosso Coração, e cantam sem parar, pelos séculos, um hino de amor e de misericórdia.',
    'Pai Eterno, olhai com misericórdia para as almas mansas e humildes, e para as almas das crianças pequenas, guardadas na morada do Coração compassivo de Jesus. São as mais parecidas com o vosso Filho. O perfume delas sobe da terra e alcança o vosso trono. Pai da misericórdia e de toda a bondade, eu vos suplico, pelo amor e pela alegria que tendes nessas almas: abençoai o mundo inteiro, para que todas as almas juntas cantem a glória da vossa misericórdia, por toda a eternidade. Amém.',
  ),
  intentionOf(
    'Os que louvam a misericórdia',
    'Traz-me hoje as almas que honram e louvam de modo especial a minha misericórdia, e mergulha-as na minha misericórdia. Foram elas as que mais sofreram com a minha Paixão e as que mais fundo entraram no meu espírito. São o reflexo vivo do meu Coração compassivo. Elas brilharão com uma luz especial na vida futura. Nenhuma delas irá para o fogo do inferno. Defenderei cada uma, de modo especial, na hora da sua morte.',
    'Jesus misericordiosíssimo, cujo Coração é o próprio amor, recebei na morada do vosso Coração cheio de compaixão as almas que honram e louvam de modo especial a grandeza da vossa misericórdia. Elas são fortes com a força do próprio Deus. No meio de todas as aflições e contrariedades, seguem em frente, confiando na vossa misericórdia. Estão unidas a vós e carregam nos ombros a humanidade inteira. Não serão julgadas com severidade: a vossa misericórdia as envolverá na hora da morte.',
    'Pai Eterno, olhai com misericórdia para as almas que louvam e honram o vosso maior atributo, a vossa misericórdia insondável, e que estão guardadas no Coração compassivo de Jesus. Elas são um Evangelho vivo: têm as mãos cheias de obras de misericórdia, e o coração, transbordando de alegria, canta ao Altíssimo o cântico da misericórdia. Eu vos suplico, ó Deus: mostrai-lhes a vossa misericórdia conforme a esperança e a confiança que puseram em vós. Cumpra-se nelas a promessa de Jesus: às almas que honrarem esta misericórdia insondável, ele mesmo as defenderá na vida, e sobretudo na hora da morte, como sua glória. Amém.',
  ),
  intentionOf(
    'As almas do Purgatório',
    'Traz-me hoje as almas que estão na prisão do Purgatório, e mergulha-as no abismo da minha misericórdia. Que os rios do meu Sangue refresquem o ardor delas. Eu amo muito todas essas almas. Elas pagam a sua dívida à minha justiça. Está nas tuas mãos levar-lhes alívio. Toma do tesouro da minha Igreja todas as indulgências e oferece-as por elas. Se conhecesses o tormento delas, oferecerias sem cessar por elas a esmola do espírito e pagarias as suas dívidas à minha justiça.',
    'Jesus misericordiosíssimo, vós mesmo dissestes que quereis misericórdia. Por isso trago à morada do vosso Coração cheio de compaixão as almas do Purgatório, que vos são muito queridas e que, no entanto, devem satisfazer à vossa justiça. Que os rios de Sangue e de Água que brotaram do vosso Coração apaguem as chamas do Purgatório, para que também ali seja louvado o poder da vossa misericórdia.',
    'Pai Eterno, olhai com misericórdia para as almas que sofrem no Purgatório e que estão guardadas no Coração compassivo de Jesus. Eu vos suplico, pela dolorosa Paixão de Jesus, vosso Filho, e por toda a amargura que inundou a sua alma santíssima: mostrai a vossa misericórdia às almas que estão sob o olhar da vossa justiça. Não olheis para elas senão através das chagas de Jesus, vosso Filho muito amado, pois cremos que a vossa bondade e a vossa compaixão não têm fim. Amém.',
  ),
  intentionOf(
    'As almas tíbias, que esfriaram',
    'Traz-me hoje as almas tíbias, e mergulha-as no abismo da minha misericórdia. São elas que ferem o meu Coração com mais dor. No Jardim das Oliveiras, foi pelas almas tíbias que a minha alma sentiu o maior desgosto. Por causa delas eu disse: Pai, afasta de mim este cálice, se for essa a tua vontade. Para elas, a última tábua de salvação é recorrer à minha misericórdia.',
    'Jesus compassivíssimo, que sois a própria compaixão, eu trago à morada do vosso Coração as almas tíbias. Que no fogo do vosso puro amor se aqueçam essas almas geladas, que, parecidas com mortos, vos enchem de tanto desgosto. Ó Jesus compassivíssimo, usai a onipotência da vossa misericórdia, atraí-as para o próprio ardor do vosso amor e dai-lhes o amor santo, porque vós tudo podeis.',
    'Pai Eterno, olhai com misericórdia para as almas tíbias, guardadas no Coração compassivo de Jesus. Pai da misericórdia, eu vos suplico, pela amarga Paixão do vosso Filho e pela sua agonia de três horas na cruz: permiti que também elas louvem o abismo da vossa misericórdia. Amém.',
  ),
]

export const NOVENA_DIVINA_MISERICORDIA: Novena = {
  id: 'novena-divina-misericordia',
  titulo: 'Novena da Divina Misericórdia',
  santos: ['santa-faustina'],
  dias: 9,
  cor: '#b23a48',
  simbolo: 'raios',
  gancho: 'Nove dias, nove grupos de pessoas levados ao Coração de Jesus.',
  resumo: 'Da Sexta-feira Santa até a véspera do Domingo da Divina Misericórdia. Em cada dia se reza por um grupo de pessoas, com o Terço da Misericórdia.',
  epoca: { tipo: 'movel', festa: 'misericordia' },
  quando: 'Da Sexta-feira Santa ao sábado depois da Páscoa. Também pode ser rezada em outra época do ano.',
  motivo: 'Devoção pedida por Santa Faustina no Diário (n. 1209 a 1229), que é revelação particular: a Igreja a aprova para a oração, e ninguém é obrigado a segui-la. O Domingo da Divina Misericórdia está no calendário da Igreja desde 2000.',
  historia: [
    { quando: '1931', texto: 'Em Plock, na Polônia, a Irmã Faustina conta que viu Jesus com dois raios saindo do peito e recebeu o pedido de mandar pintar a imagem.' },
    { quando: '1935', texto: 'Em Vilna, o quadro de Kazimirowski é mostrado ao povo pela primeira vez. Em setembro, ela escreve o Terço da Misericórdia.' },
    { quando: '1937', texto: 'Faustina anota no Diário as nove intenções, uma para cada dia. A novena é aprovada e publicada em Cracóvia no mesmo ano.' },
    { quando: '1982', texto: 'O padre André Krzymyczek, mariano, publica o Diário no Brasil e prepara a novena em português.' },
    { quando: '2000', texto: 'João Paulo II faz de Faustina santa e dá ao domingo depois da Páscoa o nome de Domingo da Divina Misericórdia.' },
  ],
  sinal: {
    titulo: 'Os dois raios',
    texto: 'Um raio pálido e um vermelho saem do peito de Jesus. São a água e o sangue que correram do lado dele na cruz: "um dos soldados abriu-lhe o lado com uma lança e, imediatamente, saiu sangue e água" (Jo 19,34).',
  },
  imagens: NOVENA_ART['novena-divina-misericordia'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    { tipo: 'do-dia', arte: 'cena' },
    { tipo: 'conhecida', oracao: 'pai-nosso' },
    { tipo: 'conhecida', oracao: 'ave-maria' },
    { tipo: 'conhecida', oracao: 'credo-apostolos' },
    {
      tipo: 'terco',
      titulo: 'Terço da Misericórdia',
      grande: 'Eterno Pai, eu vos ofereço o Corpo e o Sangue, a Alma e a Divindade de vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.',
      pequena: 'Pela sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.',
      dezenas: 5,
      arte: 'simbolo',
    },
    { tipo: 'oracao', titulo: 'Deus Santo', texto: Array.from({ length: 3 }, () => 'Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.') },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  porDia: DAYS,
  fontes: [
    'Diário de Santa Faustina Kowalska, n. 476 e 1209 a 1229. As orações dos nove dias foram traduzidas do polonês para este app, a partir do texto das Irmãs de Nossa Senhora da Misericórdia (faustyna.pl), e não são a tradução oficial.',
    'O Terço da Misericórdia está como se reza no Brasil (misericordia.org.br).',
  ],
}
