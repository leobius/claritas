import { APP_INVITE } from '../../share/appLinks'

export const LUCAS_2: readonly string[] = [
  'Aconteceu naqueles dias que saiu um edito de César Augusto, para que fosse recenseado todo o mundo. Este primeiro recenseamento foi feito por Cirino, governador da Síria. E iam todos recensear-se, cada um à sua cidade.',
  'E subiu também José da Galileia, da cidade de Nazaré, à Judeia, à cidade de Davi, que se chamava Belém, porque era da casa e família de Davi, para se recensear com a sua esposa Maria, que estava grávida.',
  'E, estando ali, aconteceu completarem-se os dias em que havia de dar à luz. E deu à luz o seu Filho primogênito, e o enfaixou, e o reclinou numa manjedoura, porque não havia lugar para eles na estalagem.',
  'Ora, naquela mesma comarca havia uns pastores que vigiavam e revezavam entre si as vigílias da noite, para guardarem o seu rebanho. E eis que se apresentou junto deles um anjo do Senhor, e a claridade de Deus os cercou de luz, e tiveram grande temor.',
  'Porém o anjo lhes disse: Não temais, porque eis aqui vos venho anunciar um grande gozo, que o será para todo o povo: hoje vos nasceu, na cidade de Davi, o Salvador, que é o Cristo Senhor. E este é o sinal que vo-lo fará conhecer: achareis um menino envolto em panos e posto numa manjedoura.',
  'E subitamente apareceu com o anjo uma multidão numerosa da milícia celestial, que louvavam a Deus e diziam: Glória a Deus no mais alto dos céus, e paz na terra aos homens, a quem ele quer bem.',
]

export const LUCAS_2_CREDITO =
  'Lc 2,1-14, na tradução do Padre António Pereira de Figueiredo, feita da Vulgata (edição de 1839), com a ortografia e algumas palavras atualizadas. Não é o texto litúrgico oficial.'

export const NOITE_FELIZ: readonly (readonly string[])[] = [
  ['Noite feliz! Noite feliz!', 'Ó Senhor, Deus de amor,', 'pobrezinho nasceu em Belém.', 'Eis na lapa Jesus, nosso bem!', 'Dorme em paz, ó Jesus!', 'Dorme em paz, ó Jesus!'],
  ['Noite feliz! Noite feliz!', 'Ó Jesus, Deus da luz,', 'quão afável é teu coração', 'que quiseste nascer nosso irmão', 'e a nós todos salvar!', 'e a nós todos salvar!'],
  ['Noite feliz! Noite feliz!', 'Eis que no ar vêm cantar', 'aos pastores os anjos dos céus,', 'anunciando a chegada de Deus,', 'de Jesus Salvador!', 'de Jesus Salvador!'],
]

export const NOITE_FELIZ_CREDITO =
  'Letra original do Padre Joseph Mohr (1816), música de Franz Xaver Gruber (1818). Versão brasileira de Frei Pedro Sinzig (1876–1952), em domínio público.'

export const ORACAO_DO_MENINO =
  'Menino Jesus, não havia lugar para vós na estalagem. Há lugar para vós nesta casa. Entrai na nossa mesa, nas nossas conversas e no nosso coração, e ficai conosco. Amém.'

export const ORACAO_PELOS_AUSENTES = 'Senhor, cuidai de cada um deles. E às almas dos nossos fiéis defuntos, dai o descanso eterno. Amém.'

export const BENCAO_DA_CEIA =
  'Senhor, nesta noite nos destes o vosso Filho, e com ele nos destes tudo. Abençoai-nos, e a estes dons que da vossa bondade vamos receber. Abençoai quem preparou esta mesa e dai o pão a quem não o tem. Por Cristo, Senhor nosso. Amém.'

export const MENSAGEM_DA_CEIA = [
  'Nossa oração antes da ceia de Natal',
  '',
  '1. Todos de pé: Em nome do Pai, e do Filho e do Espírito Santo. Amém.',
  '',
  `2. Alguém lê: "${LUCAS_2[2]}" (Lc 2,6-7)`,
  '',
  `3. O mais novo coloca o Menino no presépio, e rezamos: ${ORACAO_DO_MENINO}`,
  '',
  '4. Pai-Nosso, todos juntos.',
  '',
  `5. ${BENCAO_DA_CEIA}`,
  '',
  '6. Cantamos "Noite feliz" e nos abraçamos.',
  '',
  APP_INVITE,
].join('\n')
