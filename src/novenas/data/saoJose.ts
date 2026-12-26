import { NOVENA_ART } from '../art'
import type { Novena } from '../types'

export const NOVENA_SAO_JOSE: Novena = {
  id: 'novena-sao-jose',
  titulo: 'Novena de São José',
  santos: ['sao-jose', 'sao-jose-operario'],
  dias: 9,
  cor: '#5f7a45',
  simbolo: 'bastao',
  gancho: 'Ele não diz uma palavra no Evangelho. Santa Teresa contou que nunca lhe pediu nada em vão.',
  resumo: 'Nove dias com o homem a quem Deus confiou Jesus e Maria. Fecha com a oração de Leão XIII, "A vós, São José".',
  epoca: { tipo: 'fixa', inicio: '03-10', festa: '03-19' },
  quando: 'De 10 a 18 de março, véspera da festa. Também em qualquer época, sobretudo por trabalho, casa e família.',
  motivo: 'Costume tradicional: a novena antes da festa de São José, com indulgência concedida por Roma em 1876.',
  historia: [
    { quando: 'Século XVI', texto: 'Na Espanha, Santa Teresa de Ávila toma São José como advogado, conta que recebeu tudo o que pediu e convence muita gente a fazer o mesmo.' },
    { quando: '1811', texto: 'No Rio de Janeiro, a novena já tem música: o padre José Maurício põe uma "Novena de S. José" na lista das obras que compôs para a Capela Real.' },
    { quando: '8 de dezembro de 1870', texto: 'O Papa Pio IX declara São José Padroeiro da Igreja no mundo inteiro.' },
    { quando: '26 de novembro de 1876', texto: 'No tempo de Pio IX, Roma concede indulgência a quem faz a novena de São José antes da festa. O aviso vem impresso junto deste texto.' },
    { quando: '15 de agosto de 1889', texto: 'O Papa Leão XIII escreve uma carta sobre São José e manda junto a oração "A vós, São José", que hoje fecha a novena.' },
  ],
  sinal: {
    titulo: 'O bastão que floriu',
    texto: 'O lírio é sinal de pureza. Conta-se que José foi escolhido para esposo de Maria por um sinal: o seu bastão floriu. As ferramentas de carpinteiro lembram que ele sustentou a família com o trabalho das mãos. O Evangelho diz só que ele "era homem de bem" (Mt 1,19).',
  },
  imagens: NOVENA_ART['novena-sao-jose'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    {
      tipo: 'oracao',
      titulo: 'Abertura',
      texto: [
        'Vinde, ó Deus, em meu auxílio. Socorrei-me sem demora.',
      ],
    },
    { tipo: 'conhecida', oracao: 'gloria-ao-pai' },
    {
      tipo: 'oracao',
      titulo: 'Oração preparatória',
      texto: [
        'Onipotente Deus e Senhor meu, que com misteriosa providência ordenais todas as coisas deste mundo para maior glória vossa e honra de vossos santos: já que fostes servido singularizar com prerrogativas tão excelentes o glorioso patriarca São José, concedendo-lhe, entre outras muitas, a grande felicidade de expirar nos vossos braços, recebendo as suavíssimas consolações da vossa presença e da de vossa Mãe Santíssima; por aquele grande amor, que nesta ocasião lhe mostrastes, e pela fineza que nesta ação lhe fizestes, vos peço humildemente aviveis a minha devoção e me concedais que acompanhe e imite nela os seus maiores devotos, para vossa maior glória e honra do mesmo santo.',
        'E vós, glorioso São José, pelos sete gozos e pelas graças que na hora do vosso passamento recebestes de vossa castíssima Esposa e de seu Divino Filho, assisti-me especialmente na hora da minha morte, para que vá gozar em vossa companhia da eterna bem-aventurança. Amém.',
      ],
      arte: 'cena',
    },
    {
      tipo: 'oracao',
      titulo: 'Primeira invocação',
      texto: [
        'Amados Jesus, José e Maria, dou-vos o meu coração e a minha alma.',
      ],
      arte: 'simbolo',
    },
    { tipo: 'conhecida', oracao: 'pai-nosso', seguidas: ['ave-maria', 'gloria-ao-pai'], arte: 'simbolo' },
    {
      tipo: 'oracao',
      titulo: 'Segunda invocação',
      texto: [
        'Amados Jesus, José e Maria, assisti-me na última agonia.',
      ],
      arte: 'simbolo',
    },
    { tipo: 'conhecida', oracao: 'pai-nosso', seguidas: ['ave-maria', 'gloria-ao-pai'], arte: 'simbolo' },
    {
      tipo: 'oracao',
      titulo: 'Terceira invocação',
      texto: [
        'Amados Jesus, José e Maria, fazei que minha alma expire em paz na vossa companhia.',
      ],
      arte: 'simbolo',
    },
    { tipo: 'conhecida', oracao: 'pai-nosso', seguidas: ['ave-maria', 'gloria-ao-pai'], arte: 'simbolo' },
    {
      tipo: 'oracao',
      titulo: 'Oremos',
      texto: [
        'Constituiu-o senhor de sua casa. E príncipe de toda a sua possessão.',
        'Ó Deus, que por uma inefável providência vos dignastes de eleger o bem-aventurado José para esposo de vossa Mãe Santíssima: concedei-nos, vos pedimos, que aquele que veneramos como protetor na terra, mereçamos tê-lo como intercessor nos Céus. Vós que viveis e reinais por todos os séculos dos séculos. Amém.',
      ],
    },
    {
      tipo: 'oracao',
      titulo: 'A vós, São José',
      texto: [
        'A vós, São José, recorremos em nossa tribulação, e, depois de ter implorado o auxílio de vossa santíssima Esposa, cheios de confiança, solicitamos também o vosso patrocínio. Por esse laço sagrado de caridade, que vos uniu à Virgem Imaculada Mãe de Deus, e pelo amor paternal, que tivestes ao Menino Jesus, ardentemente vos suplicamos que lanceis um olhar benigno sobre a herança, que Jesus Cristo conquistou com o seu sangue; e nos socorrais em nossas necessidades, com o vosso auxílio e poder.',
        'Protegei, ó guarda providente da divina Família, a raça eleita de Jesus Cristo. Afastai para longe de nós, ó Pai amantíssimo, a peste do erro e do vício. Assisti-nos do alto do céu, ó nosso fortíssimo sustentáculo, na luta contra o poder das trevas, e assim como outrora salvastes da morte a vida ameaçada do Menino Jesus, assim também defendei agora a santa Igreja de Deus das ciladas dos seus inimigos e de toda a adversidade.',
        'Amparai a cada um de nós com o vosso constante patrocínio, a fim de que, a vosso exemplo e sustentados com o vosso auxílio, possamos viver virtuosamente, piedosamente morrer, e obter, no céu, a eterna bem-aventurança. Amém.',
      ],
      arte: 'capa',
    },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  fontes: [
    'Manual da Congregação Mariana, 1948, com aprovação da Igreja, em livreto da Associação Irmãos de São Francisco, Itatinga, 2026 (archive.org/details/novena-de-sao-jose). Só a grafia foi atualizada, e a abertura, em latim no livreto, está aqui em português.',
    '"A vós, São José": Leão XIII, encíclica Quamquam pluries (1889).',
  ],
}
