import type { Prayer } from '../types'
import { VENI_CREATOR_LATIM, VENI_CREATOR_TEXTO } from './veniCreator'

export const NOVENAS: readonly Prayer[] = [
  {
    id: 'novena-de-natal',
    titulo: 'Novena de Natal',
    categoria: 'novenas',
    resumo: 'Nove dias de preparação para o Natal, de 16 a 24 de dezembro, com as antigas antífonas do Ó.',
    quando: 'De 16 a 24 de dezembro, à noite, em família ou sozinho. Termina na véspera de Natal, antes da Missa da noite.',
    porque: 'Na América Latina, e também no Brasil, as famílias se reúnem nos nove dias antes do Natal para rezar diante do presépio, lembrando os nove meses em que Maria trouxe Jesus no seio. A Igreja, por sua vez, canta de 17 a 23 de dezembro, nas Vésperas, as sete antífonas do Ó, que chamam o Messias por títulos tirados dos profetas. Lidas de trás para a frente, as iniciais dos títulos em latim formam ERO CRAS, "amanhã estarei aí". Esta forma condensada une os dois costumes: a reza diante do presépio e a antífona do dia.',
    comoRezar: [
      'Reúna a família diante do presépio, ainda sem o Menino, que só se coloca na noite de Natal. Acenda uma vela.',
      'Faça o sinal da cruz e reze o Vinde, Espírito Santo.',
      'Leia o Evangelho do dia: 16, Is 9,1-6; 17, Mt 1,1-17; 18, Mt 1,18-24; 19, Lc 1,5-25; 20, Lc 1,26-38; 21, Lc 1,39-45; 22, Lc 1,46-56; 23, Lc 1,57-66; 24, Lc 1,67-79.',
      'Fique um momento em silêncio e reze uma dezena dos mistérios gozosos, ou o terço inteiro, se houver tempo.',
      'De 17 a 23, reze ou cante a antífona do Ó do dia, em latim ou em português.',
      'Termine com a Salve-Rainha e o sinal da cruz.',
    ],
    texto: [
      '17 de dezembro: Ó Sabedoria, que saístes da boca do Altíssimo, atingindo de um extremo ao outro e dispondo todas as coisas com força e suavidade: vinde ensinar-nos o caminho da prudência.',
      '18 de dezembro: Ó Adonai, guia da casa de Israel, que aparecestes a Moisés na chama da sarça ardente e lhe destes a lei no Sinai: vinde resgatar-nos com o braço estendido.',
      '19 de dezembro: Ó Raiz de Jessé, erguida como estandarte dos povos, diante de quem os reis se calarão e a quem as nações suplicarão: vinde libertar-nos, não tardeis mais.',
      '20 de dezembro: Ó Chave de Davi e cetro da casa de Israel, que abris e ninguém fecha, fechais e ninguém abre: vinde e tirai da prisão o cativo, sentado nas trevas e na sombra da morte.',
      '21 de dezembro: Ó Oriente, esplendor da luz eterna e sol de justiça: vinde e iluminai os que estão sentados nas trevas e na sombra da morte.',
      '22 de dezembro: Ó Rei das nações e desejado delas, pedra angular que de dois fazeis um só: vinde e salvai o homem que formastes do barro.',
      '23 de dezembro: Ó Emanuel, nosso Rei e legislador, esperança das nações e seu Salvador: vinde salvar-nos, Senhor nosso Deus.',
    ],
    latim: [
      'O Sapientia, quae ex ore Altissimi prodiisti, attingens a fine usque ad finem, fortiter suaviterque disponens omnia: veni ad docendum nos viam prudentiae.',
      'O Adonai, et Dux domus Israel, qui Moysi in igne flammae rubi apparuisti, et ei in Sina legem dedisti: veni ad redimendum nos in brachio extento.',
      'O Radix Iesse, qui stas in signum populorum, super quem continebunt reges os suum, quem gentes deprecabuntur: veni ad liberandum nos, iam noli tardare.',
      'O Clavis David, et sceptrum domus Israel; qui aperis, et nemo claudit; claudis, et nemo aperit: veni, et educ vinctum de domo carceris, sedentem in tenebris, et umbra mortis.',
      'O Oriens, splendor lucis aeternae, et sol iustitiae: veni, et illumina sedentes in tenebris, et umbra mortis.',
      'O Rex Gentium, et desideratus earum, lapisque angularis, qui facis utraque unum: veni, et salva hominem, quem de limo formasti.',
      'O Emmanuel, Rex et legifer noster, exspectatio Gentium, et Salvator earum: veni ad salvandum nos, Domine, Deus noster.',
    ],
    fonte: 'Antífonas do Ó, antífonas do Magnificat de 17 a 23 de dezembro no Breviário Romano (latim tradicional). A tradução portuguesa é literal, feita para este app, e não é texto litúrgico oficial. Leituras: Evangelhos das férias de 17 a 24 de dezembro do Lecionário; para o dia 16, Is 9,1-6. Costume latino-americano da novena de Natal de 16 a 24 de dezembro.',
  },
  {
    id: 'novena-espirito-santo',
    titulo: 'Novena ao Espírito Santo',
    categoria: 'novenas',
    resumo: 'A primeira de todas as novenas: os nove dias de oração entre a Ascensão e Pentecostes.',
    quando: 'Do dia seguinte à quinta-feira da Ascensão até o sábado, véspera de Pentecostes. No Brasil, onde a Ascensão se celebra no domingo, conservam-se os mesmos nove dias antes de Pentecostes. Pode ser feita também antes da crisma ou de uma decisão importante.',
    porque: 'Depois da Ascensão, os apóstolos voltaram ao Cenáculo e perseveraram em oração com Maria, esperando o Espírito prometido (At 1,14). É desse retiro que nasce o costume de toda novena. O papa Leão XIII, na encíclica Divinum illud munus (1897), pediu que todos os anos se fizesse uma novena ao Espírito Santo antes de Pentecostes. Cada dia se pede um dos sete dons que Isaías anuncia sobre o Messias (Is 11,2-3) e que o Espírito dá aos fiéis.',
    comoRezar: [
      'Faça o sinal da cruz e reze, ou cante, o hino Veni Creator Spiritus.',
      'Peça a graça do dia: 1º dia, o próprio Espírito Santo; 2º, o dom da sabedoria; 3º, o entendimento; 4º, o conselho; 5º, a fortaleza; 6º, a ciência; 7º, a piedade; 8º, o temor de Deus; 9º, os frutos do Espírito (Gl 5,22-23).',
      'Fique em silêncio alguns minutos, como os apóstolos no Cenáculo.',
      'Reze um Pai-Nosso, uma Ave-Maria e um Glória ao Pai.',
      'Termine com o Vinde, Espírito Santo e o sinal da cruz.',
    ],
    texto: VENI_CREATOR_TEXTO,
    latim: VENI_CREATOR_LATIM,
    fonte: 'At 1,12-14; Is 11,2-3; Gl 5,22-23. Leão XIII, encíclica Divinum illud munus (1897). Hino Veni Creator Spiritus, do século IX, atribuído a Rábano Mauro (latim tradicional). A tradução portuguesa é literal, feita para este app, e não é texto litúrgico oficial.',
  },
]
