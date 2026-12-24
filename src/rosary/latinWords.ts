const ORDINALS = ['Primum', 'Secundum', 'Tertium', 'Quartum', 'Quintum']

const MYSTERIES: Readonly<Record<string, { readonly nome: string; readonly titulos: readonly string[] }>> = {
  gozosos: { nome: 'gaudiosum', titulos: ['Annuntiatio', 'Visitatio', 'Nativitas', 'Praesentatio', 'Inventio in Templo'] },
  luminosos: {
    nome: 'luminosum',
    titulos: ['Baptisma apud Iordanem', 'Autorevelatio apud Cananense matrimonium', 'Regni Dei proclamatio coniuncta cum invitamento ad conversionem', 'Transfiguratio', 'Eucharistiae Institutio'],
  },
  dolorosos: { nome: 'dolorosum', titulos: ['Agonia in Horto', 'Flagellatio', 'Coronatio Spinis', 'Baiulatio Crucis', 'Crucifixio et Mors'] },
  gloriosos: { nome: 'gloriosum', titulos: ['Resurrectio', 'Ascensio', 'Descensus Spiritus Sancti', 'Assumptio', 'Coronatio in Caelo'] },
}

export const LATIN_SETS = Object.keys(MYSTERIES)

export function latinMystery(set: string, index: number): readonly [string, string] {
  const { nome, titulos } = MYSTERIES[set]
  return [`${ORDINALS[index]} mysterium ${nome}`, titulos[index]]
}

const AFTER_EXILE = 'E depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre.'

export const MEANINGS: Readonly<Record<string, readonly string[]>> = {
  'sinal-da-cruz': ['Em nome do Pai, e do Filho,', 'e do Espírito Santo. Amém.'],
  'credo-apostolos': [
    'Creio em Deus Pai todo-poderoso,',
    'Criador do céu e da terra.',
    'E em Jesus Cristo,',
    'seu único Filho,',
    'Nosso Senhor,',
    'que foi concebido pelo poder do Espírito Santo;',
    'nasceu da Virgem Maria;',
    'padeceu sob Pôncio Pilatos,',
    'foi crucificado, morto',
    'e sepultado; desceu à mansão dos mortos;',
    'ressuscitou ao terceiro dia;',
    'subiu aos céus;',
    'está sentado à direita de Deus Pai todo-poderoso,',
    'donde há de vir a julgar os vivos e os mortos.',
    'Creio no Espírito Santo,',
    'na santa Igreja Católica,',
    'na comunhão dos santos,',
    'na remissão dos pecados,',
    'na ressurreição da carne,',
    'na vida eterna. Amém.',
  ],
  'pai-nosso': [
    'Pai nosso, que estais nos céus,',
    'santificado seja o vosso nome;',
    'venha a nós o vosso reino;',
    'seja feita a vossa vontade,',
    'assim na terra como no céu.',
    'O pão nosso de cada dia nos dai hoje;',
    'perdoai-nos as nossas ofensas,',
    'assim como nós perdoamos a quem nos tem ofendido;',
    'e não nos deixeis cair em tentação,',
    'mas livrai-nos do mal. Amém.',
  ],
  'ave-maria': [
    'Ave Maria, cheia de graça,',
    'o Senhor é convosco;',
    'bendita sois vós entre as mulheres,',
    'e bendito é o fruto do vosso ventre, Jesus.',
    'Santa Maria, Mãe de Deus,',
    'rogai por nós, pecadores,',
    'agora e na hora de nossa morte. Amém.',
  ],
  'gloria-ao-pai': ['Glória ao Pai, e ao Filho,', 'e ao Espírito Santo.', 'Assim como era no princípio, agora e sempre,', 'e por todos os séculos dos séculos. Amém.'],
  'oracao-de-fatima': ['Ó meu Jesus, perdoai-nos,', 'livrai-nos do fogo do inferno;', 'levai as almas todas para o céu', 'e socorrei principalmente as que mais precisarem.'],
  'salve-rainha': [
    'Salve, Rainha,',
    'Mãe de misericórdia, vida, doçura',
    'e esperança nossa, salve!',
    'A vós bradamos,',
    'os degredados filhos de Eva.',
    'A vós suspiramos,',
    'gemendo e chorando neste vale de lágrimas.',
    'Eia, pois, advogada nossa,',
    'esses vossos olhos misericordiosos a nós volvei.',
    AFTER_EXILE,
    AFTER_EXILE,
    'Ó clemente, ó piedosa,',
    'ó doce sempre Virgem Maria.',
    'Rogai por nós,',
    'santa Mãe de Deus.',
    'Para que sejamos dignos das promessas de Cristo. Amém.',
  ],
}
